export type GeminiVoice = 'Kore' | 'Puck';

const PCM_SAMPLE_RATE = 24000;
const MAX_CACHE_ENTRIES = 16;

export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, ' ')
    .replace(/[·•|*_`#]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getAudioContextCtor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext || win.webkitAudioContext || null;
}

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || 'audio/wav' });
  return URL.createObjectURL(blob);
}

function concatBytes(chunks: Uint8Array[]): Uint8Array {
  let total = 0;
  for (const chunk of chunks) total += chunk.length;
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }
  return out;
}

function pcm16ToFloat32(pcmBytes: Uint8Array): Float32Array {
  const sampleCount = Math.floor(pcmBytes.byteLength / 2);
  const view = new DataView(pcmBytes.buffer, pcmBytes.byteOffset, sampleCount * 2);
  const floats = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    floats[i] = view.getInt16(i * 2, true) / 32768;
  }
  return floats;
}

export interface StreamSpeakCallbacks {
  onLoading?: () => void;
  onPlaying?: () => void;
  onEnded?: () => void;
  onError?: (message: string) => void;
}

export class GeminiVoiceStreamPlayer {
  private audioCtx: AudioContext | null = null;
  private abortController: AbortController | null = null;
  private fallbackAudio: HTMLAudioElement | null = null;
  private activeSources = new Set<AudioBufferSourceNode>();
  private pcmCache = new Map<string, Uint8Array>();
  private wavUrlCache = new Map<string, string>();
  private endTimerId: number | null = null;
  private reqId = 0;

  private ensureAudioContext(): AudioContext | null {
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      return this.audioCtx;
    }
    const Ctor = getAudioContextCtor();
    if (!Ctor) return null;
    try {
      this.audioCtx = new Ctor({ sampleRate: PCM_SAMPLE_RATE });
    } catch {
      this.audioCtx = new Ctor();
    }
    return this.audioCtx;
  }

  /**
   * Call inside click/submit handlers so Android Chrome / iOS Safari allow
   * progressive audio playback immediately after the async API reply arrives.
   */
  unlock() {
    const ctx = this.ensureAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {
        // Ignore if browser blocks resume outside gesture
      });
    }
  }

  stop() {
    this.reqId += 1;
    if (this.endTimerId !== null) {
      window.clearTimeout(this.endTimerId);
      this.endTimerId = null;
    }
    if (this.abortController) {
      try {
        this.abortController.abort();
      } catch {
        // Ignore
      }
      this.abortController = null;
    }
    for (const src of this.activeSources) {
      try {
        src.onended = null;
        src.stop();
        src.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeSources.clear();
    if (this.fallbackAudio) {
      try {
        this.fallbackAudio.pause();
        this.fallbackAudio.currentTime = 0;
      } catch {
        // Ignore
      }
      this.fallbackAudio = null;
    }
  }

  dispose() {
    this.stop();
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      this.audioCtx.close().catch(() => {
        // Ignore
      });
    }
    this.audioCtx = null;
    for (const url of this.wavUrlCache.values()) {
      URL.revokeObjectURL(url);
    }
    this.wavUrlCache.clear();
    this.pcmCache.clear();
  }

  private schedulePcmChunk(
    ctx: AudioContext,
    samples: Float32Array,
    nextStartTimeRef: { value: number },
    myReqId: number,
  ): AudioBufferSourceNode | null {
    if (samples.length === 0 || this.reqId !== myReqId) return null;
    const buffer = ctx.createBuffer(1, samples.length, PCM_SAMPLE_RATE);
    buffer.copyToChannel(samples as Float32Array<ArrayBuffer>, 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const now = ctx.currentTime;
    const startAt = nextStartTimeRef.value > now + 0.01 ? nextStartTimeRef.value : now + 0.04;
    nextStartTimeRef.value = startAt + buffer.duration;

    this.activeSources.add(source);
    source.onended = () => {
      this.activeSources.delete(source);
      source.disconnect();
    };
    source.start(startAt);
    return source;
  }

  private async playCachedPcm(
    pcmBytes: Uint8Array,
    myReqId: number,
    callbacks: StreamSpeakCallbacks,
  ) {
    const ctx = this.ensureAudioContext();
    if (!ctx) {
      callbacks.onError?.('इस ब्राउज़र में ऑडियो प्लेबैक उपलब्ध नहीं है।');
      return;
    }
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        callbacks.onError?.('आवाज़ सुनने के लिए मैसेज के नीचे "सुनें" बटन टैप करें।');
        return;
      }
    }
    if (this.reqId !== myReqId) return;

    const samples = pcm16ToFloat32(pcmBytes);
    const nextStartTimeRef = { value: ctx.currentTime + 0.04 };
    const source = this.schedulePcmChunk(ctx, samples, nextStartTimeRef, myReqId);
    if (!source) {
      callbacks.onEnded?.();
      return;
    }
    callbacks.onPlaying?.();
    source.onended = () => {
      this.activeSources.delete(source);
      source.disconnect();
      if (this.reqId === myReqId) {
        callbacks.onEnded?.();
      }
    };
  }

  private async playUnaryFallback(
    spokenText: string,
    voice: GeminiVoice,
    cacheKey: string,
    myReqId: number,
    callbacks: StreamSpeakCallbacks,
  ) {
    let url = this.wavUrlCache.get(cacheKey);
    if (!url) {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText, voice }),
      });
      if (this.reqId !== myReqId) return;
      if (!response.ok) {
        callbacks.onError?.(
          response.status === 429
            ? 'बहुत ज़्यादा रिक्वेस्ट आई हैं — कुछ सेकंड रुककर दोबारा सुनें।'
            : 'Gemini आवाज़ अभी उपलब्ध नहीं है — कृपया थोड़ी देर बाद दोबारा कोशिश करें।',
        );
        return;
      }
      const data = (await response.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        callbacks.onError?.('Gemini ऑडियो प्राप्त नहीं हुआ — कृपया दोबारा कोशिश करें।');
        return;
      }
      url = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
      this.wavUrlCache.set(cacheKey, url);
    }

    const audio = new Audio(url);
    this.fallbackAudio = audio;
    audio.onended = () => {
      if (this.reqId !== myReqId) return;
      this.fallbackAudio = null;
      callbacks.onEnded?.();
    };
    audio.onerror = () => {
      if (this.reqId !== myReqId) return;
      this.fallbackAudio = null;
      callbacks.onError?.('ऑडियो प्ले करने में दिक्कत आई — दोबारा "सुनें" दबाएँ।');
    };
    try {
      await audio.play();
      if (this.reqId !== myReqId) {
        audio.pause();
        return;
      }
      callbacks.onPlaying?.();
    } catch {
      if (this.reqId !== myReqId) return;
      this.fallbackAudio = null;
      callbacks.onError?.('आवाज़ सुनने के लिए मैसेज के नीचे "सुनें" बटन टैप करें।');
    }
  }

  async speak(rawText: string, voice: GeminiVoice, callbacks: StreamSpeakCallbacks = {}) {
    const spokenText = cleanTextForSpeech(rawText);
    if (!spokenText) return;

    this.stop();
    const myReqId = this.reqId;
    const cacheKey = `${voice}:${spokenText}`;

    // Instant replay if already synthesized
    const cachedPcm = this.pcmCache.get(cacheKey);
    if (cachedPcm) {
      await this.playCachedPcm(cachedPcm, myReqId, callbacks);
      return;
    }

    const ctx = this.ensureAudioContext();
    if (!ctx) {
      callbacks.onLoading?.();
      try {
        await this.playUnaryFallback(spokenText, voice, cacheKey, myReqId, callbacks);
      } catch {
        if (this.reqId === myReqId) {
          callbacks.onError?.('Gemini वॉइस सर्वर से संपर्क नहीं हो पाया — इंटरनेट जाँचें।');
        }
      }
      return;
    }

    callbacks.onLoading?.();
    const controller = new AbortController();
    this.abortController = controller;
    let firstChunkTimer: number | null = null;
    let streamTimedOut = false;

    const tryUnaryFallback = async () => {
      if (this.reqId !== myReqId) return;
      try {
        await this.playUnaryFallback(spokenText, voice, cacheKey, myReqId, callbacks);
      } catch {
        if (this.reqId === myReqId) {
          callbacks.onError?.('Gemini वॉइस सर्वर से संपर्क नहीं हो पाया — इंटरनेट जाँचकर दोबारा प्रयास करें।');
        }
      }
    };

    try {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {
          // Will re-check when first chunk arrives
        });
      }

      firstChunkTimer = window.setTimeout(() => {
        streamTimedOut = true;
        controller.abort();
      }, 4500);

      const response = await fetch('/api/tts-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText, voice }),
        signal: controller.signal,
      });

      if (this.reqId !== myReqId) return;

      if (response.status === 429) {
        if (firstChunkTimer !== null) window.clearTimeout(firstChunkTimer);
        callbacks.onError?.('बहुत ज़्यादा रिक्वेस्ट आई हैं — कुछ सेकंड रुककर दोबारा सुनें।');
        return;
      }

      if (!response.ok || !response.body) {
        if (firstChunkTimer !== null) window.clearTimeout(firstChunkTimer);
        await tryUnaryFallback();
        return;
      }

      const reader = response.body.getReader();
      const collected: Uint8Array[] = [];
      let leftover: Uint8Array | null = null;
      let startedPlaying = false;
      const nextStartTimeRef = { value: 0 };

      while (true) {
        const { done, value } = await reader.read();
        if (this.reqId !== myReqId) {
          if (firstChunkTimer !== null) window.clearTimeout(firstChunkTimer);
          reader.cancel().catch(() => {});
          return;
        }
        if (done) break;
        if (!value || value.length === 0) continue;

        if (firstChunkTimer !== null) {
          window.clearTimeout(firstChunkTimer);
          firstChunkTimer = null;
        }

        let combined: Uint8Array;
        if (leftover && leftover.length > 0) {
          combined = new Uint8Array(leftover.length + value.length);
          combined.set(leftover, 0);
          combined.set(value, leftover.length);
          leftover = null;
        } else {
          combined = value;
        }

        const usableLength = combined.length - (combined.length % 2);
        if (combined.length % 2 === 1) {
          leftover = combined.slice(usableLength);
        }
        if (usableLength === 0) continue;

        const aligned = combined.subarray(0, usableLength);
        collected.push(aligned.slice());

        const samples = pcm16ToFloat32(aligned);
        this.schedulePcmChunk(ctx, samples, nextStartTimeRef, myReqId);

        if (!startedPlaying) {
          startedPlaying = true;
          if (ctx.state === 'suspended') {
            try {
              await ctx.resume();
            } catch {
              // Autoplay blocked
            }
          }
          if (this.reqId !== myReqId) return;
          if (ctx.state === 'running') {
            callbacks.onPlaying?.();
          } else {
            callbacks.onError?.('आवाज़ सुनने के लिए मैसेज के नीचे "सुनें" बटन टैप करें।');
          }
        }
      }

      if (firstChunkTimer !== null) {
        window.clearTimeout(firstChunkTimer);
        firstChunkTimer = null;
      }

      if (this.reqId !== myReqId) return;
      if (!startedPlaying) {
        // Stream ended with 0 bytes (e.g., proxy closed early) — fall back seamlessly to WAV endpoint
        await tryUnaryFallback();
        return;
      }

      // Cache full PCM for instant replay (bounded to keep mobile RAM lean)
      if (collected.length > 0) {
        if (this.pcmCache.size >= MAX_CACHE_ENTRIES) {
          const oldestKey = this.pcmCache.keys().next().value;
          if (oldestKey) this.pcmCache.delete(oldestKey);
        }
        this.pcmCache.set(cacheKey, concatBytes(collected));
      }

      // Wait until the final scheduled chunk actually finishes playing
      const remainingMs = Math.max(0, (nextStartTimeRef.value - ctx.currentTime) * 1000);
      this.endTimerId = window.setTimeout(() => {
        this.endTimerId = null;
        if (this.reqId === myReqId) {
          callbacks.onEnded?.();
        }
      }, remainingMs + 40);
    } catch (err) {
      if (firstChunkTimer !== null) {
        window.clearTimeout(firstChunkTimer);
        firstChunkTimer = null;
      }
      if (this.reqId !== myReqId) return;
      if (streamTimedOut || !(err instanceof DOMException && err.name === 'AbortError')) {
        await tryUnaryFallback();
      }
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
      }
    }
  }
}

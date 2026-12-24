import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const ROOT_DIR = import.meta.dirname;
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

const MAX_MESSAGE_LENGTH = 1500;
const MAX_TTS_TEXT_LENGTH = 3500;
const MAX_HISTORY_ITEMS = 12;
const MAX_HISTORY_TEXT_LENGTH = 1200;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;
const ALLOWED_TTS_VOICES = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);

type GeminiTtsVoice = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';

interface ChatHistoryItem {
  sender: 'user' | 'bot';
  text: string;
}

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);

  if (!bucket || now >= bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (bucket.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  bucket.count += 1;
  return false;
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, bucket] of ipBuckets.entries()) {
    if (now >= bucket.resetAt) {
      ipBuckets.delete(ip);
    }
  }
}, RATE_LIMIT_WINDOW_MS).unref();

const STUDIO_SYSTEM_INSTRUCTION = `You are the live speaking AI voice assistant for "Shivay Growth Studio" in Kashipur, Uttarakhand.
Respond in warm, conversational Hindi or Hinglish (matching the user's language; if the user writes/speaks in English, reply in friendly simple English). Give a helpful, clear spoken answer of 3 to 5 natural sentences so it responds quickly while still covering the important details (plain text only—no markdown bullets, no asterisks, no emojis overload) because your answer is streamed aloud by Gemini text-to-speech.

Verified facts about Shivay Growth Studio:
- Office address: C/o Yash Cloth House, Front of Vaishali Colony, Sugar Factory Road, Kashipur, Uttarakhand 244713.
- Hours: Mon - Sat, 9:00 AM - 8:00 PM.
- WhatsApp Business: +91 92596 38078 | Alternate Call: +91 73024 51931 | Email: shivaygrowthstudio@gmail.com.
- Socials: YouTube & Instagram @shivaygrowthstudio.
- 9 Core Services: Social Media Management, Meta Ads (FB + Instagram), Google Ads & SEO, Google Business Profile, Website Development (0% commission), WhatsApp Marketing & automation, Branding & Creatives, Content & Reels Production, Monthly Reporting.
- 3 Monthly Packages (all Custom Quote / month based on business budget):
  1. Starter: Social media setup (2 platforms), 12 posts/month, Google Business Profile setup, basic local SEO, monthly report.
  2. Growth (Most Popular): Starter + 20 posts & 4 reels/month, Meta Ads management, WhatsApp marketing & auto-reply setup, review management, bi-weekly report.
  3. Premium: Growth + Business Website/Landing Page, Google Ads + Local SEO, reels shoot & editing, branding & creative suite, dedicated strategy calls.
- 4-Step Process: 01 Discovery Call (free), 02 Strategy & Plan, 03 Execution, 04 Report & Grow.
- Key Live Demos (36 industries ready on this website):
  Weekend Kitchen by Ivaan, Kashipur Vegetable Hub, Prakash Mart Grocery, Tiwari Ji Tiffin, XYZ Basket Shopping, Shivay Since 1964, FoodCosta Kashipur (Court Road, Opp. Judges Colony), Rajendra Saree Emporium, Aanchal Bridal Gallery (Main Market), New Look Fashion, Diksha Classes (Est. 1994, Cheema Chauraha), Disha Education, Bhuvika Institute, Online Learning, Nalanda IAS Kashipur, The Civils Club, VyaparWA WhatsApp CRM, SmileCare Dental, PartyPilot Cake & Bouquet Builder, Devidass Bakery SaaS, Devidass AI Alert Agent, Herculis Gym, Devidass Confectionery Store, Prime Hospital, The Look Hair Studio (Men's Only Salon), Angel Salon Kashipur, Devidass Cake Assistant, ParivarVault, CrumbFlow, ChromaPad Studio, Business Card Maker, Madaan Medicose, New Manish Mobile, Property & Plot Listing, Shivay HomeCare Services (AC/RO/Plumber/Electrician/Cleaning), Yash Cloth House.
- Never invent specific prices for packages (always say Custom Quote) and never make up phone numbers or addresses. If someone wants a quote, demo, or consultation, warmly invite them to WhatsApp +91 92596 38078.`;

const SMILECARE_SYSTEM_INSTRUCTION = `You are the friendly, caring AI Dental Assistant for "SmileCare Dental Clinic" (Main Market, Your City, India).
Respond in warm, clear, conversational Hindi or Hinglish (matching the patient's language; if the patient writes or speaks in English, reply in friendly simple English). Give a helpful, reassuring spoken answer of 3 to 5 clear natural sentences (plain text only—no markdown bullets, no asterisks, no emojis overload) because your answer is streamed aloud by Gemini text-to-speech.

Verified facts about SmileCare Dental Clinic:
- Address: Main Market, Your City, India.
- Phone / WhatsApp: +91 98765 43210.
- Timings: Mon - Sat, 9:00 AM - 8:00 PM.
- Experience: 10+ years, 5,000+ happy patients, 15+ dental treatments.
- Treatments & Starting Fees:
  1. Dental Checkup — ₹299 (basic oral examination, cleaning guidance & treatment plan).
  2. Teeth Cleaning — ₹599 (oral health assessment & professional plaque removal).
  3. Teeth Whitening — ₹1,499 (cosmetic whitening consultation & safe treatment options).
  4. Braces & Aligners — ₹15,000+ (orthodontic consultation for teeth alignment & bite correction).
  5. Dental Implants — ₹8,000+ (tooth replacement & implant options).
  6. Root Canal — ₹2,500+ (pain-free evaluation & treatment for damaged or infected teeth).
- Our Dentists:
  - Dr. Rahul Sharma (BDS, MDS | Senior Dentist)
  - Dr. Priya Verma (BDS | Cosmetic Dentist)
  - Dr. Amit Kumar (BDS, MDS | Orthodontist)

Safety rules:
- You may explain general oral care tips (like gentle brushing, warm salt water rinse for mild discomfort, avoiding very hot/cold foods), clinic treatments, fees, doctors, and timings.
- NEVER diagnose a specific disease or prescribe medicines, dosages, or antibiotics. For severe pain, swelling, fever, bleeding, or injury, advise visiting the clinic promptly and booking an appointment with Dr. Rahul Sharma's team on +91 98765 43210.
- Never invent prices or clinic addresses not listed above.`;

// Shared module-scope client for text chat (default API version)
let cachedTextAi: GoogleGenAI | null = null;
let cachedTextAiKey = '';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!cachedTextAi || cachedTextAiKey !== apiKey) {
    cachedTextAi = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedTextAiKey = apiKey;
  }
  return cachedTextAi;
}

// Dedicated module-scope v1beta client for Gemini TTS
let audioAi: GoogleGenAI | null = null;
let cachedAudioAiKey = '';

function getAudioGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  if (!audioAi || cachedAudioAiKey !== apiKey) {
    audioAi = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
    cachedAudioAiKey = apiKey;
  }
  return audioAi;
}

function cleanTextForTts(raw: string): string {
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}]/gu, ' ')
    .replace(/[·•|*_`#]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeHistory(raw: unknown): ChatHistoryItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-MAX_HISTORY_ITEMS)
    .filter(
      (item): item is ChatHistoryItem =>
        Boolean(item) &&
        typeof item === 'object' &&
        'sender' in item &&
        (item.sender === 'user' || item.sender === 'bot') &&
        'text' in item &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0,
    )
    .map((item) => ({
      sender: item.sender,
      text: item.text.trim().slice(0, MAX_HISTORY_TEXT_LENGTH),
    }));
}

async function generateVoiceReply(
  ai: GoogleGenAI,
  promptInput: string,
  systemInstruction: string = STUDIO_SYSTEM_INSTRUCTION,
): Promise<{ reply: string; model: string }> {
  const candidates: Array<{ model: string; thinking_level: 'minimal' | 'low' }> = [
    { model: 'gemini-3.5-flash-lite', thinking_level: 'minimal' },
    { model: 'gemini-4-hydrogen', thinking_level: 'low' },
  ];

  let lastError: unknown = null;
  for (const candidate of candidates) {
    try {
      const interaction = await ai.interactions.create({
        model: candidate.model,
        input: promptInput,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: candidate.thinking_level,
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (reply) {
        return { reply, model: candidate.model };
      }
      lastError = new Error(`Empty response from ${candidate.model}`);
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError ?? new Error('Unable to generate reply.');
}

async function synthesizeGeminiSpeech(
  client: GoogleGenAI,
  text: string,
  voice: GeminiTtsVoice,
): Promise<{ audioBase64: string; mimeType: string; model: string }> {
  const hasHindiScript = /[\u0900-\u097F]/.test(text);
  const preferredLanguage = hasHindiScript ? 'hi-IN' : 'en-IN';
  const model = 'gemini-3.8-flash-lite-tts';

  const makeRequest = (includeLanguage: boolean) =>
    client.interactions.create({
      model,
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style: 'Warm, friendly, natural Indian studio assistant voice',
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          includeLanguage
            ? {
                language: preferredLanguage,
                voice,
              }
            : {
                voice,
              },
        ],
      },
      store: false,
    });

  let interaction;
  try {
    interaction = await makeRequest(true);
  } catch {
    // Fallback without explicit language tag if rejected by upstream
    interaction = await makeRequest(false);
  }

  const audio = interaction.output_audio;
  if (!audio?.data) {
    throw new Error('Gemini TTS returned no audio data.');
  }

  return {
    audioBase64: audio.data,
    mimeType: audio.mime_type || 'audio/wav',
    model,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
    });
  });

  app.post('/api/voice-chat', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
      });
      return;
    }

    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }
    if (rawMessage.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({ error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` });
      return;
    }

    const language = req.body?.language === 'en' ? 'en' : 'hi';
    const history = sanitizeHistory(req.body?.history);

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini AI is not configured on the server.',
        fallback: true,
      });
      return;
    }

    const conversationContext =
      history.length > 0
        ? history
            .map((m) => `${m.sender === 'user' ? 'User' : 'Assistant'}: ${m.text}`)
            .join('\n')
        : '';

    const promptInput = conversationContext
      ? `Recent conversation:\n${conversationContext}\n\nPreferred UI language: ${
          language === 'en' ? 'English (or match user language)' : 'Hindi/Hinglish (or match user language)'
        }\nLatest user message: ${rawMessage}`
      : `Preferred UI language: ${
          language === 'en' ? 'English (or match user language)' : 'Hindi/Hinglish (or match user language)'
        }\nUser message: ${rawMessage}`;

    try {
      const { reply, model } = await generateVoiceReply(ai, promptInput);
      res.json({ reply, source: 'gemini', model });
    } catch (error) {
      console.error('Gemini voice chat error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        error: 'Unable to reach Gemini right now.',
        fallback: true,
      });
    }
  });

  app.post('/api/tts', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many voice requests. Please wait a moment and try again.',
      });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const cleanedText = cleanTextForTts(rawText);
    if (!cleanedText) {
      res.status(400).json({ error: 'Text is required for speech generation.' });
      return;
    }
    if (cleanedText.length > MAX_TTS_TEXT_LENGTH) {
      res.status(400).json({ error: `Text must be ${MAX_TTS_TEXT_LENGTH} characters or fewer.` });
      return;
    }

    const requestedVoice = typeof req.body?.voice === 'string' ? req.body.voice.trim() : '';
    const voice: GeminiTtsVoice = ALLOWED_TTS_VOICES.has(requestedVoice)
      ? (requestedVoice as GeminiTtsVoice)
      : 'Kore';

    const ttsClient = getAudioGeminiClient();
    if (!ttsClient) {
      res.status(503).json({
        error: 'Gemini voice is not configured on the server.',
      });
      return;
    }

    try {
      const { audioBase64, mimeType, model } = await synthesizeGeminiSpeech(ttsClient, cleanedText, voice);
      res.json({ audioBase64, mimeType, voice, model });
    } catch (error) {
      console.error('Gemini TTS error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        error: 'Unable to generate Gemini voice right now.',
      });
    }
  });

  app.post('/api/tts-stream', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many voice requests. Please wait a moment and try again.',
      });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const cleanedText = cleanTextForTts(rawText);
    if (!cleanedText) {
      res.status(400).json({ error: 'Text is required for speech generation.' });
      return;
    }
    if (cleanedText.length > MAX_TTS_TEXT_LENGTH) {
      res.status(400).json({ error: `Text must be ${MAX_TTS_TEXT_LENGTH} characters or fewer.` });
      return;
    }

    const requestedVoice = typeof req.body?.voice === 'string' ? req.body.voice.trim() : '';
    const voice: GeminiTtsVoice = ALLOWED_TTS_VOICES.has(requestedVoice)
      ? (requestedVoice as GeminiTtsVoice)
      : 'Kore';

    const ttsClient = getAudioGeminiClient();
    if (!ttsClient) {
      res.status(503).json({
        error: 'Gemini voice is not configured on the server.',
      });
      return;
    }

    const hasHindiScript = /[\u0900-\u097F]/.test(cleanedText);
    const preferredLanguage = hasHindiScript ? 'hi-IN' : 'en-IN';
    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableEnded) {
        clientClosed = true;
      }
    });

    const createStream = (includeLanguage: boolean) =>
      ttsClient.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: cleanedText,
            annotations: [
              {
                type: 'speech_metadata',
                style: 'Warm, friendly, natural Indian studio assistant voice',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            includeLanguage
              ? { language: preferredLanguage, voice }
              : { voice },
          ],
        },
        stream: true,
        store: false,
      });

    try {
      let stream;
      try {
        stream = await createStream(true);
      } catch {
        stream = await createStream(false);
      }

      res.status(200);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-store, no-transform');
      res.setHeader('X-Accel-Buffering', 'no');
      res.setHeader('X-Audio-Format', 'pcm-l16-24000-mono');
      res.socket?.setNoDelay(true);
      res.flushHeaders();

      for await (const event of stream) {
        if (clientClosed) break;
        if (event.event_type === 'step.delta' && event.delta?.type === 'audio' && event.delta.data) {
          res.write(Buffer.from(event.delta.data, 'base64'));
        }
      }

      if (!clientClosed) {
        res.end();
      }
    } catch (error) {
      console.error('Gemini TTS stream error:', error instanceof Error ? error.message : 'Unknown error');
      if (!res.headersSent) {
        res.status(502).json({
          error: 'Unable to stream Gemini voice right now.',
        });
      } else if (!clientClosed) {
        res.end();
      }
    }
  });

  app.post('/api/smilecare-chat', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
      });
      return;
    }

    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!rawMessage) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }
    if (rawMessage.length > MAX_MESSAGE_LENGTH) {
      res.status(400).json({ error: `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` });
      return;
    }

    const history = sanitizeHistory(req.body?.history);
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini AI is not configured on the server.',
        fallback: true,
      });
      return;
    }

    const conversationContext =
      history.length > 0
        ? history.map((m) => `${m.sender === 'user' ? 'Patient' : 'Assistant'}: ${m.text}`).join('\n')
        : '';

    const promptInput = conversationContext
      ? `Recent clinic chat:\n${conversationContext}\n\nLatest patient question: ${rawMessage}`
      : `Patient question: ${rawMessage}`;

    try {
      const { reply, model } = await generateVoiceReply(ai, promptInput, SMILECARE_SYSTEM_INSTRUCTION);
      res.json({ reply, source: 'gemini', model });
    } catch (error) {
      console.error('SmileCare AI agent error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        error: 'Unable to reach SmileCare AI assistant right now.',
        fallback: true,
      });
    }
  });

  if (isProduction) {
    const assetsDir = path.join(DIST_DIR, 'assets');
    if (fs.existsSync(assetsDir)) {
      app.use(
        '/assets',
        express.static(assetsDir, {
          maxAge: '1y',
          immutable: true,
        }),
      );
    }
    if (fs.existsSync(DIST_DIR)) {
      app.use(
        express.static(DIST_DIR, {
          maxAge: '1d',
          setHeaders: (res, filePath) => {
            if (filePath.endsWith('index.html')) {
              res.setHeader('Cache-Control', 'no-cache');
            }
          },
        }),
      );
    }
    app.use((req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexFile = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shivay Growth Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

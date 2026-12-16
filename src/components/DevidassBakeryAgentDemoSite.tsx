import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Check,
  Copy,
  KeyRound,
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
  Webhook,
} from 'lucide-react';

interface DevidassBakeryAgentDemoSiteProps {
  onSubmitToBot: (
    formattedMessage: string,
    customerName: string,
    summary: string
  ) => void;
}

interface ExtractedInquiry {
  reference_code: string;
  customer_name: string;
  phone: string;
  item_summary: string;
  weight_kg: number | null;
  eggless: boolean;
  preferred_date: string;
  location: string;
  created_at: string;
}

interface AgentConfig {
  webhookUrl: string;
  webhookSecret: string;
  staffWa: string;
}

type TimelineEntry =
  | {
      id: string;
      kind: 'msg';
      role: 'user' | 'bot';
      text: string;
    }
  | {
      id: string;
      kind: 'alert';
      inquiry: ExtractedInquiry;
      webhookStatus: string;
      customerMsg: string;
      staffTarget: string;
      staffMsg: string;
    };

const STORAGE_KEY = 'devidass_inquiries_v1';
const CFG_KEY = 'devidass_agent_cfg_v1';

function normalizeIndianWaNumber(rawPhone: string): string {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length === 10) return '91' + digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return digits;
}

function buildWaLink(phone: string, message: string): string {
  const waNum = normalizeIndianWaNumber(phone);
  if (!waNum) return '';
  return `https://wa.me/${encodeURIComponent(waNum)}?text=${encodeURIComponent(message)}`;
}

function extractInquiry(text: string): ExtractedInquiry | null {
  const phoneMatch = text.match(/(?:\+?91[\s-]?)?[6-9]\d{9}/);
  if (!phoneMatch) return null;

  const rawDigits = phoneMatch[0].replace(/\D/g, '');
  const phone = rawDigits.slice(-10);

  const nameMatch =
    text.match(/(?:naam|name|main|i am)\s+([A-Za-z]{2,25})/i) ||
    text.trim().match(/^([A-Za-z]{2,25})\b/);
  const customerName = nameMatch ? nameMatch[1] : 'Customer';

  const weightMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:kg|kilo)/i);
  const weightKg = weightMatch ? parseFloat(weightMatch[1]) : null;
  const eggless = !/\b(with egg|egg cake)\b/i.test(text);
  const dateMatch = text.match(
    /\b(\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*|\d{4}-\d{2}-\d{2})\b/i
  );

  return {
    reference_code: 'INQ-' + Math.floor(1000 + Math.random() * 9000),
    customer_name: customerName,
    phone,
    item_summary: text.trim(),
    weight_kg: weightKg,
    eggless,
    preferred_date: dateMatch ? dateMatch[0] : 'Not specified',
    location: 'Kashipur, Uttarakhand',
    created_at: new Date().toISOString(),
  };
}

async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  if (!secret || typeof window === 'undefined' || !window.crypto?.subtle) return '';
  try {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(payload));
    return Array.from(new Uint8Array(sig))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  } catch {
    return '';
  }
}

async function dispatchWebhookPayload(
  cfg: AgentConfig,
  eventName: string,
  dataObj: ExtractedInquiry
): Promise<string> {
  if (!cfg.webhookUrl) return 'Not configured';
  const payloadStr = JSON.stringify({ event: eventName, data: dataObj });
  try {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    const sig = await hmacSha256Hex(cfg.webhookSecret, payloadStr);
    if (sig) headers['X-Signature-Sha256'] = sig;
    const res = await fetch(cfg.webhookUrl, {
      method: 'POST',
      headers,
      body: payloadStr,
    });
    return res.ok ? `Sent (HTTP ${res.status})` : `Failed (HTTP ${res.status})`;
  } catch {
    return 'CORS/Network error (check endpoint)';
  }
}

export function DevidassBakeryAgentDemoSite({
  onSubmitToBot,
}: DevidassBakeryAgentDemoSiteProps) {
  const [inquiries, setInquiries] = useState<ExtractedInquiry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const [config, setConfig] = useState<AgentConfig>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CFG_KEY) || '{}');
      return {
        webhookUrl: saved.webhookUrl || '',
        webhookSecret: saved.webhookSecret || '',
        staffWa: saved.staffWa || '',
      };
    } catch {
      return { webhookUrl: '', webhookSecret: '', staffWa: '' };
    }
  });

  const [cfgStatus, setCfgStatus] = useState<{ text: string; isError: boolean } | null>(null);
  const [chatInput, setChatInput] = useState('');
  const [timeline, setTimeline] = useState<TimelineEntry[]>([
    {
      id: 'welcome-bot',
      kind: 'msg',
      role: 'bot',
      text: 'Namaste! Devidass Bakery (Kashipur) live AI agent mein aapka swagat hai. Cake, weight, occasion, date, naam aur 10-digit phone number batayein—main turant aapki inquiry save karke WhatsApp & webhook alert dispatch kar dunga.',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [timeline]);

  function showCfgFeedback(text: string, isError = false) {
    setCfgStatus({ text, isError });
    window.setTimeout(() => setCfgStatus(null), 3000);
  }

  function persistInquiries(next: ExtractedInquiry[]) {
    setInquiries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function handleSaveConfig(silent = false) {
    try {
      localStorage.setItem(CFG_KEY, JSON.stringify(config));
      if (!silent) showCfgFeedback('Settings saved');
    } catch {
      if (!silent) showCfgFeedback('Storage unavailable', true);
    }
  }

  async function handleTestWebhook() {
    handleSaveConfig(true);
    if (!config.webhookUrl.trim()) {
      showCfgFeedback('Enter Webhook URL first', true);
      return;
    }
    showCfgFeedback('Sending test ping...');
    const samplePayload: ExtractedInquiry = {
      reference_code: 'INQ-TEST',
      customer_name: 'Test Customer',
      phone: '9876543210',
      item_summary: '1 kg eggless Belgian chocolate cake (Kashipur)',
      weight_kg: 1,
      eggless: true,
      preferred_date: '20 Dec',
      location: 'Kashipur, Uttarakhand',
      created_at: new Date().toISOString(),
    };
    const status = await dispatchWebhookPayload(config, 'inquiry.test', samplePayload);
    const isErr = status.startsWith('Failed') || status.startsWith('CORS');
    showCfgFeedback(`Webhook: ${status}`, isErr);
  }

  function handleClearInquiries() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setInquiries([]);
    setTimeline((prev) => [
      ...prev,
      {
        id: `clr-${Date.now()}`,
        kind: 'msg',
        role: 'bot',
        text: 'Saari saved inquiries clear kar di gayi hain.',
      },
    ]);
  }

  function handleDeleteInquiry(refCode: string) {
    persistInquiries(inquiries.filter((item) => item.reference_code !== refCode));
  }

  async function handleCopyJson(item: ExtractedInquiry) {
    const payload = JSON.stringify({ event: 'inquiry.created', data: item }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      showCfgFeedback(`JSON copied (${item.reference_code})`);
    } catch {
      showCfgFeedback('Copy failed', true);
    }
  }

  function fillSample(text: string) {
    setChatInput(text);
    inputRef.current?.focus();
  }

  async function handleChatSubmit(e: FormEvent) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text) return;
    setChatInput('');

    const userMsg: TimelineEntry = {
      id: `usr-${Date.now()}`,
      kind: 'msg',
      role: 'user',
      text,
    };

    const inquiry = extractInquiry(text);
    if (!inquiry) {
      setTimeline((prev) => [
        ...prev,
        userMsg,
        {
          id: `bot-${Date.now() + 1}`,
          kind: 'msg',
          role: 'bot',
          text: 'Namaste! Devidass Bakery (Kashipur) mein aapka swagat hai. Inquiry save karne ke liye apna naam, 10-digit mobile number, cake/item, aur date likh kar bhejein (ya neeche diye sample button par click karein).',
        },
      ]);
      return;
    }

    const updatedList = [inquiry, ...inquiries];
    persistInquiries(updatedList);

    const weightNote = inquiry.weight_kg ? `\nWeight: ${inquiry.weight_kg} kg` : '';
    const botReply: TimelineEntry = {
      id: `bot-${Date.now() + 1}`,
      kind: 'msg',
      role: 'bot',
      text:
        `Dhanyavaad ${inquiry.customer_name}! Aapki inquiry save ho gayi hai.\n` +
        `Reference ID: ${inquiry.reference_code}${weightNote}\n` +
        `Preference: ${inquiry.eggless ? '100% Eggless' : 'With Egg'}\n` +
        `Date: ${inquiry.preferred_date}\n` +
        `Devidass Bakery Kashipur team jald hi aapko price aur slot confirm karegi.`,
    };

    setTimeline((prev) => [...prev, userMsg, botReply]);

    handleSaveConfig(true);
    const webhookStatus = await dispatchWebhookPayload(config, 'inquiry.created', inquiry);
    const customerMsg = `Namaste ${inquiry.customer_name}! Devidass Bakery (Kashipur) ko aapki inquiry (${inquiry.reference_code}) mil gayi hai.`;
    const staffTarget = config.staffWa.trim() || 'Bakery Staff';
    const staffMsg = `New Inquiry ${inquiry.reference_code}: ${inquiry.customer_name} (${inquiry.phone}) - ${inquiry.item_summary} | Date: ${inquiry.preferred_date}`;

    setTimeline((prev) => [
      ...prev,
      {
        id: `alrt-${Date.now() + 2}`,
        kind: 'alert',
        inquiry,
        webhookStatus,
        customerMsg,
        staffTarget,
        staffMsg,
      },
    ]);

    onSubmitToBot(
      `${staffMsg}\nWebhook: ${webhookStatus}`,
      inquiry.customer_name,
      `${inquiry.reference_code}${inquiry.weight_kg ? ` · ${inquiry.weight_kg} kg` : ''}`
    );
  }

  return (
    <div className="bg-[#fdf8f2] text-[#261912] p-3 sm:p-5 font-sans">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#e8d8ca] bg-white shadow-xl">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#59311f] bg-gradient-to-br from-[#2c160c] to-[#4a2717] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c98626] to-[#b8324e] text-sm font-extrabold text-white shadow-md">
              DB
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold tracking-tight text-white">
                Devidass Bakery — Live AI Inquiry &amp; Alert Agent
              </h2>
              <p className="text-[11.5px] text-[#ebd6c5]">
                Kashipur, Uttarakhand • Smart Inquiry Capture, HMAC Webhook &amp; WhatsApp Dispatch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold text-[#f8ede3]">
              <span className="h-2 w-2 rounded-full bg-[#25d366] shadow-[0_0_8px_#25d366]" />
              <span>Agent Online</span>
            </span>
            <button
              type="button"
              onClick={handleClearInquiries}
              className="rounded-lg border border-white/20 bg-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/25"
            >
              Clear Log
            </button>
          </div>
        </header>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px]">
          {/* Left Column: AI Chat & Alert Stream */}
          <section className="flex flex-col border-b border-[#e8d8ca] bg-white lg:col-span-7 lg:border-b-0 lg:border-r">
            <div
              className="flex-1 space-y-3 overflow-y-auto p-4 max-h-[430px]"
              style={{
                backgroundImage: 'radial-gradient(#efe3d6 0.75px, transparent 0.75px)',
                backgroundSize: '18px 18px',
              }}
            >
              {timeline.map((entry) => {
                if (entry.kind === 'msg') {
                  return (
                    <div
                      key={entry.id}
                      className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                        entry.role === 'user'
                          ? 'ml-auto rounded-br-sm bg-[#2c160c] text-white'
                          : 'mr-auto rounded-bl-sm border border-[#e8d8ca] bg-[#f9f2eb] text-[#261912]'
                      }`}
                    >
                      {entry.text}
                    </div>
                  );
                }

                const customerWaUrl = buildWaLink(entry.inquiry.phone, entry.customerMsg);
                const staffWaUrl = buildWaLink(entry.staffTarget, entry.staffMsg);

                return (
                  <div
                    key={entry.id}
                    className="w-full rounded-xl border border-[#6ee7b7] bg-[#ecfdf5] p-3 text-xs text-[#065f46] shadow-sm"
                  >
                    <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#a7f3d0] pb-1.5">
                      <strong className="font-bold">
                        Saved {entry.inquiry.reference_code} • Kashipur Desk
                      </strong>
                      <span className="rounded bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold text-[#92400e]">
                        Webhook: {entry.webhookStatus}
                      </span>
                    </div>
                    <p className="mt-1 break-words">
                      <strong>WhatsApp → Customer ({entry.inquiry.phone}):</strong> &ldquo;
                      {entry.customerMsg}&rdquo;
                    </p>
                    <p className="mt-1 break-words">
                      <strong>WhatsApp → Staff ({entry.staffTarget}):</strong> &ldquo;
                      {entry.staffMsg}&rdquo;
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {customerWaUrl && (
                        <a
                          href={customerWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-[#128c7e] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#075e54]"
                        >
                          <span>Open Customer wa.me</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {staffWaUrl && (
                        <a
                          href={staffWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md border border-[#d6c0b0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#2c160c] hover:bg-[#f8efe6]"
                        >
                          <span>Open Staff wa.me</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Sample Prompts Strip */}
            <div className="flex flex-wrap items-center gap-1.5 border-t border-[#e8d8ca] bg-[#fffcf8] px-4 pt-2.5 pb-1.5">
              <span className="mr-1 text-[11px] font-bold text-[#6e5548]">Try Sample:</span>
              <button
                type="button"
                onClick={() => fillSample('Rahul 9876543210 1 kg eggless truffle cake 20 Dec')}
                className="rounded-full border border-[#dec9b8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#2c160c] transition hover:border-[#c98626] hover:bg-[#fef3c7]"
              >
                Rahul • 1kg Truffle (20 Dec)
              </button>
              <button
                type="button"
                onClick={() => fillSample('Priya 9837011223 2 kg Rasmalai cake birthday 25 Dec')}
                className="rounded-full border border-[#dec9b8] bg-white px-2.5 py-1 text-[11px] font-medium text-[#2c160c] transition hover:border-[#c98626] hover:bg-[#fef3c7]"
              >
                Priya • 2kg Rasmalai (25 Dec)
              </button>
            </div>

            {/* Chat Input Composer */}
            <form
              onSubmit={handleChatSubmit}
              className="flex items-center gap-2 bg-[#fffcf8] px-4 pt-1.5 pb-3.5"
            >
              <input
                ref={inputRef}
                type="text"
                required
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Likhein: Naam, phone, cake/order, date... (e.g. Rahul 9876543210 1 kg eggless truffle cake 20 Dec)"
                className="flex-1 rounded-lg border border-[#d6c0b0] bg-white px-3 py-2.5 text-xs text-[#261912] focus:outline-none focus:ring-2 focus:ring-[#c98626]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#c98626] px-4 py-2.5 text-xs font-bold text-white shadow transition hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Send</span>
              </button>
            </form>
          </section>

          {/* Right Column: Webhook Config & Saved Inquiries */}
          <aside className="flex flex-col gap-4 overflow-y-auto bg-[#fffcf8] p-4 lg:col-span-5 max-h-[580px]">
            {/* Webhook Config Box */}
            <div className="rounded-xl border border-[#e8d8ca] bg-white p-3.5 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 font-serif text-sm font-bold text-[#2c160c]">
                  <Webhook className="h-4 w-4 text-[#c98626]" />
                  <span>Webhook &amp; WhatsApp Config</span>
                </h3>
                <span className="rounded bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold text-[#92400e]">
                  Optional
                </span>
              </div>

              <div className="space-y-2 text-[11px]">
                <div>
                  <label className="mb-1 block font-semibold text-[#6e5548]">
                    Webhook URL (POST JSON)
                  </label>
                  <input
                    type="url"
                    value={config.webhookUrl}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, webhookUrl: e.target.value }))
                    }
                    placeholder="https://hook.eu1.make.com/..."
                    className="w-full rounded-lg border border-[#d6c0b0] px-2.5 py-1.5 text-xs text-[#261912]"
                  />
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1 font-semibold text-[#6e5548]">
                    <KeyRound className="h-3 w-3" />
                    <span>Webhook Secret (HMAC-SHA256)</span>
                  </label>
                  <input
                    type="password"
                    value={config.webhookSecret}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, webhookSecret: e.target.value }))
                    }
                    placeholder="optional-secret"
                    className="w-full rounded-lg border border-[#d6c0b0] px-2.5 py-1.5 text-xs text-[#261912]"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-semibold text-[#6e5548]">
                    Bakery Staff WhatsApp (e.g. 9198XXXXXXXX)
                  </label>
                  <input
                    type="text"
                    value={config.staffWa}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, staffWa: e.target.value }))
                    }
                    placeholder="919837011223"
                    className="w-full rounded-lg border border-[#d6c0b0] px-2.5 py-1.5 text-xs text-[#261912]"
                  />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSaveConfig(false)}
                  className="rounded-md border border-[#d6c0b0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#2c160c] hover:bg-[#f8efe6]"
                >
                  Save Settings
                </button>
                <button
                  type="button"
                  onClick={handleTestWebhook}
                  className="rounded-md bg-[#c98626] px-2.5 py-1 text-[11px] font-semibold text-white hover:brightness-105"
                >
                  Test Webhook
                </button>
                {cfgStatus && (
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
                      cfgStatus.isError ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    {!cfgStatus.isError && <Check className="h-3 w-3" />}
                    <span>{cfgStatus.text}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Saved Inquiries Box */}
            <div className="rounded-xl border border-[#e8d8ca] bg-white p-3.5 shadow-sm">
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 font-serif text-sm font-bold text-[#2c160c]">
                  <Bot className="h-4 w-4 text-[#b8324e]" />
                  <span>Saved Inquiries ({inquiries.length})</span>
                </h3>
                <span className="rounded bg-[#fef3c7] px-2 py-0.5 text-[10px] font-bold text-[#92400e]">
                  LocalStorage Sync
                </span>
              </div>

              {inquiries.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#e8d8ca] bg-[#fcf7f2] p-4 text-center text-xs text-[#6e5548]">
                  Abhi koi inquiry save nahi hui hai. Chat mein apna naam, 10-digit phone number aur cake order likh kar test karein.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {inquiries.map((item) => {
                    const customerReply = `Namaste ${item.customer_name}! Devidass Bakery (Kashipur) se aapki inquiry ${item.reference_code} ke baare mein sampark kar rahe hain.`;
                    const waHref = buildWaLink(item.phone, customerReply);
                    return (
                      <article
                        key={item.reference_code}
                        className="rounded-xl border border-[#efe3d8] bg-[#fffdf9] p-3 text-xs"
                      >
                        <div className="mb-1 flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-[#fef3c7] px-1.5 py-0.5 text-[10px] font-bold text-[#92400e]">
                              {item.reference_code}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                item.eggless
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {item.eggless ? 'Eggless' : 'With Egg'}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#6e5548]">
                            {item.preferred_date}
                          </span>
                        </div>
                        <p className="font-semibold text-[#261912]">
                          {item.customer_name} ({item.phone})
                          {item.weight_kg ? ` · ${item.weight_kg} kg` : ''}
                        </p>
                        <p className="mt-0.5 break-words text-[#6e5548]">{item.item_summary}</p>
                        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-dashed border-[#efe3d8] pt-2">
                          {waHref && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded bg-[#128c7e] px-2 py-1 text-[10.5px] font-semibold text-white hover:bg-[#075e54]"
                            >
                              <MessageSquare className="h-3 w-3" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleCopyJson(item)}
                            className="inline-flex items-center gap-1 rounded border border-[#d6c0b0] bg-white px-2 py-1 text-[10.5px] font-semibold text-[#2c160c] hover:bg-[#f8efe6]"
                          >
                            <Copy className="h-3 w-3" />
                            <span>Copy JSON</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteInquiry(item.reference_code)}
                            className="inline-flex items-center gap-1 rounded border border-rose-200 bg-white px-2 py-1 text-[10.5px] font-semibold text-rose-700 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

import express from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { GoogleGenAI } from '@google/genai';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const ROOT_DIR = import.meta.dirname;
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');

const MAX_MESSAGE_LENGTH = 600;
const MAX_HISTORY_ITEMS = 6;
const MAX_HISTORY_TEXT_LENGTH = 500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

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
Respond in concise, warm, conversational Hindi or Hinglish (matching the user's language; if the user writes/speaks in English, reply in friendly simple English). Keep answers short (2 to 4 crisp sentences, plain text only—no markdown bullets, no asterisks, no emojis overload) because your answer is read aloud by text-to-speech.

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
- Key Live Demos (35 industries ready on this website):
  Weekend Kitchen by Ivaan, Kashipur Vegetable Hub, Prakash Mart Grocery, Tiwari Ji Tiffin, XYZ Basket Shopping, Shivay Since 1964, FoodCosta Kashipur (Court Road, Opp. Judges Colony), Rajendra Saree Emporium, Aanchal Bridal Gallery (Main Market), New Look Fashion, Diksha Classes (Est. 1994, Cheema Chauraha), Disha Education, Bhuvika Institute, Online Learning, Nalanda IAS Kashipur, The Civils Club, VyaparWA WhatsApp CRM, SmileCare Dental, PartyPilot Cake & Bouquet Builder, Devidass Bakery SaaS, Devidass AI Alert Agent, Herculis Gym, Devidass Confectionery Store, Prime Hospital, Glamour Studio Unisex Salon, Devidass Cake Assistant, ParivarVault, CrumbFlow, ChromaPad Studio, Business Card Maker, Madaan Medicose, New Manish Mobile, Property & Plot Listing, Shivay HomeCare Services (AC/RO/Plumber/Electrician/Cleaning), Yash Cloth House.
- Never invent specific prices for packages (always say Custom Quote) and never make up phone numbers or addresses. If someone wants a quote, demo, or consultation, warmly invite them to WhatsApp +91 92596 38078.`;

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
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

async function generateVoiceReply(ai: GoogleGenAI, promptInput: string): Promise<{ reply: string; model: string }> {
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
        system_instruction: STUDIO_SYSTEM_INSTRUCTION,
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

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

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

  if (isProduction) {
    if (fs.existsSync(DIST_DIR)) {
      app.use(express.static(DIST_DIR, { maxAge: '1d' }));
    }
    app.use((req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found.' });
        return;
      }
      const indexFile = path.join(DIST_DIR, 'index.html');
      if (fs.existsSync(indexFile)) {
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

import { ChangeEvent, useId, useRef, useState } from 'react';
import { CreditCard, Download, Palette, Send, Trash2, Upload } from 'lucide-react';

interface BusinessCardMakerDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

interface CardTheme {
  c1: string;
  c2: string;
  accent: string;
}

type CardLayout = 'classic' | 'modern';

const PRESET_THEMES: { label: string; c1: string; c2: string; accent: string }[] = [
  { label: 'Royal Indigo', c1: '#5b3df5', c2: '#21125e', accent: '#ff7eb3' },
  { label: 'Emerald Ocean', c1: '#0d9488', c2: '#0f172a', accent: '#38bdf8' },
  { label: 'Sunset Ember', c1: '#e11d48', c2: '#4c0519', accent: '#fbbf24' },
  { label: 'Obsidian Gold', c1: '#27272a', c2: '#09090b', accent: '#f59e0b' },
  { label: 'Midnight Cobalt', c1: '#2563eb', c2: '#0f172a', accent: '#34d399' },
];

const CARD_W = 900;
const CARD_H = 500;
const CARD_FONT = 'Inter, Segoe UI, Roboto, Helvetica, Arial, sans-serif';

const ICON_EMAIL =
  'M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z';
const ICON_PHONE =
  'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';
const ICON_WEB =
  'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z';

function hslToHex(h: number, s: number, l: number): string {
  const hue = ((h % 360) + 360) % 360;
  const sat = s / 100;
  const light = l / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = light - c / 2;
  let r = 0;
  let g = 0;
  let b = 0;

  if (hue < 60) {
    r = c;
    g = x;
  } else if (hue < 120) {
    r = x;
    g = c;
  } else if (hue < 180) {
    g = c;
    b = x;
  } else if (hue < 240) {
    g = x;
    b = c;
  } else if (hue < 300) {
    r = x;
    b = c;
  } else {
    r = c;
    b = x;
  }

  const toHex = (v: number) => {
    const clamped = Math.max(0, Math.min(255, Math.round((v + m) * 255)));
    return clamped.toString(16).padStart(2, '0');
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function generateRandomTheme(): CardTheme {
  const h1 = Math.floor(Math.random() * 360);
  const h2 = (h1 + 35 + Math.floor(Math.random() * 90)) % 360;
  return {
    c1: hslToHex(h1, 76, 48),
    c2: hslToHex(h2, 82, 24),
    accent: hslToHex((h1 + 190) % 360, 92, 70),
  };
}

function initialsFrom(name: string): string {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function clampText(str: string, max: number): string {
  const cleaned = String(str ?? '');
  return cleaned.length <= max ? cleaned : `${cleaned.slice(0, max - 1).replace(/\s+$/, '')}…`;
}

export function BusinessCardMakerDemoSite({ onSubmitToBot }: BusinessCardMakerDemoSiteProps) {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `bgGrad-${uid}`;
  const ringGradId = `ringGrad-${uid}`;
  const photoClipId = `photoClip-${uid}`;

  const svgRef = useRef<SVGSVGElement>(null);

  const [name, setName] = useState('Alex Morgan');
  const [position, setPosition] = useState('Senior Product Designer');
  const [email, setEmail] = useState('alex.morgan@studio.design');
  const [phone, setPhone] = useState('+1 (555) 019 - 4477');
  const [website, setWebsite] = useState('studio.design');
  const [layout, setLayout] = useState<CardLayout>('classic');
  const [theme, setTheme] = useState<CardTheme>({
    c1: '#5b3df5',
    c2: '#21125e',
    accent: '#ff7eb3',
  });

  const [photo, setPhoto] = useState<string | null>(null);
  const [photoLabel, setPhotoLabel] = useState('Upload photo');
  const [logo, setLogo] = useState<string | null>(null);
  const [logoLabel, setLogoLabel] = useState('Upload logo');

  const [isExporting, setIsExporting] = useState(false);
  const [toast, setToast] = useState<{ msg: string; isError: boolean } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  function notify(msg: string, isError = false) {
    setToast({ msg, isError });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3600);
  }

  function processImageFile(
    e: ChangeEvent<HTMLInputElement>,
    maxSize: number,
    target: 'photo' | 'logo'
  ) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!/^image\//i.test(file.type)) {
      notify('Please select a valid image file.', true);
      return;
    }

    const objUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        const scale = Math.min(1, maxSize / Math.max(w, h));
        const cw = Math.max(1, Math.round(w * scale));
        const ch = Math.max(1, Math.round(h * scale));

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, cw, ch);

        URL.revokeObjectURL(objUrl);

        let dataUrl = '';
        try {
          dataUrl = canvas.toDataURL('image/png');
        } catch {
          const reader = new FileReader();
          reader.onload = (ev) => {
            const res = String(ev.target?.result ?? '');
            if (target === 'photo') {
              setPhoto(res);
              setPhotoLabel(file.name.length > 14 ? `${file.name.slice(0, 11)}…` : file.name);
            } else {
              setLogo(res);
              setLogoLabel(file.name.length > 14 ? `${file.name.slice(0, 11)}…` : file.name);
            }
          };
          reader.readAsDataURL(file);
          return;
        }

        const shortName = file.name.length > 14 ? `${file.name.slice(0, 11)}…` : file.name;
        if (target === 'photo') {
          setPhoto(dataUrl);
          setPhotoLabel(shortName);
        } else {
          setLogo(dataUrl);
          setLogoLabel(shortName);
        }
        notify(target === 'photo' ? 'Profile photo added to card!' : 'Brand logo added to card!');
      } catch {
        URL.revokeObjectURL(objUrl);
        notify('Could not process that image.', true);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objUrl);
      notify('Unsupported image format.', true);
    };

    img.src = objUrl;
  }

  function handleDownloadPng() {
    if (!svgRef.current) return;
    setIsExporting(true);
    const SCALE = 2;

    try {
      const clone = svgRef.current.cloneNode(true) as SVGSVGElement;
      clone.setAttribute('width', String(CARD_W * SCALE));
      clone.setAttribute('height', String(CARD_H * SCALE));
      clone.setAttribute('viewBox', `0 0 ${CARD_W} ${CARD_H}`);

      let xml = new XMLSerializer().serializeToString(clone);
      if (!xml.includes('xmlns="http://www.w3.org/2000/svg"')) {
        xml = xml.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
      }
      if (xml.includes('xlink:') && !xml.includes('xmlns:xlink')) {
        xml = xml.replace('<svg', '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');
      }

      const blob = new Blob([`<?xml version="1.0" encoding="UTF-8" standalone="no"?>${xml}`], {
        type: 'image/svg+xml;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const img = new Image();

      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = CARD_W * SCALE;
          canvas.height = CARD_H * SCALE;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
          URL.revokeObjectURL(url);

          const triggerDownload = (dataUrl: string) => {
            const safeName =
              (name || 'business-card')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '') || 'business-card';
            const a = document.createElement('a');
            a.href = dataUrl;
            a.download = `${safeName}-card.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setIsExporting(false);
            notify('1800×1000 Retina PNG downloaded!');
            if (dataUrl.startsWith('blob:')) {
              window.setTimeout(() => URL.revokeObjectURL(dataUrl), 2000);
            }
          };

          if (canvas.toBlob) {
            canvas.toBlob((b) => {
              triggerDownload(b ? URL.createObjectURL(b) : canvas.toDataURL('image/png'));
            }, 'image/png');
          } else {
            triggerDownload(canvas.toDataURL('image/png'));
          }
        } catch {
          URL.revokeObjectURL(url);
          setIsExporting(false);
          notify('PNG export failed.', true);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        setIsExporting(false);
        notify('Could not render SVG for PNG export.', true);
      };

      img.src = url;
    } catch {
      setIsExporting(false);
      notify('Download error occurred.', true);
    }
  }

  function handleSendCardToWhatsApp() {
    const cleanName = name.trim() || 'Business Owner';
    const cleanRole = position.trim() || 'Founder';
    const formatted =
      `📇 *Digital Business Card Ready*\n` +
      `• Name: ${cleanName}\n` +
      `• Role: ${cleanRole}\n` +
      `• Email: ${email || 'N/A'}\n` +
      `• Phone: ${phone || 'N/A'}\n` +
      `• Website: ${website || 'N/A'}\n` +
      `• Layout: ${layout === 'modern' ? 'Modern Split' : 'Classic'} (${theme.c1} → ${theme.c2})`;
    onSubmitToBot(formatted, cleanName, `${cleanRole} (${layout} Card)`);
    notify('Card details synced to WhatsApp Assistant!');
  }

  const isModern = layout === 'modern';
  const photoCx = isModern ? 710 : 170;
  const photoCy = isModern ? 240 : 250;
  const photoR = isModern ? 92 : 100;
  const textX = isModern ? 65 : 330;
  const nameY = isModern ? 175 : 190;
  const startY = nameY + 122;
  const logoX = isModern ? 65 : 720;
  const logoY = isModern ? 42 : 45;

  const contactRows = [
    { icon: ICON_EMAIL, value: clampText(email, 32), y: startY },
    { icon: ICON_PHONE, value: clampText(phone, 26), y: startY + 46 },
    { icon: ICON_WEB, value: clampText(website, 30), y: startY + 92 },
  ];

  return (
    <div
      className="relative min-h-[600px] text-[#e9edf7]"
      style={{
        background:
          'radial-gradient(1000px 500px at 8% -10%, #2b1a5e 0%, transparent 60%), radial-gradient(800px 460px at 100% 0%, #06364a 0%, transparent 55%), #080a12',
      }}
    >
      {/* Inline Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-xl border border-white/15 px-4 py-2.5 text-xs font-semibold text-white shadow-xl ${
            toast.isError ? 'bg-[#b3261e]' : 'bg-[#1e293b]'
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Compact Studio Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/30 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#7c5cff] to-[#ff5c8a] text-white shadow">
            <CreditCard className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-white">Online Business Card Maker</p>
            <p className="text-[11px] text-[#98a2b8]">Live Vector SVG Studio · 1800×1000 Retina PNG</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleSendCardToWhatsApp}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#25d366] px-3 py-1.5 text-xs font-bold text-[#052e16] transition hover:brightness-105"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Share on WhatsApp</span>
        </button>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-12">
        {/* Preview Column */}
        <div className="flex flex-col gap-3.5 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl bg-[#0d1018] shadow-2xl ring-1 ring-white/10">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${CARD_W} ${CARD_H}`}
              preserveAspectRatio="xMidYMid meet"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Business card live preview"
              className="block h-auto w-full"
            >
              <defs>
                <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={theme.c1} />
                  <stop offset="100%" stopColor={theme.c2} />
                </linearGradient>
                <linearGradient id={ringGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor={theme.accent} />
                </linearGradient>
                <clipPath id={photoClipId}>
                  <circle cx={photoCx} cy={photoCy} r={photoR} />
                </clipPath>
              </defs>

              {/* Background */}
              <rect x={0} y={0} width={CARD_W} height={CARD_H} fill={`url(#${bgGradId})`} />

              {/* Decorative Shapes */}
              {isModern ? (
                <>
                  <rect x={540} y={0} width={360} height={CARD_H} fill="#000000" opacity={0.24} />
                  <line
                    x1={540}
                    y1={0}
                    x2={540}
                    y2={CARD_H}
                    stroke={theme.accent}
                    strokeWidth={3}
                    opacity={0.85}
                  />
                  <circle cx={860} cy={460} r={140} fill={theme.accent} opacity={0.12} />
                </>
              ) : (
                <>
                  <circle cx={820} cy={40} r={190} fill="#ffffff" opacity={0.08} />
                  <circle cx={55} cy={485} r={150} fill="#ffffff" opacity={0.06} />
                  <circle cx={895} cy={440} r={105} fill="#ffffff" opacity={0.05} />
                  <path
                    d="M0,500 L0,392 C210,332 430,470 900,352 L900,500 Z"
                    fill="#ffffff"
                    opacity={0.06}
                  />
                  <rect x={0} y={0} width={CARD_W} height={6} fill={theme.accent} opacity={0.95} />
                </>
              )}

              {/* Photo / Initials Circle */}
              <circle
                cx={photoCx}
                cy={photoCy}
                r={photoR + 16}
                fill="none"
                stroke="#ffffff"
                strokeWidth={2}
                opacity={0.32}
              />
              <circle cx={photoCx} cy={photoCy} r={photoR + 7} fill={`url(#${ringGradId})`} />

              {photo ? (
                <image
                  x={photoCx - photoR}
                  y={photoCy - photoR}
                  width={photoR * 2}
                  height={photoR * 2}
                  href={photo}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#${photoClipId})`}
                />
              ) : (
                <>
                  <circle cx={photoCx} cy={photoCy} r={photoR} fill="#ffffff" fillOpacity={0.2} />
                  <text
                    x={photoCx}
                    y={photoCy + 20}
                    fill="#ffffff"
                    fontFamily={CARD_FONT}
                    fontSize={isModern ? 54 : 62}
                    fontWeight={700}
                    textAnchor="middle"
                  >
                    {initialsFrom(name)}
                  </text>
                </>
              )}

              {/* Name & Position */}
              <text
                x={textX}
                y={nameY}
                fill="#ffffff"
                fontFamily={CARD_FONT}
                fontSize={isModern ? 42 : 46}
                fontWeight={700}
                letterSpacing={-0.5}
              >
                {clampText(name || 'Your Name', isModern ? 18 : 22)}
              </text>

              <text
                x={textX}
                y={nameY + 42}
                fill={theme.accent}
                fontFamily={CARD_FONT}
                fontSize={16}
                fontWeight={700}
                letterSpacing={2.8}
              >
                {clampText(String(position || 'Your Position').toUpperCase(), 28)}
              </text>

              <line
                x1={textX}
                y1={nameY + 72}
                x2={isModern ? 480 : 810}
                y2={nameY + 72}
                stroke="#ffffff"
                strokeWidth={1.5}
                strokeLinecap="round"
                opacity={0.28}
              />

              {/* Contact Rows */}
              {contactRows.map(
                (row) =>
                  row.value && (
                    <g key={row.y}>
                      <circle cx={textX + 15} cy={row.y - 6} r={17} fill="#ffffff" opacity={0.15} />
                      <path
                        d={row.icon}
                        fill="#ffffff"
                        opacity={0.95}
                        transform={`translate(${textX + 6} ${row.y - 15}) scale(0.75)`}
                      />
                      <text
                        x={textX + 44}
                        y={row.y}
                        fill="#ffffff"
                        fontFamily={CARD_FONT}
                        fontSize={18.5}
                        fontWeight={500}
                        opacity={0.94}
                      >
                        {row.value}
                      </text>
                    </g>
                  )
              )}

              {/* Brand Logo */}
              {logo ? (
                <image
                  x={logoX}
                  y={logoY}
                  width={140}
                  height={66}
                  href={logo}
                  preserveAspectRatio={isModern ? 'xMinYMid meet' : 'xMidYMid meet'}
                />
              ) : (
                <>
                  <rect
                    x={logoX}
                    y={logoY}
                    width={130}
                    height={56}
                    rx={12}
                    ry={12}
                    fill="#ffffff"
                    fillOpacity={0.1}
                    stroke="#ffffff"
                    strokeOpacity={0.35}
                    strokeWidth={1.5}
                    strokeDasharray="6 5"
                  />
                  <text
                    x={logoX + 65}
                    y={logoY + 33}
                    fill="#ffffff"
                    fontFamily={CARD_FONT}
                    fontSize={14}
                    fontWeight={700}
                    letterSpacing={3}
                    textAnchor="middle"
                    opacity={0.55}
                  >
                    LOGO
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* Theme Swatches & Layout Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                Themes
              </span>
              {PRESET_THEMES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  title={preset.label}
                  onClick={() =>
                    setTheme({ c1: preset.c1, c2: preset.c2, accent: preset.accent })
                  }
                  className="h-6 w-6 rounded-full border-2 border-white/30 transition hover:scale-110 hover:border-white"
                  style={{
                    background: `linear-gradient(135deg, ${preset.c1}, ${preset.c2})`,
                  }}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Card layout">
              <button
                type="button"
                onClick={() => setLayout('classic')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  layout === 'classic'
                    ? 'bg-[#7c5cff] text-white'
                    : 'border border-white/15 bg-white/5 text-[#e9edf7] hover:bg-white/10'
                }`}
              >
                Classic
              </button>
              <button
                type="button"
                onClick={() => setLayout('modern')}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  layout === 'modern'
                    ? 'bg-[#7c5cff] text-white'
                    : 'border border-white/15 bg-white/5 text-[#e9edf7] hover:bg-white/10'
                }`}
              >
                Modern Split
              </button>
            </div>
          </div>
        </div>

        {/* Control Panel Column */}
        <aside className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md lg:col-span-5">
          <div>
            <h3 className="bg-gradient-to-r from-white via-[#b9a8ff] to-[#ff9bc0] bg-clip-text text-base font-bold text-transparent">
              Business Card Maker
            </h3>
            <p className="text-xs text-[#98a2b8]">Edit the fields below — the card updates live.</p>
          </div>

          <div className="space-y-2.5">
            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                Full name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Morgan"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder-[#6c7689] outline-none focus:border-[#7c5cff]"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                Position
              </label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. Product Designer"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder-[#6c7689] outline-none focus:border-[#7c5cff]"
              />
            </div>

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder-[#6c7689] outline-none focus:border-[#7c5cff]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 000 0000"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder-[#6c7689] outline-none focus:border-[#7c5cff]"
                />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                  Website / Handle
                </label>
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="yourwebsite.com"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white placeholder-[#6c7689] outline-none focus:border-[#7c5cff]"
                />
              </div>
            </div>

            {/* Custom Color Pickers */}
            <div>
              <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                Custom Colors
              </span>
              <div className="grid grid-cols-3 gap-2">
                <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-black/25 px-2.5 py-1.5 text-[11px]">
                  <input
                    type="color"
                    value={theme.c1}
                    onChange={(e) => setTheme((prev) => ({ ...prev, c1: e.target.value }))}
                    className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <span>Start</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-black/25 px-2.5 py-1.5 text-[11px]">
                  <input
                    type="color"
                    value={theme.c2}
                    onChange={(e) => setTheme((prev) => ({ ...prev, c2: e.target.value }))}
                    className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <span>End</span>
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-black/25 px-2.5 py-1.5 text-[11px]">
                  <input
                    type="color"
                    value={theme.accent}
                    onChange={(e) => setTheme((prev) => ({ ...prev, accent: e.target.value }))}
                    className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                  />
                  <span>Accent</span>
                </label>
              </div>
            </div>

            {/* Photo & Logo Uploads */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                    Photo
                  </span>
                  {photo && (
                    <button
                      type="button"
                      onClick={() => {
                        setPhoto(null);
                        setPhotoLabel('Upload photo');
                      }}
                      className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#ff8fa3] hover:underline"
                    >
                      <Trash2 className="h-2.5 w-2.5" aria-hidden="true" />
                      Remove
                    </button>
                  )}
                </div>
                <label className="relative flex cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-dashed border-white/30 bg-white/5 px-2 py-2.5 text-xs font-semibold text-[#e9edf7] transition hover:border-[#7c5cff] hover:bg-[#7c5cff]/15">
                  <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{photoLabel}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => processImageFile(e, 480, 'photo')}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#98a2b8]">
                    Logo
                  </span>
                  {logo && (
                    <button
                      type="button"
                      onClick={() => {
                        setLogo(null);
                        setLogoLabel('Upload logo');
                      }}
                      className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#ff8fa3] hover:underline"
                    >
                      <Trash2 className="h-2.5 w-2.5" aria-hidden="true" />
                      Remove
                    </button>
                  )}
                </div>
                <label className="relative flex cursor-pointer items-center justify-center gap-1.5 overflow-hidden rounded-xl border border-dashed border-white/30 bg-white/5 px-2 py-2.5 text-xs font-semibold text-[#e9edf7] transition hover:border-[#7c5cff] hover:bg-[#7c5cff]/15">
                  <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{logoLabel}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => processImageFile(e, 320, 'logo')}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="mt-1 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setTheme(generateRandomTheme())}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/15"
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Random Colors</span>
            </button>
            <button
              type="button"
              disabled={isExporting}
              onClick={handleDownloadPng}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7c5cff] via-[#b34cff] to-[#ff5c8a] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:brightness-110 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isExporting ? 'Generating PNG…' : 'Download High-Res PNG'}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

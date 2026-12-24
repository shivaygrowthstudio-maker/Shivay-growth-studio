import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLIENT_PITCH_GUIDES,
  Language,
} from '../data/demos';

interface PitchGuideModalProps {
  open: boolean;
  language: Language;
  onClose: () => void;
  onOpenDemoById: (demoId: number) => void;
}

export function PitchGuideModal({
  open,
  language,
  onClose,
  onOpenDemoById,
}: PitchGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pitch-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-4"
    >
      <div className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#e6d8bd] bg-white shadow-2xl dark:border-white/15 dark:bg-[#0d1426]">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#e6d8bd] bg-[#35100f] px-5 py-4 text-white sm:px-6 dark:border-white/10 dark:bg-[#090f1d]">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#f5dfb1] dark:text-sky-400" aria-hidden="true" />
            <div>
              <h2
                id="pitch-modal-title"
                className="font-display text-lg font-bold text-[#f5dfb1] dark:text-white"
              >
                {language === 'hi'
                  ? 'क्लाइंट को डेमो दिखाने की आसान पिच गाइड'
                  : 'Local Client Demo Pitch Guide'}
              </h2>
              <p className="text-xs text-white/80 dark:text-slate-400">
                Shivay Growth Studio · Sales &amp; Conversion Playbook
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pitch guide modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5 sm:p-6">
          {CLIENT_PITCH_GUIDES.map((guide) => (
            <div
              key={guide.id}
              className="rounded-xl border border-[#e6d8bd] bg-[#faf5ec] p-4 sm:p-5 dark:border-white/10 dark:bg-[#090f1d]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wider text-[#8a6016] tabular-nums dark:text-sky-400">
                  {guide.number} · {guide.highlightBenefit}
                </span>
              </div>

              <h3 className="mt-1.5 font-display text-base font-bold text-[#35100f] dark:text-white">
                {guide.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[#211715] dark:text-slate-200">
                {guide.pitchHindi}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-[#6b5d50] dark:text-slate-400">
                {guide.pitchEnglish}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e6d8bd] pt-3 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#12733e] dark:text-emerald-400">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Interactive Website + WhatsApp Bot Ready</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDemoById(guide.recommendedDemoId);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#35100f] hover:underline dark:text-sky-400"
                >
                  <span>लाइव डेमो खोलें</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e6d8bd] bg-[#faf5ec] px-5 py-4 sm:px-6 dark:border-white/10 dark:bg-[#090f1d]">
          <p className="text-xs text-[#6b5d50] dark:text-slate-400">
            अपनी एजेंसी या बिज़नेस के लिए कस्टम डेमो चाहिए?
          </p>
          <a
            href={buildWhatsAppUrl(
              'Hello Shivay Growth Studio! I checked the Client Pitch Guide and want a custom Website + WhatsApp Automation setup.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-[#128c4b] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0f7540] dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <span>WhatsApp पर बात करें</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

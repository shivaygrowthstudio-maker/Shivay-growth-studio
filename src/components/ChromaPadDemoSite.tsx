import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  AlertTriangle,
  Bold,
  Check,
  Download,
  FileText,
  Highlighter,
  Italic,
  MessageCircle,
  PaintBucket,
  Sparkles,
  Strikethrough,
  Terminal,
  Trash2,
  Underline,
} from 'lucide-react';

interface ChromaPadDemoSiteProps {
  onSubmitToBot: (formattedMessage: string, customerName: string, summary: string) => void;
}

const STATE_COMMANDS = [
  'bold',
  'italic',
  'underline',
  'strikeThrough',
  'justifyLeft',
  'justifyCenter',
  'justifyRight',
] as const;

export function ChromaPadDemoSite({ onSubmitToBot }: ChromaPadDemoSiteProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const [docTitle, setDocTitle] = useState('Untitled_Document');
  const [vimEnabled, setVimEnabled] = useState(false);
  const [vimMode, setVimMode] = useState<'NORMAL' | 'INSERT'>('INSERT');
  const [fontFamily, setFontFamily] = useState('Inter, sans-serif');
  const [fontSize, setFontSize] = useState('16px');
  const [fontColor, setFontColor] = useState('#1e293b');
  const [highlightColor, setHighlightColor] = useState('#fef08a');
  const [paperBg, setPaperBg] = useState('#ffffff');
  const [editorTextColor, setEditorTextColor] = useState('#1e293b');

  const [activeCmds, setActiveCmds] = useState<Record<string, boolean>>({});
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    updateStats();
  }, []);

  function showToast(msg: string) {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function updateToolbarStates() {
    const next: Record<string, boolean> = {};
    STATE_COMMANDS.forEach((cmd) => {
      try {
        next[cmd] = document.queryCommandState(cmd);
      } catch {
        next[cmd] = false;
      }
    });
    setActiveCmds(next);
  }

  function updateStats() {
    const text = editorRef.current?.innerText || '';
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.replace(/\n/g, '').length;
    setWordCount(words);
    setCharCount(chars);
  }

  function execCmd(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    updateToolbarStates();
    updateStats();
  }

  function applyFontFamily(font: string) {
    setFontFamily(font);
    editorRef.current?.focus();
    document.execCommand('fontName', false, font);
    if (!window.getSelection()?.toString() && editorRef.current) {
      editorRef.current.style.fontFamily = font;
    }
  }

  function applyProperFontSize(pxSize: string) {
    setFontSize(pxSize);
    const editor = editorRef.current;
    if (!editor) return;
    editor.focus();
    const selection = window.getSelection();

    if (!selection || !selection.rangeCount || selection.isCollapsed) {
      editor.style.fontSize = pxSize;
      showToast(`Default font size set to ${pxSize}`);
      return;
    }

    document.execCommand('fontSize', false, '7');
    const fontEls = editor.querySelectorAll('font[size="7"]');
    fontEls.forEach((el) => {
      const span = document.createElement('span');
      span.style.fontSize = pxSize;
      span.innerHTML = el.innerHTML;
      el.parentNode?.replaceChild(span, el);
    });
  }

  function applyPageBackground(color: string) {
    setPaperBg(color);
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    setEditorTextColor(brightness < 125 ? '#f8fafc' : '#1e293b');
  }

  function toggleVimMode() {
    setVimEnabled((prev) => {
      const next = !prev;
      if (next) {
        setVimMode('NORMAL');
        showToast('Vim Mode Enabled (Press "i" to Insert, "Esc" for Normal)');
      } else {
        setVimMode('INSERT');
        showToast('Vim Mode Disabled');
      }
      return next;
    });
    editorRef.current?.focus();
  }

  function handleEditorKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!vimEnabled) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      setVimMode('NORMAL');
      return;
    }

    if (vimMode === 'NORMAL') {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      const sel = window.getSelection() as Selection & {
        modify?: (alter: string, direction: string, granularity: string) => void;
      };

      switch (e.key) {
        case 'i':
          setVimMode('INSERT');
          break;
        case 'a':
          setVimMode('INSERT');
          sel?.modify?.('move', 'forward', 'character');
          break;
        case 'h':
          sel?.modify?.('move', 'backward', 'character');
          break;
        case 'l':
          sel?.modify?.('move', 'forward', 'character');
          break;
        case 'j':
          sel?.modify?.('move', 'forward', 'line');
          break;
        case 'k':
          sel?.modify?.('move', 'backward', 'line');
          break;
        case 'w':
          sel?.modify?.('move', 'forward', 'word');
          break;
        case 'b':
          sel?.modify?.('move', 'backward', 'word');
          break;
        case 'x':
          document.execCommand('forwardDelete');
          updateStats();
          break;
        case 'u':
          document.execCommand('undo');
          updateStats();
          break;
      }
    }
  }

  function downloadTxtFile() {
    const plainText = editorRef.current?.innerText || '';
    let fileName = docTitle.trim() || 'Untitled_Document';
    fileName = fileName.replace(/[^a-z0-9_\-\s]/gi, '_');
    if (!fileName.toLowerCase().endsWith('.txt')) {
      fileName += '.txt';
    }
    const blob = new Blob([plainText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Downloaded "${fileName}" successfully!`);
  }

  function sendNotesToWhatsApp() {
    const text = (editorRef.current?.innerText || '').trim();
    const snippet = text ? text.slice(0, 260) : 'Empty draft document';
    onSubmitToBot(
      `ChromaPad Document: ${docTitle}.txt\nWords: ${wordCount} | Chars: ${charCount}\n\n${snippet}`,
      'ChromaPad Author',
      `${docTitle}.txt (${wordCount} words)`
    );
    showToast('Document notes sent to WhatsApp Bot!');
  }

  function confirmClearEditor() {
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
    }
    setPaperBg('#ffffff');
    setEditorTextColor('#1e293b');
    updateStats();
    setClearModalOpen(false);
    showToast('Document cleared!');
    editorRef.current?.focus();
  }

  return (
    <div
      className="relative flex min-h-[680px] flex-col p-3 font-sans text-slate-800 sm:p-5"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f64f59 100%)',
      }}
    >
      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Main Studio Shell */}
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/95 shadow-2xl backdrop-blur-xl">
        {/* Colorful Gradient Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-4 py-3 text-white sm:px-5">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-2xl border border-white/30 bg-white/20 shadow-inner">
              <Sparkles className="h-4 w-4 text-yellow-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold tracking-tight">ChromaPad</h1>
                <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold tracking-wider text-slate-900 uppercase">
                  Studio
                </span>
              </div>
              <p className="hidden text-[11px] text-indigo-100 sm:block">
                Colorful Rich Text &amp; Vim-Enhanced WordPad
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center rounded-xl border border-white/25 bg-white/15 px-2.5 py-1">
              <FileText className="mr-1.5 h-3.5 w-3.5 text-pink-200" />
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                aria-label="Document Title"
                className="w-28 bg-transparent text-xs font-medium text-white placeholder-indigo-200 focus:outline-none sm:w-36"
              />
              <span className="font-mono text-[11px] text-indigo-200">.txt</span>
            </div>

            <button
              type="button"
              onClick={toggleVimMode}
              title="Toggle Vim Keybindings (Esc = Normal, i = Insert)"
              className={`flex items-center gap-1.5 rounded-xl border border-emerald-400/40 bg-slate-900/40 px-2.5 py-1.5 text-xs font-semibold text-emerald-300 transition hover:bg-slate-900/60 ${
                vimEnabled ? 'ring-2 ring-emerald-400' : ''
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>
                Vim: <strong>{vimEnabled ? 'ON' : 'OFF'}</strong>
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (!(editorRef.current?.innerText || '').trim()) {
                  showToast('Document is already empty.');
                  return;
                }
                setClearModalOpen(true);
              }}
              className="flex items-center gap-1 rounded-xl bg-rose-500/85 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Clear</span>
            </button>

            <button
              type="button"
              onClick={downloadTxtFile}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-md hover:from-emerald-300 hover:to-teal-400"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.TXT</span>
            </button>

            <button
              type="button"
              onClick={sendNotesToWhatsApp}
              className="flex items-center gap-1 rounded-xl bg-white/20 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/30"
              title="Send document text to WhatsApp Bot"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* Rich Formatting Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200/80 bg-slate-50/90 px-3 py-2 select-none sm:px-4">
          <select
            aria-label="Select Font"
            value={fontFamily}
            onChange={(e) => applyFontFamily(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-indigo-400"
          >
            <option value="Inter, sans-serif">Inter (Modern)</option>
            <option value="'Roboto', sans-serif">Roboto</option>
            <option value="'Lora', serif">Lora (Serif)</option>
            <option value="'Playfair Display', serif">Playfair Display</option>
            <option value="'Fira Code', monospace">Fira Code (Mono)</option>
            <option value="'Pacifico', cursive">Pacifico (Script)</option>
            <option value="Arial, sans-serif">Arial</option>
            <option value="'Times New Roman', serif">Times New Roman</option>
          </select>

          <select
            aria-label="Font Size"
            value={fontSize}
            onChange={(e) => applyProperFontSize(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 outline-none focus:border-purple-400"
          >
            <option value="12px">12 px</option>
            <option value="14px">14 px</option>
            <option value="16px">16 px (Normal)</option>
            <option value="18px">18 px</option>
            <option value="20px">20 px</option>
            <option value="24px">24 px (Subheading)</option>
            <option value="30px">30 px (Heading)</option>
            <option value="36px">36 px (Large)</option>
            <option value="48px">48 px (Title)</option>
          </select>

          <div className="flex items-center gap-0.5 rounded-xl border border-slate-200 bg-white p-1">
            {[
              { cmd: 'bold', Icon: Bold, title: 'Bold' },
              { cmd: 'italic', Icon: Italic, title: 'Italic' },
              { cmd: 'underline', Icon: Underline, title: 'Underline' },
              { cmd: 'strikeThrough', Icon: Strikethrough, title: 'Strikethrough' },
            ].map(({ cmd, Icon, title }) => (
              <button
                key={cmd}
                type="button"
                title={title}
                onClick={() => execCmd(cmd)}
                className={`grid h-7 w-7 place-items-center rounded-lg transition ${
                  activeCmds[cmd]
                    ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-indigo-50 hover:text-indigo-600'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-0.5 rounded-xl border border-slate-200 bg-white p-1">
            {[
              { cmd: 'justifyLeft', Icon: AlignLeft, title: 'Align Left' },
              { cmd: 'justifyCenter', Icon: AlignCenter, title: 'Align Center' },
              { cmd: 'justifyRight', Icon: AlignRight, title: 'Align Right' },
            ].map(({ cmd, Icon, title }) => (
              <button
                key={cmd}
                type="button"
                title={title}
                onClick={() => execCmd(cmd)}
                className={`grid h-7 w-7 place-items-center rounded-lg transition ${
                  activeCmds[cmd]
                    ? 'bg-gradient-to-r from-indigo-500 to-pink-500 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-pink-50 hover:text-pink-600'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <label
              title="Font Color"
              className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1"
            >
              <span className="bg-gradient-to-r from-rose-500 to-amber-500 bg-clip-text text-xs font-bold text-transparent">
                A
              </span>
              <input
                type="color"
                value={fontColor}
                onChange={(e) => {
                  setFontColor(e.target.value);
                  execCmd('foreColor', e.target.value);
                }}
                className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>

            <label
              title="Highlight Color"
              className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1"
            >
              <Highlighter className="h-3.5 w-3.5 text-amber-500" />
              <input
                type="color"
                value={highlightColor}
                onChange={(e) => {
                  setHighlightColor(e.target.value);
                  editorRef.current?.focus();
                  if (!document.execCommand('hiliteColor', false, e.target.value)) {
                    document.execCommand('backColor', false, e.target.value);
                  }
                }}
                className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>

            <label
              title="Paper Background Color"
              className="flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-2 py-1"
            >
              <PaintBucket className="h-3.5 w-3.5 text-teal-500" />
              <span className="hidden text-[11px] font-medium text-slate-600 md:inline">Page</span>
              <input
                type="color"
                value={paperBg}
                onChange={(e) => applyPageBackground(e.target.value)}
                className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>
        </div>

        {/* Paper Workspace */}
        <main className="flex flex-1 justify-center overflow-y-auto bg-gradient-to-b from-slate-100 to-indigo-50/70 p-4 sm:p-6">
          <div
            className="flex min-h-[380px] w-full max-w-3xl flex-col rounded-2xl p-6 shadow-xl transition-colors"
            style={{ backgroundColor: paperBg }}
          >
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              spellCheck
              onInput={() => {
                updateStats();
                updateToolbarStates();
              }}
              onKeyUp={updateToolbarStates}
              onMouseUp={updateToolbarStates}
              onKeyDown={handleEditorKeyDown}
              data-placeholder="Start typing your masterpiece here... Select text to style with Bold, Italic, Underline, Strikethrough, Custom Fonts, Sizes, and Colors!"
              className="w-full flex-1 leading-relaxed break-words focus:outline-none empty:before:block empty:before:text-slate-400 empty:before:content-[attr(data-placeholder)]"
              style={{
                fontFamily,
                fontSize,
                color: editorTextColor,
              }}
            />
          </div>
        </main>

        {/* Status Bar */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-600">
          <div className="flex items-center gap-2.5">
            {vimEnabled && (
              <span
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                  vimMode === 'NORMAL'
                    ? 'border-amber-300 bg-amber-100 text-amber-800'
                    : 'border-emerald-300 bg-emerald-100 text-emerald-800'
                }`}
              >
                {vimMode === 'NORMAL' ? 'VIM: NORMAL (h/j/k/l, i, x, u)' : 'VIM: INSERT MODE'}
              </span>
            )}
            <span className="flex items-center gap-1.5 text-[11px]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>Ready</span>
            </span>
          </div>

          <div className="flex items-center gap-3 font-medium">
            <span className="rounded-lg bg-indigo-50 px-2.5 py-0.5 text-[11px] text-indigo-700">
              Words: <strong>{wordCount}</strong>
            </span>
            <span className="rounded-lg bg-pink-50 px-2.5 py-0.5 text-[11px] text-pink-700">
              Chars: <strong>{charCount}</strong>
            </span>
          </div>
        </footer>
      </div>

      {/* Clear Confirmation Modal */}
      {clearModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setClearModalOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl">
            <div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-rose-100 text-rose-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Clear Document?</h3>
            <p className="mt-1 text-xs text-slate-600">
              This will erase all your current text and formatting. Are you sure you want to start
              fresh?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setClearModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmClearEditor}
                className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

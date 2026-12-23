'use client';

import { useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { SURFACE } from './reading';

/** Text to copy (a link or a credit line) with a Copy button. Dec 23 2026 (Brex). The text is in the page HTML. */
export function CopyBox({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const textRef = useRef<HTMLParagraphElement>(null);

  /** Older way to copy, for browsers that block the clipboard: selects the text on the page, then copies it. */
  function copySelection(): boolean {
    const selection = window.getSelection();
    if (!textRef.current || !selection) return false;
    selection.selectAllChildren(textRef.current);
    return document.execCommand('copy');
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState(copySelection() ? 'copied' : 'failed'); // if both fail, the text is left selected for Ctrl+C
    }
    window.setTimeout(() => setState('idle'), 2500);
  }

  return (
    <div className={`${SURFACE} mb-4 flex flex-col gap-4 !border-[var(--pop)]/50 p-5 sm:flex-row sm:items-center sm:justify-between`}>
      <div className="min-w-0">
        <p className="mb-1 text-sm font-semibold text-white">{label}</p>
        <p ref={textRef} className="select-all text-[15px] leading-relaxed text-gray-300 [overflow-wrap:anywhere]">{text}</p>
      </div>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy: ${label}`}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--pop)] px-5 py-2.5 text-sm font-semibold text-[var(--on-pop)] transition-colors hover:bg-[var(--pop-hover)]"
      >
        {state === 'copied' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Press Ctrl+C' : 'Copy'}</span>
      </button>
    </div>
  );
}

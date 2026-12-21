'use client';

import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';

/*
 * Dec 21 2026 (Brex): the article "Share" button did nothing. Phones open their own share sheet; desktops copy the
 * article's address and say so for a few seconds. If neither works (old browser, blocked clipboard), it does nothing.
 */
export function ShareButton({ url, title, className }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    try {
      if (typeof navigator.share === 'function' && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // The reader closed the share sheet or the browser blocked the clipboard: nothing to do.
    }
  }

  return (
    <button type="button" onClick={share} className={className} aria-live="polite">
      {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Share2 className="w-4 h-4" aria-hidden="true" />}
      <span>{copied ? 'Link copied' : 'Share'}</span>
    </button>
  );
}

'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

type Status = 'idle' | 'copied' | 'failed';

const LABEL_KEYS = { idle: 'copy_label', copied: 'copied_label', failed: 'copy_failed_label' } as const;

export default function CopyButton({ text }: { text: string }) {
  const t = useTranslations('install');
  const [status, setStatus] = useState<Status>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copied = status === 'copied';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        style={{
          position: 'absolute',
          top: 10,
          right: 12,
          background: copied ? 'var(--accent-fill)' : 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 4,
          color: copied ? 'var(--on-accent)' : 'var(--color-dark-fg)',
          cursor: 'pointer',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.06em',
          padding: '4px 10px',
          textTransform: 'uppercase',
          transition: 'background 0.15s, color 0.15s',
        }}
      >
        {t(LABEL_KEYS[status])}
      </button>
      {/* Outside the button: screen readers do not reliably announce a live region nested in one. */}
      <span
        aria-live="polite"
        style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)', whiteSpace: 'nowrap' }}
      >
        {status === 'idle' ? '' : t(LABEL_KEYS[status])}
      </span>
    </>
  );
}

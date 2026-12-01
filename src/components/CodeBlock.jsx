'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CodeBlock.module.css';

export default function CodeBlock({ caption, language, code, copyLabel = 'copiar', copiedLabel = 'copiado ✓', copyAria = 'Copiar código' }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback para navegadores sin clipboard API disponible.
      const area = document.createElement('textarea');
      area.value = code;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), 2000);
      } finally {
        area.remove();
      }
    }
  };

  return <figure className={styles.figure}>
    <figcaption className={styles.bar}>
      <span className={styles.title}>{caption || language || 'terminal'}</span>
      <button
        type="button"
        className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
        onClick={handleCopy}
        aria-label={copyAria}
        data-no-print
      >
        {copied ? copiedLabel : copyLabel}
      </button>
    </figcaption>
    <pre className={styles.pre}><code>{code}</code></pre>
  </figure>;
}

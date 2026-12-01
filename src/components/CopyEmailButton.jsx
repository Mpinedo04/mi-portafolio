'use client';

import { useEffect, useRef, useState } from 'react';

export default function CopyEmailButton({ email, label, copiedLabel }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const area = document.createElement('textarea');
      area.value = email;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setCopied(false), 2200);
      } finally {
        area.remove();
      }
    }
  };

  return <button type="button" className="btn-ghost" onClick={handleCopy} aria-live="polite">
    {copied ? copiedLabel : label}
  </button>;
}

'use client';

import { useEffect, useState } from 'react';
import { PALETTE_EVENT } from './CommandPalette';

// Botón accesible para lanzar la paleta Ctrl+K / ⌘K desde el pie, la cabecera o la página 404.
export default function PaletteShortcutButton({ className = '', ariaLabel }) {
  const [label, setLabel] = useState('Ctrl K');

  useEffect(() => {
    const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    if (isMac) {
      const id = window.requestAnimationFrame(() => setLabel('⌘K'));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, []);

  return <button
    type="button"
    className={className}
    onClick={() => window.dispatchEvent(new CustomEvent(PALETTE_EVENT))}
    aria-label={ariaLabel}
  >
    <kbd>{label}</kbd>
  </button>;
}

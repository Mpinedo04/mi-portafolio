'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { t } from '@/i18n/ui';
import { useLang } from '@/i18n/useLang';
import { matrixRain } from '@/lib/fx/matrixRain';
import { toast } from '@/lib/fx/toast';

/*
 * Detalles globales sin interfaz propia:
 * - aparición editorial suave por GPU en títulos y etiquetas al entrar en pantalla (sin mutar texto ni mover cajas);
 * - luz que sigue al puntero en las tarjetas;
 * - saludo en la consola del navegador (con la flag 02 del mini-CTF);
 * - título de la pestaña al cambiar a otra;
 * - código Konami → lluvia Matrix por toda la página.
 */

const REVEAL_TARGETS = 'main .section-label, main h1, main h2';
const KONAMI = ['arrowup', 'arrowup', 'arrowdown', 'arrowdown', 'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 'b', 'a'];
let greeted = false;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function PageEffects() {
  const pathname = usePathname();
  const lang = useLang();

  // Aparición editorial por GPU (opacity + translate3d + blur) solo para elementos fuera del primer pantallazo.
  // No muta ningún nodo de texto, evitando 100 % el descuadre de cajas y saltos de línea (CLS = 0).
  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) return undefined;
    const tracked = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute('data-reveal', 'visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -3% 0px' });

    const timer = window.setTimeout(() => {
      const fold = window.innerHeight * 0.96;
      document.querySelectorAll(REVEAL_TARGETS).forEach((element) => {
        if (element.closest('#hero') || element.hasAttribute('data-no-reveal')) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < fold) return;
        element.setAttribute('data-reveal', '');
        tracked.push(element);
        observer.observe(element);
      });
    }, 80);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      tracked.forEach((element) => element.removeAttribute('data-reveal'));
    };
  }, [pathname]);

  // Luz que sigue al puntero dentro de las tarjetas.
  useEffect(() => {
    let current = null;
    let raf = 0;
    let lastEvent = null;
    const clear = (card) => { card?.style.removeProperty('--mx'); card?.style.removeProperty('--my'); };
    const paint = () => {
      raf = 0;
      const event = lastEvent;
      if (!event) return;
      const card = event.target?.closest?.('.project-card, .capability-card, .spotlight-card') || null;
      if (card !== current) { clear(current); current = card; }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      lastEvent = event;
      if (!raf) raf = window.requestAnimationFrame(paint);
    };
    const onLeave = () => {
      lastEvent = null;
      clear(current);
      current = null;
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);
    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      clear(current);
    };
  }, []);

  // Saludo en la consola, título de la pestaña y código Konami.
  useEffect(() => {
    const ui = t(lang).effects;
    if (!greeted) {
      greeted = true;
      console.log('%c MIGUEL PINEDO ', 'background:#c9a86a;color:#0a0e16;font:600 13px monospace;padding:6px 12px;border-radius:4px;letter-spacing:4px');
      console.log(`%c${ui.consoleHello}`, 'color:#e2c893;font:12px monospace;line-height:1.6');
      console.log(`%cflag 02 → ${window.atob('RkxBR3t0aGVfY29uc29sZV90YWxrc30=')}`, 'color:#85bda1;font:12px monospace');
    }

    let savedTitle = null;
    const onVisibility = () => {
      if (document.hidden) {
        savedTitle = document.title;
        document.title = ui.away;
      } else if (savedTitle !== null) {
        document.title = savedTitle;
        savedTitle = null;
      }
    };

    const buffer = [];
    let rain = null;
    const onKey = (event) => {
      if (event.target?.closest?.('input, textarea, select, [contenteditable="true"]')) return;
      buffer.push(event.key.toLowerCase());
      if (buffer.length > KONAMI.length) buffer.shift();
      if (buffer.length !== KONAMI.length || buffer.some((key, index) => key !== KONAMI[index])) return;
      buffer.length = 0;
      toast(ui.konami);
      if (reducedMotion() || rain) return;
      rain = matrixRain({ duration: 6500 });
      rain.promise.then(() => { rain = null; });
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('keydown', onKey);
      rain?.stop();
      if (savedTitle !== null) document.title = savedTitle;
    };
  }, [lang]);

  return null;
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { defaultLocale, localePath, splitLocale } from '@/i18n/config';
import { t } from '@/i18n/ui';
import styles from './PageTransition.module.css';

// Nombre de la página de destino, en el idioma de la ruta.
const describe = (pathname) => {
  const { lang, path } = splitLocale(pathname);
  const labels = t(lang).transition;
  if (labels[path]) return labels[path];
  if (path.includes('/informe')) return labels.caseStudy;
  if (path.startsWith('/proyectos/')) return labels.project;
  return labels['/'];
};

// Normaliza /es/… a la ruta pública sin prefijo para evitar falsas transiciones al mismo destino.
const canonicalPathname = (pathname) => {
  const { lang, path } = splitLocale(pathname || '/');
  return lang === defaultLocale ? localePath(defaultLocale, path) : localePath(lang, path);
};

// Lo que tarda la cortina en cubrir la pantalla antes de cambiar de página.
const LEAVE_MS = 220;
const SAFETY_RESET_MS = 1600;

export const TRANSITION_EVENT = 'portfolio:navigate';

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [destination, setDestination] = useState(null);
  const [panel, setPanel] = useState(null);
  const [currentPath, setCurrentPath] = useState(pathname);
  const pushTimerRef = useRef(0);
  const safetyTimerRef = useRef(0);

  if (currentPath !== pathname) {
    setCurrentPath(pathname);
    setDestination(null);
  }

  useEffect(() => {
    window.clearTimeout(safetyTimerRef.current);
    document.body.classList.remove('page-is-leaving');
  }, [pathname]);

  useEffect(() => () => {
    window.clearTimeout(pushTimerRef.current);
    window.clearTimeout(safetyTimerRef.current);
    document.body.classList.remove('page-is-leaving');
  }, []);

  const go = useCallback((url) => {
    if (!url) return;
    let target;
    try {
      target = new URL(url, window.location.href);
    } catch {
      return;
    }
    if (target.origin !== window.location.origin) {
      window.location.assign(target.href);
      return;
    }
    const targetCanonical = canonicalPathname(target.pathname);
    const currentCanonical = canonicalPathname(window.location.pathname);
    if (targetCanonical === currentCanonical && target.search === window.location.search && target.hash === window.location.hash) {
      return;
    }
    if (targetCanonical === currentCanonical) {
      router.push(`${targetCanonical}${target.search}${target.hash}`);
      return;
    }

    window.clearTimeout(pushTimerRef.current);
    window.clearTimeout(safetyTimerRef.current);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      router.push(`${targetCanonical}${target.search}${target.hash}`);
      return;
    }

    setDestination(targetCanonical);
    setPanel((current) => ({ path: targetCanonical, id: (current?.id || 0) + 1 }));
    document.body.classList.add('page-is-leaving');

    pushTimerRef.current = window.setTimeout(() => {
      router.push(`${targetCanonical}${target.search}${target.hash}`);
    }, LEAVE_MS);

    // Respaldo de seguridad: la cortina nunca puede quedarse bloqueada si una ruta redirige al mismo sitio.
    safetyTimerRef.current = window.setTimeout(() => {
      setDestination(null);
      document.body.classList.remove('page-is-leaving');
    }, SAFETY_RESET_MS);
  }, [router]);

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest('a');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === '_blank' || link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      let target;
      try {
        target = new URL(link.href, window.location.href);
      } catch {
        return;
      }
      if (target.origin !== window.location.origin) return;
      if (/\.(pdf|xml|svg|png|jpe?g|webp|zip|csv|txt)$/i.test(target.pathname)) return;
      if (canonicalPathname(target.pathname) === canonicalPathname(window.location.pathname)) return;
      event.preventDefault();
      go(link.href);
    };
    // La terminal del hero navega con este evento para usar la misma transición.
    const onNavigate = (event) => go(event.detail);
    document.addEventListener('click', onClick, true);
    window.addEventListener(TRANSITION_EVENT, onNavigate);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener(TRANSITION_EVENT, onNavigate);
    };
  }, [go]);

  return <div className={styles.root}>
    <div className={`${styles.curtain} ${destination ? styles.active : ''}`} aria-hidden="true" data-no-print>
      {panel && <div className={styles.panel} key={panel.id}>
        <p className={styles.label}>{describe(panel.path)}</p>
        <span className={styles.line}/>
      </div>}
    </div>
    {children}
  </div>;
}

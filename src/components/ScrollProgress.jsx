'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { t } from '@/i18n/ui';
import { useLang } from '@/i18n/useLang';
import styles from './ScrollProgress.module.css';

export default function ScrollProgress() {
  const pathname = usePathname();
  const ui = t(useLang()).scroll;
  const [scrollState, setScrollState] = useState({ progress: 0, canComplete: false });

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 0);
      setScrollState({
        progress: max > 2 ? Math.min(100, (window.scrollY / max) * 100) : 0,
        canComplete: max > 280,
      });
    };
    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(read);
    };
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    resizeObserver?.observe(document.documentElement);
    if (document.body) resizeObserver?.observe(document.body);
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(raf);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);

  const { progress, canComplete } = scrollState;
  const isComplete = canComplete && progress >= 99.8;

  const backToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return <>
    <div className={styles.track} aria-hidden="true" data-no-print><span style={{ transform: `scaleX(${progress / 100})` }}/></div>
    {/* Al llegar al final, la barra superior se continúa por la derecha, abajo y la izquierda hasta cerrar el marco. */}
    <div className={`${styles.frame} ${isComplete ? styles.frameVisible : ''}`} data-no-print>
      <span className={`${styles.edge} ${styles.edgeRight}`} aria-hidden="true"/>
      <span className={`${styles.edge} ${styles.edgeBottom}`} aria-hidden="true"/>
      <span className={`${styles.edge} ${styles.edgeLeft}`} aria-hidden="true"/>
      <span className={`${styles.corner} ${styles.cornerTopLeft}`} aria-hidden="true"/>
      <span className={`${styles.corner} ${styles.cornerTopRight}`} aria-hidden="true"/>
      <span className={`${styles.corner} ${styles.cornerBottomRight}`} aria-hidden="true"/>
      <span className={`${styles.corner} ${styles.cornerBottomLeft}`} aria-hidden="true"/>
      <button type="button" className={styles.endLabel} onClick={backToTop} tabIndex={isComplete ? 0 : -1}>
        <i aria-hidden="true"/>
        <span className={styles.eof} aria-hidden="true">EOF</span>
        <span className={styles.sep} aria-hidden="true"/>
        <span>{ui.backToTop}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
    </div>
  </>;
}

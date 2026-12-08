'use client';

import Image from 'next/image';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { t } from '@/i18n/ui';
import ArrowIcon from './ArrowIcon';
import styles from './EvidenceLightbox.module.css';

const LightboxContext = createContext(null);

const isSvg = (url) => /\.svg(\?|$)/i.test(url || '');
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function ZoomIcon() {
  return <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 3 21 3 21 9"/>
    <polyline points="9 21 3 21 3 15"/>
    <line x1="21" y1="3" x2="14" y2="10"/>
    <line x1="3" y1="21" x2="10" y2="14"/>
  </svg>;
}

export function EvidenceLightboxProvider({ images = [], lang = 'es', heading = '', children }) {
  const ui = t(lang).report;
  const [activeIndex, setActiveIndex] = useState(-1);
  const [zoomed, setZoomed] = useState(false);
  const frameRef = useRef(null);
  const closeBtnRef = useRef(null);
  const returnFocusRef = useRef(null);
  const isOpen = activeIndex >= 0 && activeIndex < images.length;
  const current = isOpen ? images[activeIndex] : null;

  const openBySrc = useCallback((src) => {
    const idx = images.findIndex((item) => item.src === src);
    if (idx >= 0) {
      returnFocusRef.current = document.activeElement;
      setZoomed(false);
      setActiveIndex(idx);
    }
  }, [images]);

  const close = useCallback(() => {
    setActiveIndex(-1);
    setZoomed(false);
    window.requestAnimationFrame(() => returnFocusRef.current?.focus?.({ preventScroll: true }));
  }, []);

  const prev = useCallback(() => {
    setZoomed(false);
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setZoomed(false);
    setActiveIndex((index) => (index + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => closeBtnRef.current?.focus({ preventScroll: true }));

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        close();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault();
        prev();
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault();
        next();
      } else if (event.key === 'Tab' && frameRef.current) {
        const nodes = [...frameRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey, true);
    };
  }, [close, images.length, isOpen, next, prev]);

  const modal = isOpen && current && typeof document !== 'undefined' ? createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label={current.alt || current.caption || heading || ui.evidence} data-no-print>
      <button type="button" className={styles.backdrop} onClick={close} aria-label={ui.lightboxClose} tabIndex={-1}/>
      <div className={styles.frame} ref={frameRef}>
        <div className={styles.topBar}>
          <span className={styles.counter}>
            {images.length > 1 ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}` : (heading || ui.evidence)}
          </span>
          <div className={styles.controls}>
            <button type="button" className={styles.controlBtn} onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed} aria-label={ui.lightboxZoom}>
              {zoomed ? '100%' : '160%'}
            </button>
            <a className={styles.controlBtn} href={current.src} target="_blank" rel="noopener noreferrer">
              <span>{ui.lightboxOpen}</span>
              <ArrowIcon direction="upRight" size={12}/>
            </a>
            <button ref={closeBtnRef} type="button" className={styles.closeBtn} onClick={close} aria-label={ui.lightboxClose}>
              ×
            </button>
          </div>
        </div>

        <div className={styles.stageWrap}>
          {images.length > 1 && <button type="button" className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prev} aria-label={ui.lightboxPrev}>
            <ArrowIcon direction="left" size={18}/>
          </button>}
          <div className={`${styles.stage} ${zoomed ? styles.stageZoomed : ''}`}>
            <button type="button" className={styles.imageTrigger} onClick={() => setZoomed((z) => !z)} aria-label={ui.lightboxZoom}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={current.src} alt={current.alt || current.caption || ui.evidence} className={zoomed ? styles.imgZoomed : styles.imgFit}/>
            </button>
          </div>
          {images.length > 1 && <button type="button" className={`${styles.navBtn} ${styles.nextBtn}`} onClick={next} aria-label={ui.lightboxNext}>
            <ArrowIcon direction="right" size={18}/>
          </button>}
        </div>

        {current.caption && <p className={styles.caption}>{current.caption}</p>}
      </div>
    </div>,
    document.body,
  ) : null;

  return <LightboxContext.Provider value={{ openBySrc }}>
    {children}
    {modal}
  </LightboxContext.Provider>;
}

export function LightboxImage({ src, alt, caption, className = '', width = 1400, height = 900, sizes = '(max-width: 900px) 100vw, 860px', priority = false, zoomLabel = 'Ampliar imagen' }) {
  const ctx = useContext(LightboxContext);
  if (!src) return null;

  if (!ctx) {
    return <a href={src} target="_blank" rel="noopener noreferrer" className={className}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} unoptimized={isSvg(src)}/>
    </a>;
  }

  return <button type="button" className={`${styles.thumbBtn} ${className}`} onClick={() => ctx.openBySrc(src)} aria-label={`${zoomLabel}: ${alt || caption || ''}`}>
    <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} unoptimized={isSvg(src)}/>
    <span className={styles.zoomBadge} aria-hidden="true" data-no-print><ZoomIcon/><span>{zoomLabel}</span></span>
  </button>;
}

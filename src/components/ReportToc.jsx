'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ReportToc.module.css';

export default function ReportToc({ headings = [], title = 'Índice', ariaLabel = 'Índice', variant = 'both' }) {
  const [activeId, setActiveId] = useState(headings[0]?.id || '');
  const detailsRef = useRef(null);
  const trackScroll = variant !== 'mobile';

  useEffect(() => {
    if (!trackScroll || !headings.length || !('IntersectionObserver' in window)) return undefined;
    const elements = headings.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActiveId(visible[0].target.id);
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [headings, trackScroll]);

  if (headings.length < 2) return null;

  const renderList = (closeDrawer = false) => <ol className={styles.list}>
    {headings.map((item, index) => <li key={item.id}>
      <a
        href={`#${item.id}`}
        className={`${styles.link} ${activeId === item.id ? styles.active : ''}`}
        aria-current={activeId === item.id ? 'location' : undefined}
        onClick={() => {
          setActiveId(item.id);
          if (closeDrawer && detailsRef.current) detailsRef.current.open = false;
        }}
      >
        <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
        <span>{item.text}</span>
      </a>
    </li>)}
  </ol>;

  const showMobile = variant === 'mobile' || variant === 'both';
  const showDesktop = variant === 'desktop' || variant === 'both';

  return <>
    {showMobile && <details ref={detailsRef} className={styles.mobileToc} data-no-print>
      <summary className={styles.summary}>
        <span>{title}</span>
        <span className={styles.badge}>{headings.length}</span>
      </summary>
      {renderList(true)}
    </details>}

    {showDesktop && <aside className={styles.sidebar} aria-label={ariaLabel} data-no-print>
      <div className={styles.sticky}>
        <p className={styles.title}>{title}</p>
        {renderList(false)}
      </div>
    </aside>}
  </>;
}

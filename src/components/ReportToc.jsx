'use client';

import { useEffect, useState } from 'react';
import styles from './ReportToc.module.css';

export default function ReportToc({ headings = [], title = 'Índice', ariaLabel = 'Índice' }) {
  const [activeId, setActiveId] = useState(headings[0]?.id || '');

  useEffect(() => {
    if (!headings.length || !('IntersectionObserver' in window)) return undefined;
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
  }, [headings]);

  if (headings.length < 2) return null;

  const list = <ol className={styles.list}>
    {headings.map((item, index) => <li key={item.id}>
      <a
        href={`#${item.id}`}
        className={`${styles.link} ${activeId === item.id ? styles.active : ''}`}
        aria-current={activeId === item.id ? 'location' : undefined}
        onClick={() => setActiveId(item.id)}
      >
        <span className={styles.index}>{String(index + 1).padStart(2, '0')}</span>
        <span>{item.text}</span>
      </a>
    </li>)}
  </ol>;

  return <>
    <details className={styles.mobileToc} data-no-print>
      <summary className={styles.summary}>
        <span>{title}</span>
        <span className={styles.badge}>{headings.length}</span>
      </summary>
      {list}
    </details>

    <aside className={styles.sidebar} aria-label={ariaLabel} data-no-print>
      <div className={styles.sticky}>
        <p className={styles.title}>{title}</p>
        {list}
      </div>
    </aside>
  </>;
}

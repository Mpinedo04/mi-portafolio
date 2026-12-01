'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { t } from '@/i18n/ui';
import { useLang } from '@/i18n/useLang';
import styles from './CapabilityCard.module.css';

export default function CapabilityCard({ item, index = 0 }) {
  const cardRef = useRef(null);
  const ui = t(useLang()).about;
  const iconKey = item.iconKey || '';
  useEffect(() => {
    const card = cardRef.current;
    const section = card?.closest('.capabilities-section');
    if (!card || !section) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      card.classList.add('is-visible');
      return undefined;
    }
    section.classList.add('capabilities-motion-ready');
    const observer = new IntersectionObserver(([entry]) => {
      card.classList.toggle('is-active', entry.isIntersecting);
      if (entry.isIntersecting) card.classList.add('is-visible');
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.16 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return <article
    ref={cardRef}
    className={`capability-card ${styles.card}`}
    data-node={item.node}
    data-sector={item.sector}
    style={{ '--card-index': index }}
  >
    <div className={styles.visual}>
      {iconKey && <Image src={`/assets/${iconKey}.svg`} alt={`${ui.illustration} ${item.title}`} width={190} height={150} unoptimized/>}
      <div className={styles.motion} aria-hidden="true">
        <span className={styles.scan}/>
        <span className={styles.bars}><i/><i/><i/><i/><i/></span>
      </div>
    </div>
    <div className={styles.content}><p className="project-num">[ {item.node} ]</p><h3>{item.title}</h3><p>{item.description}</p><div className="tag-list">{(item.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
  </article>;
}

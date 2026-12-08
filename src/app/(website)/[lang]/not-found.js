'use client';

import Link from 'next/link';
import { localePath } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { useLang } from '@/i18n/useLang';
import RouteTrace from '@/components/RouteTrace';
import ArrowIcon from '@/components/ArrowIcon';
import styles from './not-found.module.css';

const stripArrow = (label = '') => label.replace(/\s*[→↗←↓]\s*$/u, '');

// not-found no recibe params: el idioma se saca de la URL.
export default function NotFound() {
  const lang = useLang();
  const ui = t(lang).notFound;
  return <main id="main-content" className={styles.wrap}>
    <section className={styles.section}>
      <p className="section-label" data-no-reveal>{ui.label}</p>
      <h1 className={styles.code} data-no-reveal>4<span>0</span>4</h1>
      <p className={styles.description}>{ui.description}</p>
      <RouteTrace lang={lang}/>
      <Link className="btn-primary" href={localePath(lang, '/')}><span>{stripArrow(ui.back)}</span><ArrowIcon direction="right" size={14}/></Link>
    </section>
  </main>;
}

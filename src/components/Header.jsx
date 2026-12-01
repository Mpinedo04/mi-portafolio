'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { languageNames, localePath, locales, splitLocale } from '@/i18n/config';
import { t } from '@/i18n/ui';
import styles from './Header.module.css';

export default function Header({ settings, lang = 'es' }) {
  const { path } = splitLocale(usePathname() || '/');
  const ui = t(lang);
  const brand = settings?.brandName || 'Miguel Pinedo';
  const links = settings?.navigation || [];
  const [shortcut, setShortcut] = useState('Ctrl K');

  useEffect(() => {
    const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    if (isMac) {
      const id = window.requestAnimationFrame(() => setShortcut('⌘K'));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, []);

  return <header className={styles.wrap} data-no-print>
    <a className="skip-link" href="#main-content">{ui.header.skip}</a>
    <nav className={styles.nav} aria-label="Principal">
      <div className={styles.left}>
        <Link className={`nav-logo ${styles.logo}`} href={localePath(lang, '/')} aria-label={`${ui.header.home} - ${brand}`}>
          <span className={styles.logoName}>{brand}</span>
        </Link>
        <span className={styles.divider} aria-hidden="true" />
        <div className={styles.actions}>
          <a className={`nav-cv ${styles.cv}`} href={settings?.cvUrl || '/assets/CV_Miguel_Pinedo_moderno.pdf'} target="_blank" rel="noopener noreferrer" aria-label={ui.header.cv}>
            <svg className={styles.cvIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <g className={styles.cvArrow}><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></g>
            </svg>
            <span className={styles.cvText}>CV</span>
            <span className={styles.cvBadge}>PDF</span>
          </a>
          {/* Selector de idioma: lleva a la misma página en el otro idioma */}
          <div className={styles.lang} role="group" aria-label={ui.header.language}>
            {locales.map((code) => <Link
              key={code}
              href={localePath(code, path)}
              hrefLang={code}
              lang={code}
              className={code === lang ? styles.langActive : ''}
              aria-current={code === lang ? 'true' : undefined}
              title={languageNames[code]}
              data-no-transition
            >{code.toUpperCase()}</Link>)}
          </div>
          {/* Abre la paleta de búsqueda (también con Ctrl+K / ⌘K o /) */}
          <button type="button" className={styles.search} onClick={() => window.dispatchEvent(new CustomEvent('portfolio:palette'))} aria-label={ui.header.search} title={`${ui.header.search} · ${shortcut}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>
            <kbd className={styles.searchKey}>{shortcut}</kbd>
          </button>
        </div>
      </div>
      <ul className={styles.menu}>{links.map((item) => {
        const href = item.href || '/';
        const current = path === href || (href !== '/' && path.startsWith(`${href}/`));
        return <li key={href}><Link className={current ? styles.navActive : ''} href={localePath(lang, href)} aria-current={current ? 'page' : undefined}>{item.label}</Link></li>;
      })}</ul>
    </nav>
  </header>;
}

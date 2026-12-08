import { t } from '@/i18n/ui';
import PaletteShortcutButton from './PaletteShortcutButton';
import styles from './Footer.module.css';

export default function Footer({ settings, lang = 'es' }) {
  const ui = t(lang);
  return <footer className={styles.footer} data-no-print>
    <p>© {new Date().getFullYear()} {settings?.brandName || 'Miguel Pinedo'}</p>
    <p className={styles.hint}>
      {ui.footer.paletteHint} <PaletteShortcutButton className={styles.kbdBtn} ariaLabel={ui.header.search}/>
    </p>
  </footer>;
}

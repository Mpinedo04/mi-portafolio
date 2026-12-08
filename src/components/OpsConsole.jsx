import styles from './OpsConsole.module.css';
import { t } from '@/i18n/ui';

export default function OpsConsole({ capabilities, lang = 'es', label }) {
  const ui = t(lang).about;
  const labels = {
    identity_control: 'WINDOWS_SERVER',
    linux_defense: 'LINUX_HARDENING',
    system_audit: 'SYSTEM_AUDIT',
    network_analysis: 'NETWORK_DEFENSE',
    database_security: 'SQL_SECURITY',
  };
  const stream = capabilities.map((item) => labels[item.sector || ''] || (item.title || '').replaceAll(' ', '_').toUpperCase()).join(' // ');
  return <div className={styles.console} aria-label={`${capabilities.length} ${label || ui.opsAria}`}>
    <div className={styles.status}><span className={styles.pulse} aria-hidden="true"/><span>{ui.opsLive}</span></div>
    <div className={styles.stream} aria-hidden="true"><div className={styles.track}><span>{`${stream} //`}</span><span>{`${stream} //`}</span></div></div>
    <span className={styles.count}>{String(capabilities.length).padStart(2, '0')} {ui.opsNodes}</span>
  </div>;
}

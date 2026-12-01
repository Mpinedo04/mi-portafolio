import styles from './CertItem.module.css';

export default function CertItem({ item }) {
  return <li className={styles.item}>
    <div className={styles.left}><span className={styles.dot} aria-hidden="true"/><div>
      <h2 className={styles.name}>{item.name}</h2>
      <div className={styles.issuer}>{item.issuer}</div>
      {item.highlights?.length > 0 && <ul className={styles.highlights}>{item.highlights.map((text) => <li key={text}>{text}</li>)}</ul>}
    </div></div>
    <div className={styles.year}>{item.year}</div>
  </li>;
}

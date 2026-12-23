import styles from './Badge.module.css';

/** Outlined gold pill above hero headings. */
export function HeroBadge({ icon, children }) {
  return (
    <span className={styles.hero}>
      {icon && <img src={icon} alt="" />}
      {children}
    </span>
  );
}

/** Small status pill. Tones: green, grey, greenSolid, greySolid, greenDark. */
export function StatusBadge({ tone = 'green', className = '', children }) {
  return <span className={`${styles.status} ${styles[tone]} ${className}`}>{children}</span>;
}

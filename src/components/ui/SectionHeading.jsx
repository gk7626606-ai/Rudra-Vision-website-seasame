import styles from './SectionHeading.module.css';

/** Eyebrow + H2 + optional lead paragraph, used at the top of most sections. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  leadWidth,
  align = 'center',
  size = 'lg',
  tone = 'dark',
  className = '',
}) {
  return (
    <div className={`${styles.heading} ${styles[align]} ${styles[tone]} ${className}`}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2 className={styles[size]}>{title}</h2>
      {lead && (
        <p className={styles.lead} style={{ maxWidth: leadWidth }}>
          {lead}
        </p>
      )}
    </div>
  );
}

import styles from './Section.module.css';

/** Full-width colour band with a centred container (max 1440px). */
export default function Section({ tone = 'cream', className = '', children, ...rest }) {
  return (
    <section className={`${styles.section} ${styles[tone]}`} {...rest}>
      <div className={`${styles.container} ${className}`}>{children}</div>
    </section>
  );
}

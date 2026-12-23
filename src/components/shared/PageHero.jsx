import { HeroBadge } from '@/components/ui/Badge';
import styles from './PageHero.module.css';

/** Photo banner at the top of every inner page. `title` may be an array of lines. */
export default function PageHero({ image, badge, title, text }) {
  const lines = Array.isArray(title) ? title : [title];

  return (
    <section className={styles.hero}>
      <img className={styles.image} src={image} alt="" fetchPriority="high" />
      <div className={styles.container}>
        <div className={styles.content}>
          <HeroBadge>{badge}</HeroBadge>
          <h1 className={styles.title}>
            {lines.map((line, index) => (
              <span key={line}>
                {line}
                {index < lines.length - 1 && ' '}
              </span>
            ))}
          </h1>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
    </section>
  );
}

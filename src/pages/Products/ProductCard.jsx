import { StatusBadge } from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { id, name, image, available, specs, uses } = product;

  return (
    <li id={id} className={styles.card}>
      <div className={styles.media}>
        <img src={image} alt={name} loading="lazy" />
      </div>
      <div className={styles.body}>
        <div className={styles.top}>
          <h3>{name}</h3>
          <StatusBadge tone={available ? 'green' : 'grey'}>
            {available ? 'Available' : 'Coming Soon'}
          </StatusBadge>
        </div>

        {available && (
          <>
            <dl className={styles.specs}>
              {Object.entries(specs).map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <ul className={styles.uses}>
              {uses.map((use) => (
                <li key={use}>{use}</li>
              ))}
            </ul>
            <Button
              to={`/contact?product=${id}`}
              className={styles.quote}
              aria-label={`Request a quote for ${name}`}
              block
            >
              Request Quote
            </Button>
          </>
        )}
      </div>
    </li>
  );
}

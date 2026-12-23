import { Link } from 'react-router-dom';

import arrowIcon from '@/assets/icons/arrow-right-navy-14.svg';
import pinIcon from '@/assets/icons/pin-gold-14.svg';
import { StatusBadge } from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { portfolio } from '@/data/products';
import styles from './PortfolioSection.module.css';

function PortfolioCard({ name, image, status, origin, purity, to }) {
  return (
    <li className={styles.card}>
      <div className={styles.media}>
        <img src={image} alt={name} loading="lazy" />
        {status && (
          <StatusBadge
            tone={status === 'Coming Soon' ? 'greySolid' : 'greenSolid'}
            className={styles.status}
          >
            {status}
          </StatusBadge>
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <div className={styles.meta}>
          <span className={styles.origin}>
            <img src={pinIcon} alt="" />
            {origin}
          </span>
          {purity && <span className={styles.purity}>Purity: {purity}</span>}
        </div>
        {to && (
          <Link to={to} className={styles.link} aria-label={`View specifications for ${name}`}>
            View Specifications
            <img src={arrowIcon} alt="" />
          </Link>
        )}
      </div>
    </li>
  );
}

export default function PortfolioSection() {
  return (
    <Section tone="grey" className={styles.wrap}>
      <div className={styles.header}>
        <SectionHeading
          align="left"
          eyebrow="Our Products"
          title="Product Portfolio"
          lead="Currently exporting premium sesame seeds with a growing portfolio of agricultural commodities."
          leadWidth={480}
        />
        <Button to="/products" variant="outline" arrow>
          View All Products
        </Button>
      </div>
      <ul className={styles.grid}>
        {portfolio.map((item) => (
          <PortfolioCard key={item.name} {...item} />
        ))}
      </ul>
    </Section>
  );
}

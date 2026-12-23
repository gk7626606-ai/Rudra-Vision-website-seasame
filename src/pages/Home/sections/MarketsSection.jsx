import { Link } from 'react-router-dom';

import globeIcon from '@/assets/icons/region-globe.svg';
import shippingRoutes from '@/assets/images/shipping-routes.jpg';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { reachStats } from '@/data/home';
import { regions } from '@/data/markets';
import styles from './MarketsSection.module.css';

export default function MarketsSection() {
  return (
    <Section className={styles.wrap}>
      <div className={styles.header}>
        <SectionHeading
          align="left"
          eyebrow="Global Reach"
          title="Markets We Serve"
          lead="Our sesame seeds reach food manufacturers, retail brands, and importers across 40+ countries on 6 continents."
        />
        <ul className={styles.stats}>
          {reachStats.map((stat) => (
            <li key={stat.label}>
              <img src={stat.icon} alt="" />
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.map}>
        <img className={styles.photo} src={shippingRoutes} alt="" loading="lazy" />
        <ul className={styles.regions}>
          {regions.map((region) => (
            <li key={region.name}>
              <Link to="/markets" className={styles.region}>
                <img src={globeIcon} alt="" />
                <span className={styles.regionName}>{region.name}</span>
                <span className={styles.regionCount}>{region.countries} countries</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

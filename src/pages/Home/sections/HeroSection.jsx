import badgeLeaf from '@/assets/icons/badge-leaf.svg';
import shieldCheck from '@/assets/icons/shield-check.svg';
import sesame from '@/assets/images/sesame-natural-white.jpg';
import { HeroBadge } from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { heroStats } from '@/data/home';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.grid}>
        <div className={styles.copy}>
          <HeroBadge icon={badgeLeaf}>India&apos;s Premium Exporter</HeroBadge>
          <h1 className={styles.title}>
            Premium Indian <span>Sesame Seeds</span> Exported Worldwide
          </h1>
          <p className={styles.lead}>
            Trusted Indian export partner delivering premium quality sesame seeds with global
            standards, transparent sourcing and reliable logistics.
          </p>
          <div className={styles.actions}>
            <Button to="/contact" arrow>
              Request Quote
            </Button>
            <Button to="/products" variant="outline">
              Explore Products
            </Button>
          </div>
          <dl className={styles.stats}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.visual}>
          <img className={styles.photo} src={sesame} alt="Golden sesame seeds" fetchPriority="high" />
          <div className={styles.card}>
            <span className={styles.cardIcon}>
              <img src={shieldCheck} alt="" />
            </span>
            <div>
              <p className={styles.cardTitle}>FSSAI · ISO 22000 · HACCP Certified</p>
              <p className={styles.cardText}>Globally compliant quality standards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

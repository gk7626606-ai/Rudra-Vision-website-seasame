import { Link } from 'react-router-dom';

import arrowIcon from '@/assets/icons/arrow-right-gold-13.svg';
import heroImage from '@/assets/images/markets-hero.jpg';
import CTASection from '@/components/shared/CTASection';
import PageHero from '@/components/shared/PageHero';
import Section from '@/components/ui/Section';
import { marketStats, markets } from '@/data/markets';
import usePageTitle from '@/hooks/usePageTitle';
import styles from './MarketsPage.module.css';

export default function MarketsPage() {
  usePageTitle('Markets');

  return (
    <>
      <PageHero
        image={heroImage}
        badge="Global Presence"
        title={['Markets We', 'Serve']}
        text="Active export relationships across 40+ countries on 6 continents."
      />

      <Section className={styles.wrap}>
        <ul className={styles.stats}>
          {marketStats.map((stat) => (
            <li key={stat.label}>
              <img src={stat.icon} alt="" />
              <span className={styles.value}>{stat.value}</span>
              <span className={styles.label}>{stat.label}</span>
            </li>
          ))}
        </ul>

        <div className={styles.frame}>
          <table className={styles.table}>
            <caption className={styles.caption}>Countries we export to</caption>
            <thead>
              <tr>
                <th scope="col">Country</th>
                <th scope="col">Region</th>
                <th scope="col">Products Exported</th>
                <td />
              </tr>
            </thead>
            <tbody>
              {markets.map((market) => (
                <tr key={market.country}>
                  <th scope="row">{market.country}</th>
                  <td data-label="Region">{market.region}</td>
                  <td data-label="Products">{market.products}</td>
                  <td className={styles.action}>
                    <Link
                      to={`/contact?country=${encodeURIComponent(market.country)}`}
                      aria-label={`Enquire about exports to ${market.country}`}
                    >
                      Enquire
                      <img src={arrowIcon} alt="" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CTASection />
    </>
  );
}

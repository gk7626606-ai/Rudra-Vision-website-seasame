import arrowUpRight from '@/assets/icons/arrow-up-right.svg';
import arrowNavy from '@/assets/icons/arrow-right-navy-16.svg';
import { StatusBadge } from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { insights } from '@/data/home';
import usePlaceholderAction from '@/hooks/usePlaceholderAction';
import styles from './InsightsSection.module.css';

export default function InsightsSection() {
  const openItem = usePlaceholderAction();

  return (
    <Section className={styles.wrap}>
      <div className={styles.header}>
        <SectionHeading align="left" eyebrow="Knowledge Hub" title="Latest Insights" />
        <button
          type="button"
          className={styles.all}
          onClick={() => openItem({ label: 'Our articles' })}
        >
          View All Articles
          <img src={arrowNavy} alt="" />
        </button>
      </div>
      <ul className={styles.grid}>
        {insights.map((article) => (
          <li key={article.title} className={styles.card}>
            <div className={styles.media}>
              <img src={article.image} alt="" loading="lazy" />
            </div>
            <div className={styles.body}>
              <div className={styles.meta}>
                <StatusBadge>{article.tag}</StatusBadge>
                <span>{article.date}</span>
              </div>
              <h3>
                <button
                  type="button"
                  className={styles.title}
                  onClick={() => openItem({ label: 'This article', href: article.href })}
                >
                  {article.title}
                </button>
              </h3>
              <div className={styles.foot}>
                <span>{article.readTime}</span>
                <img src={arrowUpRight} alt="" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import IconTile from '@/components/ui/IconTile';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { advantages } from '@/data/home';
import styles from './AdvantageSection.module.css';

export default function AdvantageSection() {
  return (
    <Section className={styles.wrap}>
      <SectionHeading
        eyebrow="Our Advantage"
        title="Why Rudra Vision Export"
        lead="We combine deep agricultural expertise with global logistics capability and rigorous quality systems."
        leadWidth={560}
      />
      <ul className={styles.grid}>
        {advantages.map((item, index) => (
          <li key={item.title} className={styles.card}>
            <div className={styles.top}>
              <IconTile icon={item.icon} />
              <span className={styles.number} aria-hidden="true">
                0{index + 1}
              </span>
            </div>
            <div>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.text}>{item.text}</p>
            </div>
            <span className={styles.tag}>{item.tag}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

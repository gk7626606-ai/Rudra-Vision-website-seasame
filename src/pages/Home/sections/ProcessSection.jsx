import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { processSteps } from '@/data/home';
import styles from './ProcessSection.module.css';

export default function ProcessSection() {
  return (
    <Section tone="navy" className={styles.wrap}>
      <SectionHeading
        tone="light"
        eyebrow="How We Work"
        title="Our Export Process"
        lead="From farm to your facility — a transparent, quality-controlled supply chain."
        leadWidth={520}
      />
      <ol className={styles.steps}>
        {processSteps.map((step, index) => (
          <li key={step.title} className={styles.step}>
            <span className={styles.icon}>
              <img src={step.icon} alt="" />
            </span>
            <div className={styles.text}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <span className={styles.number}>STEP 0{index + 1}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

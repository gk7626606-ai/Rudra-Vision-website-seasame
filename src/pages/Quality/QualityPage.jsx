import laboratory from '@/assets/images/laboratory.jpg';
import CTASection from '@/components/shared/CTASection';
import PageHero from '@/components/shared/PageHero';
import IconTile from '@/components/ui/IconTile';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { qualityFigures, qualitySteps } from '@/data/quality';
import usePageTitle from '@/hooks/usePageTitle';
import styles from './QualityPage.module.css';

export default function QualityPage() {
  usePageTitle('Quality');

  return (
    <>
      <PageHero
        image={laboratory}
        badge="Quality Assurance"
        title={['Our Quality', 'Standards']}
        text="A rigorous, multi-stage quality system ensures every shipment meets or exceeds international food safety standards."
      />

      <Section className={styles.intro}>
        <img
          className={styles.photo}
          src={laboratory}
          alt="Laboratory technician examining a sample under a microscope"
        />
        <div className={styles.copy}>
          <SectionHeading
            align="left"
            size="mdTight"
            className={styles.heading}
            eyebrow="Why Quality Matters"
            title="Zero Compromise on Quality"
          />
          <p>
            Our quality philosophy begins at the farm and ends only when the product is accepted at
            your facility. Every stage of our process is designed to eliminate risk, maximise
            consistency, and deliver confidence to our buyers.
          </p>
          <dl className={styles.figures}>
            {qualityFigures.map((figure) => (
              <div key={figure.label}>
                <dt>{figure.label}</dt>
                <dd>{figure.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="grey" className={styles.flow}>
        <SectionHeading size="md" eyebrow="Our Process" title="Quality Control Flow" />
        <ol className={styles.steps}>
          {qualitySteps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <div className={styles.stepTop}>
                <IconTile icon={step.icon} size={52} />
                <span>STEP 0{index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CTASection />
    </>
  );
}

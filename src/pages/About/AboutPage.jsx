import aboutHero from '@/assets/images/about-hero.jpg';
import CTASection from '@/components/shared/CTASection';
import PageHero from '@/components/shared/PageHero';
import Button from '@/components/ui/Button';
import IconTile from '@/components/ui/IconTile';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { facilities, statements, timeline, values } from '@/data/about';
import usePageTitle from '@/hooks/usePageTitle';
import styles from './AboutPage.module.css';

export default function AboutPage() {
  usePageTitle('About');

  return (
    <>
      <PageHero
        image={aboutHero}
        badge="Our Story"
        title={['About Rudra Vision', 'Export']}
        text="We are a Gujarat-based agricultural export company delivering India's finest sesame seeds to discerning buyers across the globe."
      />

      <Section className={styles.intro}>
        <div className={styles.introCopy}>
          <SectionHeading
            align="left"
            size="mdTight"
            className={styles.introHeading}
            eyebrow="Who We Are"
            title="Rooted in India. Reaching the World."
          />
          <p>
            Rudra Vision Export was established with a single mission: to bring India&apos;s finest
            agricultural produce to global buyers with uncompromising quality and complete
            transparency.
          </p>
          <p>
            Operating from the agricultural heartland of Gujarat, we work directly with farmers in
            Rajasthan, Gujarat, and Madhya Pradesh — India&apos;s premier sesame-growing belt — to
            source, process, and export sesame seeds that meet the most stringent international
            specifications.
          </p>
          <Button to="/contact" arrow>
            Partner With Us
          </Button>
        </div>
        <img className={styles.introImage} src={aboutHero} alt="Sesame farming in India" />
      </Section>

      <Section tone="grey" className={styles.stack}>
        <div className={styles.statements}>
          {statements.map((item) => (
            <article key={item.title} className={styles.statement}>
              <p className={styles.eyebrow}>{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.values}>
          <SectionHeading align="left" size="md" title="Our Values" />
          <ul className={styles.fourUp}>
            {values.map((value) => (
              <li key={value.title} className={styles.value}>
                <IconTile icon={value.icon} size={52} />
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className={styles.stack}>
        <SectionHeading align="left" size="md" eyebrow="Our Journey" title="Company Timeline" />
        <ol className={styles.fourUp}>
          {timeline.map((item) => (
            <li key={item.year} className={styles.milestone}>
              <h3>{item.year}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="grey" className={styles.stack}>
        <SectionHeading align="left" size="md" eyebrow="Infrastructure" title="Our Facilities" />
        <ul className={styles.facilities}>
          {facilities.map((facility) => (
            <li key={facility.title} className={styles.facility}>
              <div className={styles.facilityImage}>
                <img src={facility.image} alt={facility.title} loading="lazy" />
              </div>
              <div className={styles.facilityBody}>
                <div className={styles.facilityTop}>
                  <h3>{facility.title}</h3>
                  <span>{facility.figure}</span>
                </div>
                <p>{facility.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection />
    </>
  );
}

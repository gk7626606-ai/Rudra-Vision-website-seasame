import clockIcon from '@/assets/icons/trust-clock.svg';
import documentIcon from '@/assets/icons/trust-document.svg';
import globeIcon from '@/assets/icons/trust-globe.svg';
import shieldIcon from '@/assets/icons/trust-shield.svg';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import styles from './CTASection.module.css';

const promises = [
  { icon: clockIcon, text: 'Response within 24 hours' },
  { icon: shieldIcon, text: 'Free sample available' },
  { icon: documentIcon, text: 'Complete documentation' },
  { icon: globeIcon, text: 'Worldwide shipping' },
];

export default function CTASection() {
  return (
    <Section tone="navy" className={styles.cta}>
      <SectionHeading
        className={styles.heading}
        tone="light"
        eyebrow="Start Your Export Journey"
        title={
          <>
            Ready to Source Premium <br className={styles.break} />
            Indian Sesame Seeds?
          </>
        }
        lead="Get a customised export quote within 24 hours. Our team handles everything from sample dispatch to final delivery."
        leadWidth={540}
      />
      <div className={styles.actions}>
        <Button to="/contact" arrow>
          Request Export Quote
        </Button>
        <Button to="/products" variant="outlineLight">
          View Products
        </Button>
      </div>
      <ul className={styles.promises}>
        {promises.map((item) => (
          <li key={item.text}>
            <img src={item.icon} alt="" />
            {item.text}
          </li>
        ))}
      </ul>
    </Section>
  );
}

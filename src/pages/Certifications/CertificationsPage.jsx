import certificateIcon from '@/assets/icons/certificate-navy.svg';
import issuerIcon from '@/assets/icons/certificate-issuer.svg';
import heroImage from '@/assets/images/processing-unit.jpg';
import CTASection from '@/components/shared/CTASection';
import PageHero from '@/components/shared/PageHero';
import { StatusBadge } from '@/components/ui/Badge';
import IconTile from '@/components/ui/IconTile';
import Section from '@/components/ui/Section';
import { certifications } from '@/data/certifications';
import usePageTitle from '@/hooks/usePageTitle';
import styles from './CertificationsPage.module.css';

export default function CertificationsPage() {
  usePageTitle('Certifications');

  return (
    <>
      <PageHero
        image={heroImage}
        badge="Compliance"
        title={['Certifications &', 'Registrations']}
        text="All 13 active certifications demonstrate our commitment to the highest standards of food safety, export compliance and quality management."
      />

      <Section>
        <ul className={styles.grid}>
          {certifications.map((item) => (
            <li key={item.name} className={styles.card}>
              <IconTile icon={certificateIcon} />
              <div>
                <div className={styles.top}>
                  <h2>{item.name}</h2>
                  <StatusBadge>Active</StatusBadge>
                </div>
                <p className={styles.text}>{item.text}</p>
              </div>
              <p className={styles.issuer}>
                <img src={issuerIcon} alt="" />
                {item.issuer}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <CTASection />
    </>
  );
}

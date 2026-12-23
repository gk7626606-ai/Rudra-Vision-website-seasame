import heroImage from '@/assets/images/contact-hero.jpg';
import PageHero from '@/components/shared/PageHero';
import Section from '@/components/ui/Section';
import usePageTitle from '@/hooks/usePageTitle';
import ContactSidebar from './ContactSidebar';
import styles from './ContactPage.module.css';
import EnquiryForm from './EnquiryForm';

export default function ContactPage() {
  usePageTitle('Contact');

  return (
    <>
      <PageHero
        image={heroImage}
        badge="Get in Touch"
        title={['Request an', 'Export Quote']}
        text="Fill in your requirements and our export team will respond within 24 hours."
      />
      <Section className={styles.grid}>
        <EnquiryForm />
        <ContactSidebar />
      </Section>
    </>
  );
}

import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';
import usePageTitle from '@/hooks/usePageTitle';
import styles from './NotFoundPage.module.css';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <section className={styles.wrap}>
      <SectionHeading
        eyebrow="Error 404"
        title="Page not found"
        lead="This page does not exist or has moved."
      />
      <Button to="/" arrow>
        Back to Home
      </Button>
    </section>
  );
}

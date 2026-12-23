import { useState } from 'react';

import { useToast } from '@/components/ui/Toast';
import { subscribeToNewsletter } from '@/services/enquiry';
import styles from './NewsletterForm.module.css';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const notify = useToast();

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const stored = await subscribeToNewsletter(email);
      if (stored) setEmail('');
      notify(stored ? 'Thank you for subscribing.' : 'Newsletter sign-up will be available soon.');
    } catch {
      notify('We could not sign you up just now. Please try again.');
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="newsletter-email">
        Newsletter
      </label>
      <div className={styles.row}>
        <input
          id="newsletter-email"
          className={styles.input}
          type="email"
          placeholder="Your email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <button type="submit" className={styles.submit}>
          Join
        </button>
      </div>
    </form>
  );
}

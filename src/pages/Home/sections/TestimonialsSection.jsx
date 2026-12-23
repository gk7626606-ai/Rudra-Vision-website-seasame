import { useState } from 'react';

import quoteMark from '@/assets/icons/quote-mark.svg';
import star from '@/assets/icons/star-gold.svg';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/home';
import styles from './TestimonialsSection.module.css';

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = testimonials[activeIndex];

  return (
    <Section tone="grey" className={styles.wrap}>
      <SectionHeading eyebrow="Client Voices" title="What Our Buyers Say" />
      <div className={styles.grid}>
        <div className={styles.people}>
          {testimonials.map((person, index) => (
            <button
              key={person.name}
              type="button"
              className={`${styles.person} ${index === activeIndex ? styles.active : ''}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              <span className={styles.name}>{person.name}</span>
              <span className={styles.company}>{person.company}</span>
              <span className={styles.country}>{person.country}</span>
            </button>
          ))}
        </div>

        <figure className={styles.card} aria-live="polite">
          <img src={quoteMark} alt="" />
          <blockquote className={styles.quote} key={active.name}>
            {active.quote ? `"${active.quote}"` : `${active.name}'s testimonial is coming soon.`}
          </blockquote>
          <figcaption className={styles.author}>
            <span className={styles.avatar} aria-hidden="true">
              {active.name[0]}
            </span>
            <span className={styles.authorText}>
              <span className={styles.authorName}>{active.name}</span>
              <span className={styles.authorRole}>
                {[active.role, active.company].filter(Boolean).join(', ')}
              </span>
            </span>
            {active.quote && (
              <span className={styles.stars} role="img" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <img key={n} src={star} alt="" />
                ))}
              </span>
            )}
          </figcaption>
        </figure>
      </div>
    </Section>
  );
}

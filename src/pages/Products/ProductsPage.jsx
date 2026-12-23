import { useSearchParams } from 'react-router-dom';

import heroImage from '@/assets/images/field-harvest.jpg';
import CTASection from '@/components/shared/CTASection';
import PageHero from '@/components/shared/PageHero';
import Section from '@/components/ui/Section';
import { categories, products } from '@/data/products';
import usePageTitle from '@/hooks/usePageTitle';
import ProductCard from './ProductCard';
import styles from './ProductsPage.module.css';

export default function ProductsPage() {
  usePageTitle('Products');

  // The filter lives in the URL so a filtered view can be linked to.
  const [params, setParams] = useSearchParams();
  const requested = params.get('category');
  const category = categories.some((item) => item.id === requested) ? requested : 'all';
  const visible = products.filter((item) => category === 'all' || item.category === category);

  const selectCategory = (id) =>
    setParams(id === 'all' ? {} : { category: id }, { replace: true, preventScrollReset: true });

  return (
    <>
      <PageHero
        image={heroImage}
        badge="Product Portfolio"
        title="Our Products"
        text="Premium agricultural export commodities sourced from India's finest growing regions."
      />

      <Section className={styles.wrap}>
        <h2 className={styles.srOnly}>Product list</h2>
        <div className={styles.filters} role="group" aria-label="Filter products by category">
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`${styles.filter} ${item.id === category ? styles.active : ''}`}
              aria-pressed={item.id === category}
              onClick={() => selectCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <ul className={styles.grid}>
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </ul>
      </Section>

      <CTASection />
    </>
  );
}

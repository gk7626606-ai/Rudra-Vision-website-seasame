import { Link } from 'react-router-dom';

import leaf from '@/assets/icons/logo-leaf.svg';
import styles from './Logo.module.css';

export default function Logo({ tone = 'dark' }) {
  return (
    <Link to="/" className={`${styles.logo} ${styles[tone]}`} aria-label="Rudra Vision Export, home">
      <span className={styles.tile}>
        <img src={leaf} alt="" />
      </span>
      <span className={styles.words}>
        <span className={styles.name}>RUDRA VISION</span>
        <span className={styles.sub}>EXPORT</span>
      </span>
    </Link>
  );
}

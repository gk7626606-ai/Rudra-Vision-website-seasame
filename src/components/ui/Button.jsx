import { Link } from 'react-router-dom';

import arrowCream from '@/assets/icons/arrow-right-cream.svg';
import arrowNavy from '@/assets/icons/arrow-right-navy-16.svg';
import styles from './Button.module.css';

const ARROWS = { primary: arrowCream, outline: arrowNavy };

/** Pill button. Renders a router link when `to` is given, otherwise a button. */
export default function Button({
  to,
  variant = 'primary',
  size = 'md',
  arrow = false,
  block = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [styles.button, styles[variant], styles[size], block && styles.block, className]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      {children}
      {arrow && <img className={styles.arrow} src={ARROWS[variant]} alt="" />}
    </>
  );

  return to ? (
    <Link to={to} className={classes} {...rest}>
      {content}
    </Link>
  ) : (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}

import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import Button from '@/components/ui/Button';
import { mainNav } from '@/data/navigation';
import styles from './Header.module.css';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const desktop = window.matchMedia('(min-width: 1101px)');
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => desktop.matches && setOpen(false);

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />

        <nav
          id="main-nav"
          className={`${styles.nav} ${open ? styles.open : ''}`}
          aria-label="Main"
        >
          <ul className={styles.links}>
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button to="/contact" className={styles.menuCta} onClick={() => setOpen(false)} block>
            Request a Quote
          </Button>
        </nav>

        <div className={styles.actions}>
          <Button to="/contact" size="sm" className={styles.cta}>
            Request a Quote
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((value) => !value)}
          >
            <span className={styles.bars} />
          </button>
        </div>
      </div>
    </header>
  );
}

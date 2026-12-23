import { Outlet } from 'react-router-dom';

import Footer from './Footer';
import Header from './Header';
import styles from './Layout.module.css';
import ScrollManager from './ScrollManager';

export default function Layout() {
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

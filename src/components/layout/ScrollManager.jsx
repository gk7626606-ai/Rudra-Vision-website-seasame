import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Starts each page at the top, or at the element named in the URL hash. */
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

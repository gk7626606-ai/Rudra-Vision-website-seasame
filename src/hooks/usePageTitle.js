import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Rudra Vision Export` : 'Rudra Vision Export';
  }, [title]);
}

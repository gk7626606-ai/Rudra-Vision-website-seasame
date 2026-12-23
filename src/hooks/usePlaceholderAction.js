import { useCallback } from 'react';

import { useToast } from '@/components/ui/Toast';

/**
 * For items that are in the design but have no destination yet (PDF downloads,
 * social profiles, articles, legal pages). Opens `href` once it is filled in
 * in the data files; until then it tells the visitor the item is on its way.
 */
export default function usePlaceholderAction() {
  const notify = useToast();

  return useCallback(
    ({ label, href }) => {
      if (href) window.open(href, '_blank', 'noopener,noreferrer');
      else notify(`${label} will be available soon.`);
    },
    [notify],
  );
}

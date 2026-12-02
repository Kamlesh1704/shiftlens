import { useEffect } from 'react';

const SITE_NAME = 'ShiftLens demo shop';

/** Sets the document title while a page is mounted. */
export function usePageTitle(title: string): void {
  useEffect(() => {
    document.title = `${title} · ${SITE_NAME}`;
  }, [title]);
}

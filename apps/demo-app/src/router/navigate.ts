/** Client-side navigation: update the URL, then tell subscribers (useLocation) to re-read it. */
export function navigate(to: string): void {
  window.history.pushState(null, '', to);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo(0, 0);
}

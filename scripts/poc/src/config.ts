/** The five demo pages. Names are fixed constants: they become file names, so nothing external feeds them. */
export const PAGES = [
  { name: 'home', path: '/' },
  { name: 'pricing', path: '/pricing' },
  { name: 'checkout', path: '/checkout' },
  { name: 'profile', path: '/profile' },
  { name: 'dashboard', path: '/dashboard' },
] as const;

/** The three screen sizes from the PRD. */
export const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 375, height: 812 },
] as const;

export type PageSpec = (typeof PAGES)[number];
export type ViewportSpec = (typeof VIEWPORTS)[number];

export const DEFAULT_BASE_URL = 'http://localhost:4173';
export const DEFAULT_RUNS = 20;
/** Pages captured at the same time. The plan says about 3: not sequential, not unbounded. */
export const DEFAULT_CONCURRENCY = 3;
export const MAX_CONCURRENCY = 8;
export const MAX_RUNS = 200;
export const NAVIGATION_TIMEOUT_MS = 30_000;
/**
 * The page has rendered once its heading is on screen. The app loads each page lazily, so the browser's
 * `load` event fires while a skeleton is still showing. Waiting for real content is the minimum any
 * single-page-app capture needs; it is not one of the step 1.9 fixes.
 */
export const READY_SELECTOR = 'main h1';

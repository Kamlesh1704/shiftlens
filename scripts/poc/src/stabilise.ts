import type {
  BrowserContext,
  BrowserContextOptions,
  Page,
  PageScreenshotOptions,
} from 'playwright';
import { LOAD_ALL_IMAGES_SCRIPT, WAIT_FOR_FONTS_SCRIPT } from './in-page-scripts.ts';
import type { StabiliseFlags } from './stabilise-flags.ts';

/**
 * Zeroes every animation and transition, including pseudo-elements. `!important` beats the app's own
 * rules. A zero duration makes an infinite animation settle on one fixed frame, so the screenshot is
 * the same every run (waiting would never help: a spinner never stops).
 */
const NO_ANIMATIONS_CSS = `
*, *::before, *::after {
  animation-duration: 0s !important;
  animation-delay: 0s !important;
  transition-duration: 0s !important;
  transition-delay: 0s !important;
}
`;

/** A blinking text cursor is a pixel that is on in one run and off in the next. */
const HIDE_CARET_CSS = `
* { caret-color: transparent !important; }
`;

/** Scrollbar width differs between operating systems; hiding it removes that difference. */
const HIDE_SCROLLBARS_CSS = `
* { scrollbar-width: none !important; }
*::-webkit-scrollbar { display: none !important; }
`;

/**
 * The instant every page believes it is. Any fixed date works; it only has to be the same every run.
 * Midday UTC keeps the date the same in every time zone.
 */
const FIXED_TIME = new Date('2026-01-15T12:00:00Z');

/** Settings that otherwise follow the machine: time zone, language, colour scheme, pixel density. */
const FIXED_ENV_OPTIONS: BrowserContextOptions = {
  timezoneId: 'UTC',
  locale: 'en-US',
  colorScheme: 'light',
  deviceScaleFactor: 1,
};

/** The one stable hook the demo app gives its live clock (`data-live="clock"`). */
const MASKED_SELECTOR = '[data-live="clock"]';
/** Magenta: obvious in a report, and not a colour the demo app uses. */
const MASK_COLOR = '#ff00ff';

/**
 * Extra options for each browser context (the per-viewport browser profile), decided by the flags.
 * Runs before any page is opened, so this is the place for settings the browser must know up front.
 */
export function contextOptionsFor(flags: StabiliseFlags): BrowserContextOptions {
  return {
    // Apps that honour the user's "reduce motion" setting stop their own animations.
    ...(flags.noAnimations ? { reducedMotion: 'reduce' } : {}),
    ...(flags.fixedEnv ? FIXED_ENV_OPTIONS : {}),
  };
}

/**
 * Called once per context, right after it is created and before any page opens. For fixes that must
 * be in place before the page's own scripts run.
 */
export async function prepareContext(
  context: BrowserContext,
  flags: StabiliseFlags,
): Promise<void> {
  if (flags.freezeClock) {
    // Only the time value is frozen; timers keep running, so the app behaves normally. The live clock
    // re-renders every second but now always reads the same time, so the pixels never change.
    await context.clock.setFixedTime(FIXED_TIME);
  }
}

/** The CSS for every style-based fix that is on, as one string (one style tag per page). */
export function stabilisationCss(flags: StabiliseFlags): string {
  return [
    flags.noAnimations ? NO_ANIMATIONS_CSS : '',
    flags.hideCaret ? HIDE_CARET_CSS : '',
    flags.hideScrollbars ? HIDE_SCROLLBARS_CSS : '',
  ].join('');
}

/**
 * Called on every page after it has navigated and its content is ready, just before the screenshot.
 * This is the place for fixes that act on the loaded page (inject CSS, wait for fonts or images).
 */
export async function stabilisePage(page: Page, flags: StabiliseFlags): Promise<void> {
  const css = stabilisationCss(flags);
  if (css !== '') await page.addStyleTag({ content: css });
  if (flags.waitFonts) await page.evaluate(WAIT_FOR_FONTS_SCRIPT);
  if (flags.waitImages) {
    await page.waitForLoadState('networkidle');
    await page.evaluate(LOAD_ALL_IMAGES_SCRIPT);
  }
}

/** Extra options for the screenshot call itself: the mask is painted by Playwright at capture time. */
export function screenshotOptionsFor(page: Page, flags: StabiliseFlags): PageScreenshotOptions {
  return flags.mask ? { mask: [page.locator(MASKED_SELECTOR)], maskColor: MASK_COLOR } : {};
}

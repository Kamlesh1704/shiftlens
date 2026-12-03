import type { BrowserContext, BrowserContextOptions, Page } from 'playwright';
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

/**
 * The instant every page believes it is. Any fixed date works; it only has to be the same every run.
 * Midday UTC keeps the date the same in every time zone.
 */
const FIXED_TIME = new Date('2026-01-15T12:00:00Z');

/**
 * Extra options for each browser context (the per-viewport browser profile), decided by the flags.
 * Runs before any page is opened, so this is the place for settings the browser must know up front.
 */
export function contextOptionsFor(flags: StabiliseFlags): BrowserContextOptions {
  return {
    // Apps that honour the user's "reduce motion" setting stop their own animations.
    ...(flags.noAnimations ? { reducedMotion: 'reduce' } : {}),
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

/**
 * Called on every page after it has navigated and its content is ready, just before the screenshot.
 * This is the place for fixes that act on the loaded page (inject CSS, wait for fonts or images).
 */
export async function stabilisePage(page: Page, flags: StabiliseFlags): Promise<void> {
  if (flags.noAnimations) {
    // Catches apps that ignore the reduce-motion setting.
    await page.addStyleTag({ content: NO_ANIMATIONS_CSS });
  }
}

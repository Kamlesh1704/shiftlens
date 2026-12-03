import type { BrowserContextOptions, Page } from 'playwright';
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
 * Called on every page after it has navigated and its content is ready, just before the screenshot.
 * This is the place for fixes that act on the loaded page (inject CSS, wait for fonts or images).
 */
export async function stabilisePage(page: Page, flags: StabiliseFlags): Promise<void> {
  if (flags.noAnimations) {
    // Catches apps that ignore the reduce-motion setting.
    await page.addStyleTag({ content: NO_ANIMATIONS_CSS });
  }
}

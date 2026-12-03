import type { BrowserContextOptions, Page } from 'playwright';
import type { StabiliseFlags } from './stabilise-flags.ts';

/**
 * Extra options for each browser context (the per-viewport browser profile), decided by the flags.
 * Runs before any page is opened, so this is the place for settings the browser must know up front.
 */
export function contextOptionsFor(flags: StabiliseFlags): BrowserContextOptions {
  void flags;
  return {};
}

/**
 * Called on every page after it has navigated and its content is ready, just before the screenshot.
 * This is the place for fixes that act on the loaded page (inject CSS, wait for fonts or images).
 */
export async function stabilisePage(page: Page, flags: StabiliseFlags): Promise<void> {
  void page;
  void flags;
  await Promise.resolve();
}

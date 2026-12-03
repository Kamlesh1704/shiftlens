import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium, type BrowserContext } from 'playwright';
import {
  NAVIGATION_TIMEOUT_MS,
  PAGES,
  READY_SELECTOR,
  VIEWPORTS,
  type PageSpec,
  type ViewportSpec,
} from './config.ts';
import { runPool } from './run-pool.ts';
import {
  contextOptionsFor,
  prepareContext,
  screenshotOptionsFor,
  stabilisePage,
} from './stabilise.ts';
import type { StabiliseFlags } from './stabilise-flags.ts';

export interface CaptureOptions {
  /** Origin of the app to capture. Requests to any other origin are blocked. */
  readonly baseUrl: URL;
  /** Folder that receives `<viewport>/<page>.png`. */
  readonly outDir: string;
  readonly concurrency: number;
  /** Which stabilisation fixes to apply. */
  readonly flags: StabiliseFlags;
}

export interface CapturedFile {
  readonly viewport: string;
  readonly page: string;
  readonly file: string;
}

interface Job {
  readonly viewport: ViewportSpec;
  readonly page: PageSpec;
}

/**
 * One full capture: every page at every viewport. Stabilisation is off unless a flag turns it on, so
 * each fix's effect can be measured alone (step 1.9).
 * One browser, one context per viewport, the origin locked to the base URL.
 */
export async function captureRun(options: CaptureOptions): Promise<readonly CapturedFile[]> {
  const browser = await chromium.launch();
  try {
    const contexts = new Map<string, BrowserContext>();
    for (const viewport of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: viewport.width, height: viewport.height },
        ...contextOptionsFor(options.flags),
      });
      await prepareContext(context, options.flags);
      await lockToOrigin(context, options.baseUrl.origin);
      await mkdir(path.join(options.outDir, viewport.name), { recursive: true });
      contexts.set(viewport.name, context);
    }

    const jobs: Job[] = VIEWPORTS.flatMap((viewport) => PAGES.map((page) => ({ viewport, page })));
    const files: CapturedFile[] = [];
    await runPool(jobs, options.concurrency, async ({ viewport, page }) => {
      const context = contexts.get(viewport.name);
      if (!context) throw new Error(`No browser context for viewport ${viewport.name}.`);
      const file = path.join(options.outDir, viewport.name, `${page.name}.png`);
      await capturePage(context, new URL(page.path, options.baseUrl), file, options.flags);
      files.push({ viewport: viewport.name, page: page.name, file });
    });
    return files;
  } finally {
    await browser.close();
  }
}

async function capturePage(
  context: BrowserContext,
  url: URL,
  file: string,
  flags: StabiliseFlags,
): Promise<void> {
  const page = await context.newPage();
  try {
    await page.goto(url.href, { waitUntil: 'load', timeout: NAVIGATION_TIMEOUT_MS });
    await page
      .locator(READY_SELECTOR)
      .first()
      .waitFor({ state: 'visible', timeout: NAVIGATION_TIMEOUT_MS });
    await stabilisePage(page, flags);
    await page.screenshot({ path: file, fullPage: true, ...screenshotOptionsFor(page, flags) });
  } finally {
    await page.close();
  }
}

/** Refuses any request that leaves the base origin (SSRF guard). The captured app is untrusted. */
async function lockToOrigin(context: BrowserContext, origin: string): Promise<void> {
  await context.route('**/*', async (route) => {
    if (new URL(route.request().url()).origin === origin) {
      await route.continue();
    } else {
      await route.abort('blockedbyclient');
    }
  });
}

import { chromium } from 'playwright';

// Smoke check for step 1.6: the pinned library can launch the browser it will measure with.
const browser = await chromium.launch();
process.stdout.write(`chromium ${browser.version()} launched\n`);
await browser.close();

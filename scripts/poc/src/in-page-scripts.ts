/**
 * Code that runs INSIDE the captured page, written as strings because this package has no DOM types.
 * Each is an expression that evaluates to a promise; Playwright awaits it.
 */

/** Resolves once every web font the page uses has loaded, so text never changes shape mid-capture. */
export const WAIT_FOR_FONTS_SCRIPT = 'document.fonts.ready.then(() => undefined)';

/** The scroll loop never runs more than this many steps, however tall the page claims to be. */
export const MAX_SCROLL_STEPS = 200;

/**
 * Scrolls down one screen at a time and back to the top, which makes lazy images start loading,
 * then resolves once every image has decoded. A broken image is left as it is rather than failing
 * the capture: the screenshot should show it.
 */
export const LOAD_ALL_IMAGES_SCRIPT = `(async () => {
  const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  const stepHeight = window.innerHeight;
  for (let step = 0; step < ${String(MAX_SCROLL_STEPS)}; step += 1) {
    const top = step * stepHeight;
    if (top >= document.documentElement.scrollHeight) break;
    window.scrollTo(0, top);
    await nextFrame();
  }
  window.scrollTo(0, 0);
  await nextFrame();
  await Promise.all(Array.from(document.images, (image) => image.decode().catch(() => undefined)));
})()`;

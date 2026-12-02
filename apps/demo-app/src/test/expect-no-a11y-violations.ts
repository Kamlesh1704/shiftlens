import axe from 'axe-core';
import { expect } from 'vitest';

/** Fails with a readable list when axe finds an accessibility violation in the container. */
export async function expectNoA11yViolations(container: HTMLElement): Promise<void> {
  // jsdom does no layout or painting, so colour contrast cannot be measured here.
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  const summary = results.violations.map((v) => `${v.id}: ${v.help}`);
  expect(summary).toEqual([]);
}

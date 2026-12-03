import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  contextOptionsFor,
  prepareContext,
  screenshotOptionsFor,
  stabilisationCss,
} from './stabilise.ts';
import { NO_FLAGS } from './stabilise-flags.ts';

describe('contextOptionsFor', () => {
  it('adds nothing when no fix is on', () => {
    assert.deepEqual(contextOptionsFor(NO_FLAGS), {});
  });

  it('asks the browser for reduced motion when no-animations is on', () => {
    assert.deepEqual(contextOptionsFor({ ...NO_FLAGS, noAnimations: true }), {
      reducedMotion: 'reduce',
    });
  });
});

describe('prepareContext', () => {
  function fakeContext(calls: Date[]): never {
    return {
      clock: {
        setFixedTime: (time: Date) => {
          calls.push(time);
          return Promise.resolve();
        },
      },
    } as never;
  }

  it('does not touch the clock when freeze-clock is off', async () => {
    const calls: Date[] = [];
    await prepareContext(fakeContext(calls), NO_FLAGS);
    assert.equal(calls.length, 0);
  });

  it('sets one fixed time when freeze-clock is on', async () => {
    const calls: Date[] = [];
    await prepareContext(fakeContext(calls), { ...NO_FLAGS, freezeClock: true });
    assert.equal(calls.length, 1);
    assert.equal(calls[0]?.toISOString(), '2026-01-15T12:00:00.000Z');
  });
});

describe('stabilisationCss', () => {
  it('is empty when no style-based fix is on', () => {
    assert.equal(stabilisationCss(NO_FLAGS), '');
  });

  it('includes only the rules for the fixes that are on', () => {
    const css = stabilisationCss({ ...NO_FLAGS, hideCaret: true });
    assert.match(css, /caret-color: transparent/);
    assert.doesNotMatch(css, /animation-duration/);
    assert.doesNotMatch(css, /scrollbar/);
  });

  it('joins every style-based fix when all are on', () => {
    const css = stabilisationCss({
      ...NO_FLAGS,
      noAnimations: true,
      hideCaret: true,
      hideScrollbars: true,
    });
    assert.match(css, /animation-duration/);
    assert.match(css, /caret-color/);
    assert.match(css, /scrollbar-width/);
  });
});

describe('contextOptionsFor fixed-env', () => {
  it('pins time zone, language, colour scheme and pixel density', () => {
    assert.deepEqual(contextOptionsFor({ ...NO_FLAGS, fixedEnv: true }), {
      timezoneId: 'UTC',
      locale: 'en-US',
      colorScheme: 'light',
      deviceScaleFactor: 1,
    });
  });
});

describe('screenshotOptionsFor', () => {
  const fakePage = { locator: (selector: string) => ({ selector }) } as never;

  it('masks nothing when mask is off', () => {
    assert.deepEqual(screenshotOptionsFor(fakePage, NO_FLAGS), {});
  });

  it('masks the live clock with a solid colour when mask is on', () => {
    const options = screenshotOptionsFor(fakePage, { ...NO_FLAGS, mask: true });
    assert.equal(options.maskColor, '#ff00ff');
    assert.equal(options.mask?.length, 1);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PNG } from 'pngjs';
import { MAX_PNG_DIMENSION, decodePng, readPngSize } from './png-limits.ts';

function headerWithSize(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(33);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const view = new DataView(bytes.buffer);
  view.setUint32(8, 13);
  view.setUint32(12, 0x49484452);
  view.setUint32(16, width);
  view.setUint32(20, height);
  return bytes;
}

describe('readPngSize', () => {
  it('reads width and height from the header', () => {
    assert.deepEqual(readPngSize(headerWithSize(375, 2400)), { width: 375, height: 2400 });
  });

  it('rejects bytes that are not a PNG', () => {
    assert.throws(() => readPngSize(new Uint8Array(40)), /not a valid PNG/);
    assert.throws(() => readPngSize(new Uint8Array(3)), /not a valid PNG/);
  });

  it('rejects a damaged header', () => {
    const bytes = headerWithSize(10, 10);
    new DataView(bytes.buffer).setUint32(12, 0);
    assert.throws(() => readPngSize(bytes), /header is damaged/);
  });

  it('rejects dimensions that could exhaust memory, before decoding', () => {
    assert.throws(() => readPngSize(headerWithSize(MAX_PNG_DIMENSION + 1, 10)), /dimensions/);
    assert.throws(() => readPngSize(headerWithSize(10, 0)), /dimensions/);
  });
});

describe('decodePng', () => {
  it('decodes a real PNG', () => {
    const png = new PNG({ width: 3, height: 2 });
    const decoded = decodePng(PNG.sync.write(png));
    assert.equal(decoded.width, 3);
    assert.equal(decoded.height, 2);
  });

  it('refuses a huge claimed size without decoding it', () => {
    assert.throws(
      () => decodePng(headerWithSize(MAX_PNG_DIMENSION + 1, MAX_PNG_DIMENSION + 1)),
      /dimensions/,
    );
  });
});

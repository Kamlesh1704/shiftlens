import { PNG } from 'pngjs';

/** Decoding a hostile image can exhaust memory, so size is checked from the header before decoding. */
export const MAX_PNG_BYTES = 64 * 1024 * 1024;
export const MAX_PNG_DIMENSION = 32_000;

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const IHDR_TYPE = 0x49484452;
const IHDR_TYPE_OFFSET = 12;
const WIDTH_OFFSET = 16;
const HEIGHT_OFFSET = 20;
const MIN_HEADER_BYTES = 24;

export interface PngSize {
  readonly width: number;
  readonly height: number;
}

/** Reads width and height from the PNG header. Throws when it is not a PNG or is too big to decode. */
export function readPngSize(bytes: Uint8Array): PngSize {
  if (bytes.length > MAX_PNG_BYTES)
    throw new Error('The PNG file is larger than the allowed size.');
  const isPng =
    bytes.length >= MIN_HEADER_BYTES && PNG_SIGNATURE.every((byte, index) => bytes[index] === byte);
  if (!isPng) throw new Error('The file is not a valid PNG.');

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (view.getUint32(IHDR_TYPE_OFFSET) !== IHDR_TYPE) throw new Error('The PNG header is damaged.');
  const width = view.getUint32(WIDTH_OFFSET);
  const height = view.getUint32(HEIGHT_OFFSET);
  if (width < 1 || height < 1 || width > MAX_PNG_DIMENSION || height > MAX_PNG_DIMENSION) {
    throw new Error('The PNG dimensions are outside the allowed range.');
  }
  return { width, height };
}

/** Decodes a PNG once its header has passed the size checks. */
export function decodePng(bytes: Uint8Array): PNG {
  readPngSize(bytes);
  return PNG.sync.read(Buffer.from(bytes));
}

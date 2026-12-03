import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

// Smoke check for step 1.7: two 2x2 images that differ in one pixel give a count of exactly 1.
const WIDTH = 2;
const HEIGHT = 2;

function solid(red: number): PNG {
  const png = new PNG({ width: WIDTH, height: HEIGHT });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data.set([red, 0, 0, 255], i);
  }
  return png;
}

const a = solid(0);
const b = solid(0);
b.data.set([255, 0, 0, 255], 0);

const changed = pixelmatch(a.data, b.data, undefined, WIDTH, HEIGHT, { threshold: 0 });
process.stdout.write(`pixelmatch counted ${String(changed)} changed pixel(s)\n`);
if (changed !== 1) process.exitCode = 1;

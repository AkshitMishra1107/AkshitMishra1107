import { writeFile } from 'node:fs/promises';
import { createCanvas } from '@napi-rs/canvas';
import gifenc from 'gifenc';
import { advanceMotion, callDolphin, createMotion, paintSwimmer, paintWater } from '../site/dolphin-scene.mjs';

const { GIFEncoder, quantize, applyPalette } = gifenc;
const width = 720;
const height = 340;
const still = createCanvas(width, height);
const water = createCanvas(width, height);
const context = still.getContext('2d');
const motion = createMotion();

paintWater(water.getContext('2d'), width, height);
context.drawImage(water, 0, 0);
paintSwimmer(context, width, height, motion);
await writeFile('site/assets/dolphin-still.webp', still.toBuffer('image/webp', 88));

const gif = GIFEncoder();
const delay = 90;
for (let frame = 0; frame < 44; frame += 1) {
  if (frame === 12) callDolphin(motion, 0.73, 0.43);
  advanceMotion(motion, delay / 1000);
  context.drawImage(water, 0, 0);
  paintSwimmer(context, width, height, motion);
  const pixels = context.getImageData(0, 0, width, height).data;
  const palette = quantize(pixels, 96);
  gif.writeFrame(applyPalette(pixels, palette), width, height, { palette, delay, repeat: -1 });
}
gif.finish();
await writeFile('site/assets/dolphin-swim.gif', gif.bytesView());

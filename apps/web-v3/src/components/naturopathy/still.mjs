/**
 * Makes everything the hero loads, ready to be sent as it is: the still picture of the sculpture, which is there before the moving one and
 * instead of it where there is no WebGL, and the three photographs cut to what their plates show. Run it again when form.ts or photos.mjs changes:
 *   node src/components/naturopathy/still.mjs
 */
import { form, FRAME, PLATES } from "./form.ts";
import { PHOTOS } from "./photos.mjs";
import { media, read, render, sharp } from "./render.mjs";

const to = (name) => new URL(`hero/${name}`, media).pathname;
const picture = await render({ shape: form(1), frame: FRAME, scale: 560, photos: await read(PHOTOS) });
for (const width of [800, 1500]) {
  const p = sharp(picture).resize(width);
  await p.clone().avif({ quality: width > 1000 ? 56 : 46, effort: 6 }).toFile(to(`sculpture-${width}.avif`));
  await p.clone().webp({ quality: 76, alphaQuality: 80 }).toFile(to(`sculpture-${width}.webp`));
}
for (const [name, p] of Object.entries(PHOTOS)) {
  const file = new URL(p.file, media).pathname, m = await sharp(file).metadata(), [w, h] = PLATES[name].size, wide = p.view[2] * m.width, tall = (wide * h) / w;
  const cut = { left: Math.max(0, Math.round(p.view[0] * m.width - wide / 2)), top: Math.max(0, Math.round(p.view[1] * m.height - tall / 2)), width: Math.round(wide), height: Math.round(tall) };
  cut.width = Math.min(cut.width, m.width - cut.left); cut.height = Math.min(cut.height, m.height - cut.top);
  await sharp(file).extract(cut).resize({ width: { hospital: 1120, yoga: 720, practice: 520 }[name], withoutEnlargement: true }).webp({ quality: 80 }).toFile(to(`${name}.webp`));
}

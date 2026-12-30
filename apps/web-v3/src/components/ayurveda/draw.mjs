/**
 * Draws the page's plates and papers into media/schools/ayurveda/plates. Run it after a change in botany.ts or plants.ts:
 *   node src/components/ayurveda/draw.mjs        (from apps/web-v3, Node 23.6 or later)
 * The files are kept in the repository; the site's build does not need this script.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import * as plants from "./plants.ts";

const here = dirname(fileURLToPath(import.meta.url)), out = join(here, "../../media/schools/ayurveda/plates");
// sharp and svgo come with Astro.
const from = createRequire(createRequire(join(here, "../../../package.json")).resolve("astro")), sharp = from("sharp"), { optimize } = from("svgo");
await mkdir(out, { recursive: true });

const common = "path{fill:none;stroke-linecap:round;stroke-linejoin:round}";
const colour = `${common}.leaf{fill:#7f9c6b}.leaf.t1{fill:#94a97a}.leaf.t2{fill:#6d8d62}.dark{fill:#4f7352}.dark.t1{fill:#5f8059}.dark.t2{fill:#436649}.edge{stroke:#174b37;stroke-width:1}.vein{stroke:#dbe4c4;stroke-width:.8}.rib{stroke:#e6ecd2;stroke-width:1.5}.hatch{stroke:#24442f;stroke-width:.5;opacity:.75}.stalk{stroke:#4b6a45;stroke-width:2.4}.stem{fill:#8f9a64}.bark{fill:#5f6b42}.line{stroke:#2c3a22;stroke-width:.55}.root{fill:#d2ae7c}.rootdark{fill:#a97b4c}.wrinkle{stroke:#5b3a20;stroke-width:.55}.rootedge{stroke:#4c2f1a;stroke-width:.95}.hair{stroke:#9a7148;stroke-width:1}.petal{fill:#fbf8f0}.blush{stroke:#8a4a72;stroke-width:.9}.fruit{fill:#c3cd8b}.fruitdark{fill:#93a25d}.calyx{fill:#d9c38a}.calyxdark{fill:#b89455}.berry{fill:#a65338}.shine{stroke:#fff;stroke-width:1.4}`;
/** Lines only, one part hiding what is behind it: for the grounds, where the whole of it is very faint. */
const ink = (line, paper) => `${common}.leaf,.dark,.stem,.root,.petal,.fruit,.calyx,.berry{fill:${paper}}.edge,.rootedge{stroke:${line};stroke-width:1.5}.vein,.rib,.stalk,.hair,.blush{stroke:${line};stroke-width:1.1}.hatch,.line,.wrinkle{stroke:${line};stroke-width:.75}.bark,.rootdark{fill:${line};fill-opacity:.28}`;
const gold = `${common}.leaf{fill:#cfae66}.leaf.t1{fill:#dcc07f}.leaf.t2{fill:#c09b4f}.dark{fill:#a8853f}.dark.t1{fill:#b69349}.dark.t2{fill:#977433}.edge,.rootedge{stroke:#5c4312;stroke-width:1.1}.vein{stroke:#fbf0cf;stroke-width:.9}.rib{stroke:#fff6dc;stroke-width:1.7}.hatch,.line,.wrinkle{stroke:#6d5019;stroke-width:.55}.stalk{stroke:#a07c36;stroke-width:2.6}.stem,.root{fill:#cfae66}.bark,.rootdark{fill:#9c7834}.hair{stroke:#a8853f;stroke-width:1.2}.petal{fill:#fffaf0}.blush{stroke:#a65338;stroke-width:1}`;
const draw = (box, marks, css) => {
  const [x, y, w, h] = box.split(" ").map(Number), size = Math.max(w, h) < 700 ? 2 : 1;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w * size}" height="${h * size}"><style>${css}</style>${marks.filter((m) => m.d).map((m) => `<path class="${m.k}" d="${m.d}"/>`).join("")}</svg>`;
  void x; void y;
  return optimize(svg, { floatPrecision: 1, plugins: [{ name: "convertPathData", params: { floatPrecision: 1, straightCurves: false } }, { name: "mergePaths", params: { force: false, noSpaceAfterFlags: false } }] }).data;
};
const save = async (name, data) => { await writeFile(join(out, name), data); console.log(name.padEnd(28), `${Math.round(data.length / 1024)} KB`); };

/* Colour, for the leaves of the manuscript */
for (const name of ["ashwagandha", "turmeric", "vasaBranch", "sections", "neem"]) { const p = plants[name](); await save(`${name.toLowerCase()}.svg`, draw(p.box, p.marks, colour)); }
{ const p = plants.amla(44); await save("amla.svg", draw(p.box, p.marks, colour)); }
/* Line, for the grounds: as pictures, since they move with the page and a drawing would be drawn again in every frame */
for (const [name, seed, line, paper] of [["pippali", 53, "#174b37", "#f8f4e9"], ["amla", 41, "#174b37", "#f8f4e9"], ["shatavari", 71, "#174b37", "#dde8d9"], ["heartwood", 0, "#174b37", "#dde8d9"], ["neem", 66, "#f8f4e9", "#082f25"], ["aloe", 83, "#f8f4e9", "#082f25"]]) { const p = plants[name](seed || undefined), svg = draw(p.box, p.marks, ink(line, paper)), wide = { pippali: 640, amla: 832, shatavari: 544, heartwood: 736, neem: 608, aloe: 928 }[name]; await save(`${name}-line.avif`, await sharp(Buffer.from(svg), { density: 200 }).resize(wide).avif({ quality: 36, effort: 7 }).toBuffer()); }
/* The atlas: the whole plant, and each of its parts in gold to lie over it */
const a = plants.atlas(), box = `0 0 ${plants.plate.width} ${plants.plate.height}`;
await save("atlas.svg", draw(box, [...a.boughs.flatMap((b) => b.back), { k: "line", d: a.ground }, ...a.stem, ...a.top, ...a.boughs.flatMap((b) => b.front)], colour));
for (const [i, b] of a.boughs.entries()) await save(`atlas-${i}.svg`, draw(box, [...b.back, ...b.front], gold));
/* The same as pictures, twice the plate's size, for the section on /ayurveda: a drawing of a thousand lines is too slow to be redrawn in every frame of its entrance. */
await mkdir(join(out, "atlas"), { recursive: true });
for (const name of ["atlas", ...a.boughs.map((_, i) => `atlas-${i}`)]) await save(`atlas/${name}.webp`, await sharp(join(out, `${name}.svg`), { density: 144 }).resize(plants.plate.width * 2).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toBuffer());

/* The figures of the faculty, the years of BAMS and the leaves of the vine: twice the size they are shown at. The frame of each is as large as the place it stands in (Drawing.astro), with 40 units around it for what grows over the edge. */
await mkdir(join(out, "figures"), { recursive: true });
const twig = plants.leaflets(100), figures = [["seedling", 160, 222, plants.seedling()], ["bundles", 200, 200, plants.bundles(14)], ["twig", 268, 256, twig.stem, 14, 34], ["leaflets", 268, 256, twig.blades.flat(), 14, 34]];
for (let y = 1; y < 6; y++) figures.push([`year-${y}`, 130, 222, plants.growth(y)]);
figures.push(["year-bloom", 130, 222, plants.growth(5, true)]);
for (const p of plants.vine(3)) for (const l of [...p.leaves, ...(p.cross?.leaves ?? [])]) figures.push([l.name, 140, 140, l.marks, 70 - l.x, 70 - l.y]);
for (const [name, w, h, marks, x = 0, y = 0] of figures) {
  const svg = draw(`${-40 - x} ${-40 - y} ${w + 80} ${h + 80}`, marks, colour), image = sharp(Buffer.from(svg), { density: 144 }).resize((w + 80) * 2);
  const { data, info } = await image.clone().ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < info.width; i++) if (data[i] > 8 || data[(info.height - 1) * info.width + i] > 8) throw new Error(`${name} is cut off above or below`);
  for (let i = 0; i < info.height; i++) if (data[i * info.width] > 8 || data[(i + 1) * info.width - 1] > 8) throw new Error(`${name} is cut off at a side`);
  await save(`figures/${name}.webp`, await image.webp({ quality: 92, alphaQuality: 95, effort: 6 }).toBuffer());
}
/* The plates of the manuscript as pictures, for the same reason: twice their box on a page */
for (const [name, wide] of [["ashwagandha", 560], ["turmeric", 600], ["vasabranch", 600], ["sections", 480], ["neem", 640], ["amla", 960]]) await save(`${name}.webp`, await sharp(join(out, `${name}.svg`), { density: 220 }).resize(wide).webp({ quality: 92, alphaQuality: 95, effort: 6 }).toBuffer());

/* For the stylesheets, in a file of its own: what Astro resizes for a page is not published under its own name, and a stylesheet would ask for it in vain. */
await save("sprig.avif", await sharp(join(out, "vasabranch.svg"), { density: 220 }).resize(420).avif({ quality: 55, effort: 7 }).toBuffer());

/* Paper: a tile that repeats without a seam. Cloudy fibre, fine tooth, a few long hairs of the pulp. */
const N = 640, rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const noise = (cells) => { const g = Array.from({ length: cells * cells }, rnd); return (x, y) => { const u = (x / N) * cells, v = (y / N) * cells, i = Math.floor(u), j = Math.floor(v), f = (t) => t * t * (3 - 2 * t), a1 = f(u - i), b1 = f(v - j), at = (p, q) => g[((q + cells) % cells) * cells + ((p + cells) % cells)]; return (at(i, j) * (1 - a1) + at(i + 1, j) * a1) * (1 - b1) + (at(i, j + 1) * (1 - a1) + at(i + 1, j + 1) * a1) * b1; }; };
const layers = [[noise(5), 5], [noise(14), 4], [noise(60), 4], [noise(210), 5]], px = Buffer.alloc(N * N * 3);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; for (const [f, w] of layers) v += (f(x, y) - 0.5) * w; v += (rnd() - 0.5) * 5; const k = 247 + v; px[(y * N + x) * 3] = Math.min(255, k + 1); px[(y * N + x) * 3 + 1] = Math.min(255, k); px[(y * N + x) * 3 + 2] = Math.min(255, k - 3); }
const hairs = Array.from({ length: 120 }, () => { const x = rnd() * N, y = rnd() * N, t = rnd() * 6.283, l = 8 + rnd() * 30, d = `M0 0q${Math.cos(t) * l * 0.5 + rnd() * 8 - 4} ${Math.sin(t) * l * 0.5 + rnd() * 8 - 4} ${Math.cos(t) * l} ${Math.sin(t) * l}`; return [0, N, -N].flatMap((ox) => [0, N, -N].map((oy) => `<path transform="translate(${x + ox} ${y + oy})" d="${d}"/>`)).join(""); }).join("");
await save("paper.webp", await sharp(px, { raw: { width: N, height: N, channels: 3 } }).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}"><g fill="none" stroke="#7d6a45" stroke-opacity=".16" stroke-width=".8">${hairs}</g></svg>`) }]).webp({ quality: 82 }).toBuffer());

/* The shadow of foliage outside a window: white is light. The same picture lights the manuscript and lies over two of the grounds. It is kept as black that lets the light through, which darkens what is below exactly as multiplying with grey would, without the browser having to blend. */
const shade = (p, x, y, k, turn) => { const [, , w, h] = p.box.split(" ").map(Number); return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k}) translate(${-w / 2} ${-h / 2})">${p.marks.filter((m) => /^(leaf|stem|petal)/.test(m.k)).map((m) => `<path d="${m.d}"/>`).join("")}</g>`; };
const far = `${shade(plants.neem(5), 190, 160, 1.7, -30)}${shade(plants.neem(6), 860, 120, 1.9, 150)}${shade(plants.amla(8), 520, 40, 1.5, 12)}${shade(plants.neem(9), 960, 700, 1.5, 200)}${shade(plants.neem(12), 90, 820, 1.4, 20)}`;
const leavesOf = (fill) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><rect width="1024" height="1024" fill="#fff"/><g fill="${fill}">${far}</g></svg>`);
const light = await sharp(leavesOf("#1c1c1c")).blur(11).extractChannel(0).negate().raw().toBuffer();
await save("foliage.avif", await sharp({ create: { width: 1024, height: 1024, channels: 3, background: "#000" } }).joinChannel(light, { raw: { width: 1024, height: 1024, channels: 1 } }).avif({ quality: 50, effort: 7 }).toBuffer());

/* A corner of the border that runs round a leaf of the manuscript, and the whole border as a picture for border-image: the corner four times, the rules between. */
const lines = `<path stroke-width="2" d="M2 96V44C2 20 20 2 44 2h52"/><path stroke-width="1" d="M9 96V48C9 26 26 9 48 9h48"/>`;
const flourish = `<path stroke-width="1.4" d="M20 78c-4-18 0-32 10-42 10-10 24-14 42-10M30 36c8-2 15 0 20 5s7 12 5 20M36 30c-2 8 0 15 5 20s12 7 20 5"/>`;
const leavesAt = `<path d="M20 78c-6-5-7-11-4-17 6 4 7 10 4 17zM72 26c5-6 11-7 17-4-4 6-10 7-17 4zM55 61c-6-1-9-5-9-10 6 0 9 4 9 10zM61 55c-1-6-5-9-10-9 0 6 4 9 10 9zM24 24c5-1 9 0 12 4-1-5 0-9-4-12-4-1-9 3-8 8z"/><circle cx="50" cy="50" r="2.4"/>`;
const one = (rules) => `<g fill="none" stroke="#c7a45a" stroke-linecap="round" stroke-linejoin="round">${rules ? lines : ""}${flourish}</g><g fill="#c7a45a">${leavesAt}</g>`;
await save("corner.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">${one(false)}</svg>`);
await save("frame.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 288 288" width="288" height="288">${["", "translate(288 0) scale(-1 1)", "translate(0 288) scale(1 -1)", "translate(288 288) scale(-1 -1)"].map((t) => `<g${t ? ` transform="${t}"` : ""}>${one(true)}</g>`).join("")}<g fill="none" stroke="#c7a45a"><path stroke-width="2" d="M96 2h96M96 286h96M2 96v96M286 96v96"/><path stroke-width="1" d="M96 9h96M96 279h96M9 96v96M279 96v96"/></g></svg>`);

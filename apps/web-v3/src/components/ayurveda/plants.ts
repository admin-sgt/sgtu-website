/**
 * The plants of the page. Each is one a student of Dravya Guna meets, drawn with what tells it from the others:
 *   ashwagandha  Withania somnifera: broad leaves, berries in papery lanterns, long fleshy roots (the manuscript's first leaf)
 *   turmeric     Curcuma longa: great sheathing leaves, a ringed rhizome with fingers, cut to show its flesh
 *   vasa         Justicia adhatoda: opposite lance leaves, spikes of white two-lipped flowers (departments)
 *   amla         Phyllanthus emblica: feathery twigs, round ribbed fruit
 *   pippali      Piper longum: heart-shaped leaves, upright catkins
 *   neem         Azadirachta indica: toothed, sickle-shaped leaflets
 *   shatavari    Asparagus racemosus: a bundle of tapering tubers
 *   aloe         Aloe vera: a rosette of thick, spined leaves
 */
import { chance, fruit, hair, lantern, leaf, limb, mix, off, poly, rad, root, section, spot, through, vasaFlower, xy, type Mark, type Pt } from "./botany.ts";

export type Plate = { box: string; marks: Mark[] };

/* 320 by 640 */
export function ashwagandha(): Plate {
  const r = chance(11), roots: Mark[] = [], back: Mark[] = [], front: Mark[] = [];
  for (const [pts, a, sw] of [
    [[[150, 432], [104, 452], [62, 486], [22, 540]], 4, 5], [[[170, 432], [214, 448], [262, 480], [300, 532]], 4, 5], [[[152, 438], [126, 486], [104, 546], [66, 612]], 5, 8],
    [[[166, 438], [192, 484], [206, 540], [244, 604]], 5, 8], [[[160, 430], [164, 490], [152, 556], [166, 632]], 7, 9],
  ] as [Pt[], number, number][]) roots.push(...root(pts, a, 0.7, r, { swell: sw, hairs: 12, reach: 36 }));
  const main = limb([[160, 440], [155, 366], [167, 292], [153, 212], [160, 132], [152, 62]], 7.5, 2.6, r, { knots: 6 });
  const twig = limb([[164, 300], [196, 262], [214, 214], [238, 172]], 3.4, 1.4, r), twig2 = limb([[156, 232], [126, 194], [112, 152], [92, 116]], 3, 1.2, r);
  const L = (list: Mark[], x: number, y: number, angle: number, length: number, width: number, bend: number, near = 1, far = 0.7) => list.push(...leaf({ x, y, angle, length, width, bend, near, far, kind: "ovate", stalk: length * 0.13, veins: 6, hatch: 2.6, r }));
  L(back, 158, 372, 196, 112, 36, -22, 0.6, 1); L(back, 160, 346, -18, 118, 35, 24, 1, 0.55); L(back, 165, 298, 214, 92, 30, -26, 0.5, 1); L(back, 155, 216, 6, 74, 24, 28); L(back, 156, 150, 212, 70, 22, -24, 0.6, 1);
  L(front, 158, 396, 158, 104, 34, 26, 1, 0.6); L(front, 162, 330, 24, 86, 29, 26, 0.55, 1); L(front, 210, 226, -8, 70, 22, 34); L(front, 214, 216, 252, 58, 19, -18, 0.6, 1); L(front, 238, 172, -58, 66, 19, 20); L(front, 238, 174, 18, 54, 17, 30, 0.6, 1);
  L(front, 118, 172, 186, 62, 20, -26, 0.6, 1); L(front, 92, 118, 226, 58, 18, 26); L(front, 93, 116, 290, 50, 16, 14, 1, 0.5); L(front, 158, 122, -30, 62, 20, 30); L(front, 154, 84, 206, 54, 17, -20, 0.6, 1); L(front, 152, 64, -76, 60, 17, 22); L(front, 152, 66, -20, 44, 14, 26, 0.7, 1);
  const pods = ([[180, 352, 13, -12, 1], [136, 322, 11, 14, 0], [176, 262, 11, -10, 0], [142, 236, 10, 12, 1], [172, 178, 9.5, -14, 1], [140, 172, 9, 12, 0], [168, 106, 8, -12, 0], [226, 198, 8.5, -18, 1], [104, 146, 8, 14, 1]] as const).flatMap(([x, y, s, t, o]) => lantern(x, y, s, t, r, !!o));
  return { box: "0 0 320 640", marks: [...roots, ...back, ...twig.marks, ...twig2.marks, ...main.marks, ...front, ...pods] };
}

/** 420 by 560: the foot of the plant, its rhizome, and one finger cut across and along. */
export function turmeric(): Plate {
  const r = chance(23), m: Mark[] = [];
  for (const [x, y, a, l] of [[150, 372, 118, 90], [200, 392, 96, 104], [256, 384, 74, 96], [308, 372, 58, 80], [112, 356, 140, 70]]) m.push(...root([[x, y], [x + Math.cos(rad(a)) * l * 0.4 + 6, y + Math.sin(rad(a)) * l * 0.4], [x + Math.cos(rad(a)) * l * 0.7 - 8, y + Math.sin(rad(a)) * l * 0.7], [x + Math.cos(rad(a)) * l, y + Math.sin(rad(a)) * l]], 2.2, 0.5, r, { hairs: 6, reach: 20 }));
  for (const [x, y, an, len, w, b, n, f] of [[206, 236, -118, 250, 40, -20, 0.6, 1], [226, 232, -66, 262, 42, 26, 1, 0.6], [212, 230, -96, 236, 36, 8, 1, 0.8], [232, 244, -38, 190, 32, 34, 1, 0.55], [200, 248, -146, 176, 30, -34, 0.55, 1]]) m.push(...leaf({ x, y, angle: an, length: len, width: w, bend: b, near: n, far: f, kind: "strap", stalk: 26, veins: 13, hatch: 3, r }));
  m.push(...limb([[214, 350], [212, 300], [218, 252], [216, 214]], 19, 9, r).marks, ...limb([[224, 350], [230, 306], [238, 268], [250, 236]], 11, 5, r).marks, ...limb([[202, 350], [196, 312], [188, 280], [178, 252]], 10, 5, r).marks);
  /** A finger of the rhizome: rings of leaf scars all the way. */
  const finger = (pts: Pt[], a: number, b: number) => { const l = limb(pts, a, b, r, { root: true, knots: 5 }); m.push(...l.marks); let scars = ""; for (let i = 1; i < 11; i++) { const u = i / 11, h = l.r(u); scars += `M${xy(off(l.way, u, -h))}Q${xy(off(l.way, u + 0.03, 0))} ${xy(off(l.way, u, h))}`; } m.push({ k: "rootedge", d: scars }); };
  finger([[180, 366], [136, 382], [98, 410], [76, 446]], 21, 11); finger([[250, 368], [300, 376], [342, 398], [374, 430]], 21, 11); finger([[230, 378], [246, 414], [250, 450], [240, 486]], 18, 10); finger([[160, 350], [122, 346], [90, 336], [62, 316]], 15, 8);
  finger([[164, 352], [196, 370], [240, 372], [276, 352]], 33, 30);
  m.push(...section(136, 510, 34, r, { rings: 2, rays: 30 }), ...section(318, 516, 28, r, { rings: 2, rays: 26 }));
  return { box: "0 0 420 560", marks: m };
}

/** 300 by 420: a flowering branch of Vasa. */
export function vasaBranch(seed = 31): Plate {
  const r = chance(seed), m: Mark[] = [], stem = limb([[60, 414], [96, 332], [128, 250], [152, 172], [160, 128]], 5, 2.4, r, { knots: 5 });
  const pair = (u: number, len: number, w: number, a: number, b: number) => { const p = spot(stem.way, u).p; m.push(...leaf({ x: p[0], y: p[1], angle: a, length: len, width: w, bend: 26, near: 1, far: 0.6, stalk: 8, veins: 9, hatch: 2.7, r }), ...leaf({ x: p[0], y: p[1], angle: b, length: len * 0.94, width: w, bend: -28, near: 0.6, far: 1, stalk: 8, veins: 9, hatch: 2.7, r })); };
  pair(0.2, 136, 23, 8, 212); pair(0.48, 138, 24, -8, 206); pair(0.76, 112, 20, -22, 214);
  m.push(...stem.marks);
  m.push(...spike(160, 128, 100, -84, r));
  return { box: "0 0 300 420", marks: m };
}
/** The flower spike: bracts like tiles, open flowers low down, buds above. */
export function spike(x: number, y: number, tall: number, angle: number, r: ReturnType<typeof chance>): Mark[] {
  const c = Math.cos(rad(angle)), s = Math.sin(rad(angle)), m: Mark[] = [], n = 9;
  const at = (t: number): Pt => [x + c * tall * t, y + s * tall * t];
  for (const [t, k] of [[0.16, 1], [0.24, -1], [0.42, 1], [0.5, -1]] as const) { const p = at(t); m.push(...vasaFlower(p[0], p[1], tall * r.of(0.3, 0.36), k > 0 ? angle + r.of(52, 70) : angle - r.of(52, 70), r)); }
  for (let i = n; i >= 0; i--) for (const k of [-1, 1]) { const t = i / (n + 1), p = at(t), len = tall * mix(0.27, 0.15, t); m.push(...leaf({ x: p[0], y: p[1], angle: angle + k * mix(40, 14, t), length: len, width: len * 0.36, bend: -k * 24, kind: "ovate", near: k > 0 ? 1 : 0.7, far: k > 0 ? 0.7 : 1, veins: 3, hatch: 2.6, r })); }
  return m;
}

/** 460 by 320: a bough of Amla. */
export function amla(seed = 41): Plate {
  const r = chance(seed), m: Mark[] = [], bough = limb([[6, 60], [110, 88], [230, 96], [340, 128], [448, 180]], 8, 2.2, r, { knots: 7 });
  const frond = (u: number, a: number, len: number, bend: number) => {
    const p = spot(bough.way, u).p, axis: Pt[] = [0, 0.25, 0.5, 0.75, 1].map((t) => { const q = rad(a + bend * t * 0.6); return [p[0] + Math.cos(q) * len * t, p[1] + Math.sin(q) * len * t]; }), l = limb(axis, 1.7, 0.6, r), n = Math.round(len / 7.4);
    for (let i = 1; i <= n; i++) for (const k of [-1, 1]) { const s = spot(l.way, i / (n + 0.6)), d = (s.a * 180) / Math.PI; m.push(...leaf({ x: s.p[0], y: s.p[1], angle: d + k * mix(74, 48, i / n), length: mix(21, 13, i / n) * r.of(0.9, 1.08), width: 3.1, bend: -k * 10, kind: "strap", near: 1, far: 0.8, veins: 0, hatch: 0, r })); }
    m.push(...l.marks);
  };
  frond(0.2, 62, 128, 24); frond(0.34, -34, 130, 22); frond(0.52, 70, 138, 16); frond(0.66, -14, 128, 26); frond(0.82, 78, 112, 14); frond(0.98, 24, 96, 20); frond(0.1, -40, 104, 26);
  m.push(...bough.marks);
  for (const [u, dx, dy, s] of [[0.27, 6, 25, 20], [0.44, -8, 24, 18], [0.6, 8, 26, 21], [0.74, -4, 23, 17]]) { const p = spot(bough.way, u).p; m.push({ k: "stalk", d: `M${xy(p)}L${xy([p[0] + dx * 0.6, p[1] + 9])}` }, ...fruit(p[0] + dx, p[1] + dy, s, r, { ribs: 5 })); }
  return { box: "0 0 460 320", marks: m };
}

/** 380 by 420: a climbing shoot of Pippali. */
export function pippali(seed = 53): Plate {
  const r = chance(seed), m: Mark[] = [], vine = limb([[20, 410], [84, 340], [120, 256], [190, 190], [236, 112], [320, 40]], 4.6, 1.6, r, { knots: 6 });
  const catkin = (u: number, a: number, len: number) => {
    const p = spot(vine.way, u).p, q = (t: number): Pt => [p[0] + Math.cos(rad(a + 14 * t)) * len * t, p[1] + Math.sin(rad(a + 14 * t)) * len * t], w = limb([q(0.24), q(0.5), q(0.76), q(1)], 7, 5, r, { root: true });
    m.push({ k: "stalk", d: through([p, q(0.12), q(0.26)]) }, ...w.marks);
    let seeds = "";
    for (let i = 0; i < len / 4.2; i++) for (let j = -1; j <= 1; j++) { const c = off(w.way, (i + (j ? 0.5 : 0)) / (len / 4.2), j * 4), z = 2.3; seeds += `M${xy([c[0] - z, c[1]])}a${z} ${z} 0 1 0 ${z * 2} 0a${z} ${z} 0 1 0 ${-z * 2} 0`; }
    m.push({ k: "rootedge", d: seeds });
  };
  const H = (u: number, a: number, len: number, b: number, n = 1, f = 0.8) => { const p = spot(vine.way, u).p; m.push(...leaf({ x: p[0], y: p[1], angle: a, length: len, width: len * 0.43, bend: b, kind: "heart", near: n, far: f, stalk: len * 0.34, veins: 5, hatch: 2.8, r })); };
  H(0.12, 200, 74, -20, 0.7, 1); H(0.26, 28, 104, 24); H(0.44, 196, 108, -22, 0.75, 1); H(0.62, 34, 108, 22); H(0.76, 208, 84, -24, 0.7, 1); H(0.9, 44, 76, 20); H(1, -36, 58, 16);
  m.push(...vine.marks); catkin(0.34, -70, 78); catkin(0.53, -100, 82); catkin(0.7, -48, 74); catkin(0.84, -112, 60);
  return { box: "0 0 380 420", marks: m };
}

/** 420 by 380: two compound leaves of Neem with fruit. */
export function neem(seed = 61): Plate {
  const r = chance(seed), m: Mark[] = [];
  const compound = (pts: Pt[], n: number, size: number) => {
    const l = limb(pts, 2.6, 0.9, r);
    for (let i = 0; i < n; i++) for (const k of [-1, 1]) { const u = 0.14 + (0.8 * (i + (k > 0 ? 0.3 : 0))) / n, s = spot(l.way, u), d = (s.a * 180) / Math.PI, len = size * Math.sin(Math.PI * mix(0.3, 0.86, i / n)) * r.of(0.93, 1.06); m.push(...leaf({ x: s.p[0], y: s.p[1], angle: d + k * mix(68, 42, i / n), length: len, width: len * 0.165, bend: -k * 30, kind: "sickle", near: k > 0 ? 1.1 : 0.7, far: k > 0 ? 0.7 : 1.1, stalk: 3, veins: 7, hatch: 2.6, teeth: 11, r })); }
    const e = l.way.at(-1)!; m.push(...leaf({ x: e.p[0], y: e.p[1], angle: (e.a * 180) / Math.PI, length: size * 0.8, width: size * 0.13, bend: 16, kind: "sickle", veins: 7, hatch: 2.6, teeth: 11, r }), ...l.marks);
  };
  compound([[24, 366], [104, 290], [172, 206], [214, 112]], 7, 98); compound([[60, 330], [170, 300], [266, 250], [340, 176]], 7, 90);
  const st = limb([[44, 348], [120, 350], [190, 356], [250, 344]], 1.8, 0.8, r); m.push(...st.marks);
  for (const [u, dy] of [[0.55, 20], [0.74, 24], [0.9, 18], [1, 14]]) { const p = spot(st.way, u).p; m.push({ k: "stalk", d: `M${xy(p)}l2 ${dy * 0.5}` }, ...fruit(p[0] + 2, p[1] + dy, 8.5, r, { ribs: 0, long: 1.35 })); }
  return { box: "0 0 420 380", marks: m };
}

/** 420 by 460: the tubers of Shatavari under a tuft of its needles. */
export function shatavari(seed = 71): Plate {
  const r = chance(seed), m: Mark[] = [];
  for (let i = 0; i < 11; i++) { const t = i / 10, a = mix(158, 22, t) + r.of(-5, 5), l = r.of(210, 300), x = 210 + mix(-26, 26, t), y = 132, q = (u: number, w: number): Pt => [x + Math.cos(rad(a + w)) * l * u * mix(1.02, 0.72, Math.abs(t - 0.5) < 0.2 ? 0 : 0), y + Math.sin(rad(a + w * 0.5)) * l * u + u * u * 46]; m.push(...root([q(0, 0), q(0.3, 6), q(0.65, -4), q(1, 9)], 3.4, 0.9, r, { swell: 10, hairs: 5, reach: 24 })); }
  const crown = limb([[186, 128], [206, 122], [226, 124], [240, 132]], 14, 12, r, { root: true, knots: 4 }); m.push(...crown.marks);
  let needles = "";
  for (const [a, l] of [[-104, 118], [-78, 126], [-132, 92], [-52, 96]]) { const s = limb([[212, 118], [212 + Math.cos(rad(a)) * l * 0.5, 118 + Math.sin(rad(a)) * l * 0.5], [212 + Math.cos(rad(a + 10)) * l, 118 + Math.sin(rad(a + 10)) * l]], 2.4, 0.8, r); for (let i = 3; i < 22; i++) { const p = spot(s.way, i / 22); for (let j = 0; j < 5; j++) { const d = (p.a * 180) / Math.PI + r.of(-86, 86), n = r.of(8, 17); needles += `M${xy(p.p)}L${xy([p.p[0] + Math.cos(rad(d)) * n, p.p[1] + Math.sin(rad(d)) * n])}`; } } m.push(...s.marks); }
  m.push({ k: "edge", d: needles });
  return { box: "0 0 420 460", marks: m };
}

/** 420 by 300: a stem, a root and a young twig cut across, as under a lens. */
export function sections(seed = 77): Plate {
  const r = chance(seed);
  return { box: "0 0 420 300", marks: [...section(128, 142, 104, r, { rings: 3, rays: 64, bundles: 9 }), ...section(306, 92, 66, r, { rings: 6, rays: 46 }), ...section(316, 226, 48, r, { rings: 2, rays: 30, bundles: 6 })] };
}
/** 640 by 640: one great root cut across, for the edge of a page. */
export const heartwood = (): Plate => ({ box: "0 0 640 640", marks: section(320, 320, 306, chance(19), { rings: 11, rays: 150 }) });

/** 560 by 460: a rosette of Aloe, the leaves at the back first. */
export function aloe(seed = 83): Plate {
  const r = chance(seed), m: Mark[] = [];
  const blade = (a: number, len: number, w: number, bend: number) => {
    const pts: Pt[] = [0, 0.25, 0.5, 0.75, 1].map((t) => { const q = rad(a + bend * t * t); return [280 + Math.cos(q) * len * t + Math.cos(rad(a)) * 10, 404 + Math.sin(q) * len * t]; }), l = limb(pts, w, 0.8, r), h = (u: number) => l.r(u) * (u < 0.12 ? 0.8 + u : 1);
    const us = Array.from({ length: 13 }, (_, i) => i / 12), L = us.map((u) => off(l.way, u, -h(u))), R = us.map((u) => off(l.way, u, h(u))), I = us.map((u) => off(l.way, u, h(u) * 0.3));
    m.push({ k: "leaf", d: poly(L, [...R].reverse()) }, { k: "dark", d: poly(I, [...R].reverse()) });
    let spots = "", spines = "", lines = "";
    for (let i = 1; i < len / 9; i++) { const u = i / (len / 9); for (const k of [-1, 1]) { const p = off(l.way, u, k * h(u)), q = off(l.way, Math.min(1, u + 9 / len), k * (h(u) + 4.6)), e = off(l.way, Math.min(1, u + 5 / len), k * h(u)); spines += `M${xy(p)}L${xy(q)}L${xy(e)}`; } if (u < 0.86) { const p = off(l.way, u, r.of(-0.7, 0.2) * h(u)); spots += `M${xy(p)}l${xy([Math.cos(spot(l.way, u).a) * 5, Math.sin(spot(l.way, u).a) * 5])}`; } }
    for (let u = 0.03; u < 0.94; u += 3.2 / len) { const w2 = h(u); lines += `M${xy(off(l.way, u, w2 * 0.98))}L${xy(off(l.way, u + 0.012, w2 * r.of(0.3, 0.66)))}`; }
    m.push({ k: "hatch", d: lines }, { k: "vein", d: spots }, { k: "edge", d: `${through(L)}${through(R)}${spines}` });
  };
  for (const [a, l, w, b] of [[-108, 330, 26, -12], [-70, 340, 26, 14], [-90, 372, 27, 4], [-136, 292, 26, -20], [-44, 298, 26, 22], [-122, 262, 28, -8], [-58, 268, 28, 10], [-160, 252, 24, -14], [-20, 256, 24, 16], [-100, 214, 28, -8], [-78, 208, 28, 10], [-146, 176, 24, 10], [-34, 180, 24, -8]]) blade(a, l, w, b);
  m.push(...limb([[236, 414], [262, 400], [300, 400], [326, 414]], 15, 13, r, { root: true, knots: 3 }).marks);
  return { box: "0 0 560 460", marks: m };
}

/* ── The atlas: a whole Vasa, 860 by 760 ───────────────────────────── */
export const plate = { width: 860, height: 760, rows: 7 };
export const rowAt = (row: number) => 62 + row * 106;
/** What a department is a part of: its marks, and the line that leads from it to the name. */
export type Bough = { side: -1 | 1; row: number; y: number; back: Mark[]; front: Mark[]; lead: string; end: Pt; at: Pt; /** where it joins the plant, and the line it follows: for the gold that runs into it and for the pointer */ from: Pt; line: string };
export function atlas() {
  const r = chance(97), stem = limb([[436, 548], [424, 470], [440, 392], [426, 312], [441, 232], [430, 160], [436, 112]], 13, 4.2, r, { knots: 7 });
  /**
   * The upper five on either side are shoots, the lower two roots. `node` is where a shoot leaves the stem, `end` where it stops, `sag` how
   * far its middle hangs; then the leaves: where, which way, how long. `twig` is a side shoot of its own. No two are alike.
   */
  type Shoot = { side: -1 | 1; row: number; node: number; end: Pt; sag: number; leaves: [u: number, turn: number, len: number][]; tip?: number; flower?: number; twig?: [u: number, turn: number, len: number] };
  const shoots: Shoot[] = [
    { side: -1, row: 0, node: 0.87, end: [352, 52], sag: 8, leaves: [[0.34, 58, 62], [0.4, -66, 78], [0.7, -48, 66], [0.78, 60, 46]], tip: 64 },
    { side: -1, row: 1, node: 0.68, end: [288, 128], sag: 16, leaves: [[0.26, 72, 58], [0.32, -58, 86], [0.58, 52, 84], [0.62, -64, 62], [0.84, -46, 72], [0.88, 58, 54]], tip: 74 },
    { side: -1, row: 2, node: 0.46, end: [250, 268], sag: 22, leaves: [[0.24, 66, 90], [0.3, -74, 60], [0.56, 60, 74], [0.63, -56, 94], [0.86, 48, 80], [0.9, -62, 58]], tip: 86, twig: [0.44, 46, 74] },
    { side: -1, row: 3, node: 0.27, end: [234, 384], sag: 12, leaves: [[0.27, -68, 74], [0.36, 62, 96], [0.6, -50, 100], [0.68, 66, 62], [0.88, -58, 70], [0.92, 44, 82]], tip: 92 },
    { side: -1, row: 4, node: 0.1, end: [282, 478], sag: -4, leaves: [[0.36, 64, 66], [0.46, -56, 88], [0.78, 56, 78], [0.82, -46, 74]], tip: 88 },
    { side: 1, row: 0, node: 0.93, end: [516, 62], sag: 10, leaves: [[0.36, -62, 56], [0.46, 54, 78], [0.8, 62, 54]], flower: 68 },
    { side: 1, row: 1, node: 0.76, end: [584, 136], sag: 20, leaves: [[0.24, -56, 84], [0.33, 70, 60], [0.55, -60, 66], [0.6, 52, 90], [0.84, -44, 78], [0.9, 62, 50]], tip: 72 },
    { side: 1, row: 2, node: 0.58, end: [566, 238], sag: 8, leaves: [[0.3, -70, 64], [0.42, 58, 92], [0.7, -50, 88], [0.78, 64, 62]], tip: 94 },
    { side: 1, row: 3, node: 0.37, end: [606, 338], sag: 24, leaves: [[0.22, 64, 70], [0.3, -58, 98], [0.55, 54, 96], [0.62, -68, 64], [0.86, 60, 76]], flower: 80, twig: [0.4, -44, 80] },
    { side: 1, row: 4, node: 0.17, end: [614, 468], sag: 4, leaves: [[0.28, -66, 88], [0.38, 60, 72], [0.62, -52, 92], [0.7, 58, 86], [0.9, -56, 60]], tip: 90 },
  ];
  const boughs: Bough[] = shoots.map(({ side, row, node, end: stop, sag, leaves, tip, flower, twig }) => {
    const n = spot(stem.way, node).p, from: Pt = [n[0] + side * 3, n[1]], dx = stop[0] - from[0], dy = stop[1] - from[1];
    const arm = limb([from, [from[0] + dx * 0.2, from[1] + dy * 0.34 + sag * 0.4], [from[0] + dx * 0.52 + r.of(-5, 5), from[1] + dy * 0.62 + sag], [from[0] + dx * 0.8, from[1] + dy * 0.78 + sag * 0.7], stop], 5, 1.9, r, { knots: 4 }), back: Mark[] = [], front: Mark[] = [];
    const blade = (list: Mark[], w: typeof arm.way, u: number, turn: number, len: number) => { const s = spot(w, u), d = (s.a * 180) / Math.PI, k = r() < 0.5; list.push(...leaf({ x: s.p[0], y: s.p[1], angle: d + turn, length: len * r.of(0.94, 1.08), width: len * r.of(0.17, 0.21), bend: -Math.sign(turn) * r.of(12, 42), near: k ? 1 : r.of(0.4, 0.75), far: k ? r.of(0.45, 0.8) : 1, stalk: r.of(5, 11), veins: Math.round(len / 10), hatch: 2.7, r })); };
    leaves.forEach(([u, turn, len], i) => blade(i % 2 ? front : back, arm.way, u, turn, len));
    if (twig) {
      const s = spot(arm.way, twig[0]), a = (s.a * 180) / Math.PI + twig[1], q = (t: number, w: number): Pt => [s.p[0] + Math.cos(rad(a + w)) * twig[2] * t, s.p[1] + Math.sin(rad(a + w)) * twig[2] * t], t = limb([s.p, q(0.4, 6), q(0.75, -4), q(1, -12)], 2.6, 1.2, r);
      blade(back, t.way, 0.45, 56, 50); blade(front, t.way, 0.55, -60, 56); blade(front, t.way, 1, 4, 60); back.push(...t.marks);
    }
    const e = arm.way.at(-1)!, d = (e.a * 180) / Math.PI;
    if (tip) front.push(...leaf({ x: e.p[0], y: e.p[1], angle: d + side * r.of(-6, 14), length: tip, width: tip * 0.18, bend: side * r.of(14, 30), near: side > 0 ? 1 : 0.6, far: side > 0 ? 0.6 : 1, veins: 8, hatch: 2.7, r }));
    if (flower) front.push(...spike(e.p[0], e.p[1], flower, d + side * 10, r));
    const y = rowAt(row), end: Pt = [430 + side * 232, y], at = spot(arm.way, 0.8).p;
    return { side, row, y, back: [...back, ...arm.marks], front, at, end, lead: lead(at, end, side), from, line: through([0, 0.25, 0.5, 0.75, 1].map((u) => spot(arm.way, u).p)) };
  });
  const roots: { side: -1 | 1; row: number; lines: [Pt[], number, number][] }[] = [
    { side: -1, row: 5, lines: [[[[428, 546], [384, 562], [330, 572], [276, 604], [238, 612]], 8, 5], [[[352, 568], [318, 596], [300, 634]], 3, 2]] },
    { side: -1, row: 6, lines: [[[[430, 548], [400, 596], [362, 640], [336, 700], [292, 738]], 8.5, 6], [[[376, 624], [386, 670], [372, 716]], 3, 2]] },
    { side: 1, row: 5, lines: [[[[442, 546], [488, 558], [540, 580], [588, 588], [630, 620]], 8, 5], [[[520, 572], [548, 610], [556, 648]], 3, 2]] },
    { side: 1, row: 6, lines: [[[[438, 548], [452, 604], [486, 648], [504, 700], [552, 744]], 9, 7], [[[468, 626], [450, 676], [458, 736]], 3.4, 2.4]] },
  ];
  for (const { side, row, lines } of roots) {
    const marks = [...lines].reverse().flatMap(([pts, w, sw]) => root(pts, w, 0.8, r, { swell: sw, hairs: 13, reach: 34 })), y = rowAt(row), end: Pt = [430 + side * 232, y], at = lines[0][0][2 + (row === 6 ? 1 : 0)];
    boughs.push({ side, row, y, back: marks, front: [], at, end, lead: lead(at, end, side), from: lines[0][0][0], line: through(lines[0][0]) });
  }
  // In the order of the names: the left side from the top, then the right.
  boughs.sort((a, b) => a.side - b.side || a.row - b.row);
  const top = [...leaf({ x: 434, y: 140, angle: -122, length: 78, width: 14, bend: -18, near: 0.7, far: 1, stalk: 6, veins: 8, hatch: 2.6, r }), ...leaf({ x: 435, y: 134, angle: -54, length: 80, width: 14, bend: 22, stalk: 6, veins: 8, hatch: 2.6, r }), ...spike(436, 112, 92, -92, r)];
  let ground = ""; for (let i = 0; i < 46; i++) { const x = 430 + r.of(-150, 150), w = r.of(8, 34); ground += `M${xy([x, 549 + r.of(-3, 7)])}h${Math.round(w)}`; }
  return { stem: stem.marks, top, boughs, ground };
}
/** From a part of the plant to its name: out at a slope, then level, as on an engraved plate. */
const lead = (at: Pt, end: Pt, side: number) => { const level = Math.max(16, Math.abs(end[0] - at[0]) * 0.28), x = end[0] - side * level; return `M${xy(at)}L${xy([x, end[1]])}L${xy(end)}`; };

/* ── The figures of About: each drawing has as many parts as the figure says ── */
/** A seed head with `n` seeds, set as a sunflower sets them; fewer are larger. 200 by 200. */
export const seeds = (n: number) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, q = 82 * Math.sqrt((i + 0.6) / n); return { x: 100 + Math.cos(a) * q, y: 100 + Math.sin(a) * q, r: mix(4.2, 6, i / n) * (100 / n) ** 0.34, turn: (a * 180) / Math.PI }; });
/** A twig with `n` leaflets in pairs, on `arms` side twigs. 240 by 220. */
export function leaflets(n: number, arms = 5) {
  const r = chance(7), each = n / arms / 2, stem = limb([[118, 218], [124, 160], [116, 100], [122, 44]], 3.4, 1.6, r), twigs: Mark[] = [], blades: Mark[][] = [];
  const spec: [number, number, number][] = [[0.24, 196, 104], [0.36, -14, 108], [0.6, 208, 100], [0.72, -28, 100], [1, -86, 74]];
  for (const [u, a, len] of spec.slice(0, arms)) {
    const p = spot(stem.way, u).p, l = limb([0, 0.33, 0.66, 1].map((t): Pt => { const q = rad(a + (a > 90 ? 16 : -16) * t); return [p[0] + Math.cos(q) * len * t, p[1] + Math.sin(q) * len * t]; }), 1.3, 0.5, r);
    twigs.push(...l.marks);
    for (let i = 0; i < each; i++) for (const k of [-1, 1]) { const s = spot(l.way, 0.12 + (0.86 * i) / each), d = (s.a * 180) / Math.PI; blades.push(leaf({ x: s.p[0], y: s.p[1], angle: d + k * mix(72, 46, i / each), length: mix(20, 13, i / each), width: 3.6, bend: -k * 12, kind: "strap", veins: 0, hatch: 0, r }).filter((m) => !m.k.startsWith("edge") && m.k !== "rib")); }
  }
  return { stem: [...stem.marks, ...twigs], blades };
}
/** A seedling: two seed leaves, the first true pair, a young root. 160 by 220. */
export function seedling(): Mark[] {
  const r = chance(5), st = limb([[80, 128], [77, 96], [83, 66], [80, 40]], 3, 1.8, r);
  return [...root([[80, 126], [78, 158], [84, 188], [76, 216]], 3.2, 0.5, r, { swell: 2, hairs: 12, reach: 26 }), ...leaf({ x: 80, y: 86, angle: 190, length: 50, width: 15, bend: -20, kind: "ovate", near: 0.7, far: 1, stalk: 7, veins: 4, hatch: 2.6, r }), ...leaf({ x: 80, y: 86, angle: -10, length: 50, width: 15, bend: 20, kind: "ovate", stalk: 7, veins: 4, hatch: 2.6, r }), ...st.marks, ...leaf({ x: 80, y: 42, angle: 224, length: 42, width: 11, bend: -18, near: 0.7, far: 1, stalk: 4, veins: 5, hatch: 2.6, r }), ...leaf({ x: 80, y: 42, angle: -46, length: 44, width: 11, bend: 20, stalk: 4, veins: 5, hatch: 2.6, r }), { k: "hair", d: hair(80, 128, 150, 26, r) }];
}
/** A stem cut across, with one vascular bundle for every department. 200 by 200. */
export const bundles = (n: number) => section(100, 100, 92, chance(17), { rings: 0, rays: 0, bundles: n });

/** The plant of a year of study, taller and fuller every year; `flower` for the last. 130 by 220, the ground at 206. */
export function growth(year: number, flower = false): Mark[] {
  const r = chance(120 + year), tall = 34 + year * 27, st = limb([[65, 206], [62, 206 - tall * 0.35], [68, 206 - tall * 0.7], [65, 206 - tall]], 1.6 + year * 0.28, 1.1, r, { knots: year }), m: Mark[] = [];
  for (let i = 0; i < year; i++) for (const k of [-1, 1]) { const u = (i + 1) / (year + 0.4), p = spot(st.way, Math.min(1, u)).p, len = mix(46, 26, i / Math.max(1, year)) * r.of(0.92, 1.08); m.push(...leaf({ x: p[0], y: p[1], angle: k > 0 ? r.of(-34, -14) : r.of(194, 214), length: len, width: len * 0.2, bend: k * 26, near: k > 0 ? 1 : 0.65, far: k > 0 ? 0.65 : 1, stalk: 4, veins: 6, hatch: 2.6, r })); }
  let fine = ""; for (let i = 0; i < 4 + year * 2; i++) fine += hair(65 + r.of(-3, 3), 206, r.of(30, 150), r.of(10, 20), r);
  return [{ k: "hair", d: fine }, ...st.marks, ...m, ...(flower ? spike(65, 206 - tall, 46, -90, r) : leaf({ x: 65, y: 206 - tall, angle: -84, length: 26, width: 6, bend: 12, veins: 4, hatch: 2.6, r }))];
}

/* ── The path of learning ──────────────────────────────────────────── */
/** Leaves along a smooth line, each with the moment of the line's growth at which it comes out. */
export function wayside(pts: Pt[], spots: [u: number, side: -1 | 1, len: number][], seed: number) {
  const r = chance(seed), w = limb(pts, 1, 1, r).way;
  return { line: through(pts), leaves: spots.map(([u, side, len]) => { const s = spot(w, u); return { at: u, x: s.p[0], y: s.p[1], marks: leaf({ x: s.p[0], y: s.p[1], angle: (s.a * 180) / Math.PI + side * r.of(38, 58), length: len, width: len * 0.19, bend: -side * 26, near: side > 0 ? 1 : 0.62, far: side > 0 ? 0.62 : 1, stalk: 9, veins: 8, hatch: 2.8, r }) }; }) };
}

/** The vine of the six moments (Learning.astro), in frames of 1200 by 660 with spaces of 1200 by 100 between them; `at` is a leaf's place on the whole path, on which a scene counts 1 and a space `SPACE`. */
export const VINE = { W: 1200, S: 660, SPACE: 0.17 };
export function vine(scenes: number) {
  const { W, S, SPACE } = VINE, whole = scenes + (scenes - 1) * SPACE, gap = (i: number) => (i % 2 ? 459 : W - 459);
  return Array.from({ length: scenes }, (_, i) => {
    const x = gap(i), last = i === scenes - 1, from = i * (1 + SPACE);
    const line: Pt[] = [[x, i ? 0 : -70], [x - 4, 170], [x + 4, 340], [x - 4, 500], [x, last ? 630 : S]];
    const spots = [[0.27, 72], [0.44, 66], [0.62, 74], [0.8, 68]].map(([u, l], k): [number, -1 | 1, number] => [u, (k + i) % 2 ? 1 : -1, l]);
    const side = wayside(line, spots, 140 + i);
    const to = gap(i + 1), near = x + (to - x) * 0.156, far = to - (to - x) * 0.156;
    const over = last ? undefined : wayside([[x, 0], [near, 37.6], [(x + to) / 2, 50], [far, 62.4], [to, 100]], [[0.36, i % 2 ? -1 : 1, 62], [0.66, i % 2 ? 1 : -1, 58]], 160 + i);
    return {
      line: side.line, leaves: side.leaves.map((l, k) => ({ ...l, name: `way-${i}-${k}`, at: (from + l.y / S) / whole, top: l.y / S })),
      cross: over && { line: `M${x} 0C${x} 78 ${to} 22 ${to} 100`, leaves: over.leaves.map((l, k) => ({ ...l, name: `way-${i}-over-${k}`, at: (from + 1 + (l.y / 100) * SPACE) / whole, top: l.y / 100 })) },
    };
  });
}

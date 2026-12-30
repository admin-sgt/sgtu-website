/**
 * The botanical plates of the page, drawn from their parts when the site is built. Nothing is stamped: every leaf is folded, bent
 * and hatched for itself, from numbers that are the same at each build. The browser only gets paths.
 *
 * A drawing is a list of marks in the order they are laid down. `k` says what a mark is, and the stylesheet gives it its colour:
 *   leaf, dark (the half turned from the light), edge, vein, hatch · stem, bark, line · root, rootdark, wrinkle · petal, blush · fruit, fruitdark · gold
 */
export type Pt = [number, number];
export type Mark = { d: string; k: string };

const f1 = (v: number) => String(Math.round(v * 10) / 10);
const xy = (p: Pt) => `${f1(p[0])} ${f1(p[1])}`;
const rad = (deg: number) => (deg * Math.PI) / 180;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Numbers that look like chance and never change. */
export function chance(seed: number) {
  let s = seed >>> 0;
  const next = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return Object.assign(next, { of: (a: number, b: number) => a + (b - a) * next(), about: (v: number, by: number) => v * (1 + (next() * 2 - 1) * by) });
}
type Chance = ReturnType<typeof chance>;

/* ── Lines ─────────────────────────────────────────────────────────── */
function on(pts: Pt[]) {
  const at = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  return pts.slice(1).map((c, i) => {
    const a = at(i - 1), b = at(i), d = at(i + 2);
    return `C${xy([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${xy([c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6])} ${xy(c)}`;
  }).join("");
}
/** A smooth line through the points. */
export const through = (pts: Pt[]) => `M${xy(pts[0])}${on(pts)}`;
const closed = (...sides: Pt[][]) => { const all = sides.flat(); return `M${xy(all[0])}${on(all)}Z`; };
/** A smooth closed line; the last point joins the first without a corner. */
const loop = (pts: Pt[]) => { const n = pts.length, at = (i: number) => pts[(i + n) % n]; return `M${xy(pts[0])}${pts.map((b, i) => { const a = at(i - 1), c = at(i + 1), d = at(i + 2); return `C${xy([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${xy([c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6])} ${xy(c)}`; }).join("")}Z`; };
const poly = (a: Pt[], b: Pt[]) => `M${xy(a[0])}${on(a)}L${xy(b[0])}${on(b)}Z`;

/** A smooth line sampled closely, with its direction at every point. */
type Way = { p: Pt; n: Pt; a: number }[];
function way(pts: Pt[], steps = 30): Way {
  const at = (j: number) => pts[Math.max(0, Math.min(pts.length - 1, j))], raw: Pt[] = [];
  for (let s = 0; s <= steps; s++) {
    const k = Math.min(pts.length - 1.0001, (s / steps) * (pts.length - 1)), i = Math.floor(k), t = k - i, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const f = (m: 0 | 1) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3);
    raw.push([f(0), f(1)]);
  }
  return raw.map((p, i) => { const q = raw[Math.min(steps, i + 1)], o = raw[Math.max(0, i - 1)], a = Math.atan2(q[1] - o[1], q[0] - o[0]); return { p, n: [-Math.sin(a), Math.cos(a)], a }; });
}
const spot = (w: Way, u: number) => { const k = Math.max(0, Math.min(w.length - 1.0001, u * (w.length - 1))), i = Math.floor(k), t = k - i, a = w[i], b = w[i + 1]; return { p: [mix(a.p[0], b.p[0], t), mix(a.p[1], b.p[1], t)] as Pt, n: a.n, a: a.a }; };
const off = (w: Way, u: number, by: number): Pt => { const s = spot(w, u); return [s.p[0] + s.n[0] * by, s.p[1] + s.n[1] * by]; };

/* ── Leaf ──────────────────────────────────────────────────────────── */
/** Half the outline: how far along, how wide. */
const outlines: Record<string, Pt[]> = {
  lance: [[0, 0], [0.05, 0.16], [0.14, 0.47], [0.26, 0.8], [0.4, 0.99], [0.52, 0.97], [0.66, 0.76], [0.79, 0.47], [0.9, 0.2], [1, 0]],
  ovate: [[0, 0], [0.03, 0.26], [0.1, 0.68], [0.21, 0.95], [0.34, 1], [0.48, 0.89], [0.63, 0.67], [0.78, 0.4], [0.9, 0.17], [1, 0]],
  heart: [[0.02, 0], [-0.07, 0.16], [-0.11, 0.4], [-0.07, 0.68], [0.05, 0.92], [0.2, 1], [0.38, 0.87], [0.57, 0.6], [0.77, 0.29], [0.9, 0.11], [1, 0]],
  strap: [[0, 0], [0.05, 0.34], [0.15, 0.66], [0.32, 0.93], [0.5, 1], [0.67, 0.86], [0.82, 0.55], [0.93, 0.22], [1, 0]],
  sickle: [[0, 0], [0.04, 0.3], [0.13, 0.7], [0.27, 0.97], [0.42, 0.95], [0.6, 0.71], [0.77, 0.4], [0.9, 0.16], [1, 0]],
};
export type LeafOptions = { x: number; y: number; angle: number; length: number; width: number; kind?: keyof typeof outlines; /** how far it turns on its way, degrees */ bend?: number; /** how much of each half is seen, 0 to 1 */ near?: number; far?: number; stalk?: number; veins?: number; hatch?: number; teeth?: number; r: Chance };

export function leaf({ x, y, angle, length, width, kind = "lance", bend = 14, near = 1, far = 0.72, stalk = 0, veins = 7, hatch = 3, teeth = 0, r }: LeafOptions): Mark[] {
  const steps = 24, wob = r.of(-5, 5), pts: Pt[] = [[x, y]], marks: Mark[] = [], from = angle - bend * 0.35;
  let cx = x, cy = y;
  if (stalk) { cx += Math.cos(rad(from)) * stalk; cy += Math.sin(rad(from)) * stalk; }
  const line: Way = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps, a = rad(from + bend * t + wob * Math.sin(t * 5));
    line.push({ p: [cx, cy], n: [-Math.sin(a), Math.cos(a)], a });
    cx += (Math.cos(a) * length) / steps; cy += (Math.sin(a) * length) / steps;
  }
  pts.push(line[0].p);
  /** A point of the blade: along it, and out to a side; before the stalk it goes on backwards, as the lobes of a heart do. */
  const at = (t: number, o: number): Pt => { if (t >= 0) return off(line, t, o); const s = line[0]; return [s.p[0] + Math.cos(s.a) * t * length + s.n[0] * o, s.p[1] + Math.sin(s.a) * t * length + s.n[1] * o]; };
  const shape = outlines[kind], wide = (t: number) => { let i = shape.findIndex((s) => s[0] > Math.max(0.001, t)); if (i < 1) i = kind === "heart" ? 6 : 1; const a = shape[i - 1], b = shape[i]; return mix(a[1], b[1], (t - a[0]) / (b[0] - a[0])); };
  const ripple = [r.of(0, 6), r.of(0, 6)], half = (side: 1 | -1) => width * (side > 0 ? near : far);
  const rim = (side: 1 | -1): Pt[] => {
    const h = half(side), base = shape.map(([t, w], i): Pt => at(t, side * h * w * (1 + 0.055 * Math.sin(ripple[side > 0 ? 0 : 1] + i * 2.1))));
    if (!teeth) return base;
    const out: Pt[] = [base[0]];
    for (let i = 1; i < teeth; i++) { const t = i / teeth, w = wide(t); out.push(at(t - 0.012, side * h * w * 0.93), at(t + 0.012, side * h * w * 1.06)); }
    out.push(base.at(-1)!);
    return out;
  };
  const a = rim(-1), b = rim(1), outline = teeth ? (() => { const all = [...a, ...[...b].reverse().slice(1)]; return `M${all.map(xy).join("L")}Z`; })() : closed(a, [...b].reverse().slice(1));
  const rib: Pt[] = [0, 0.2, 0.42, 0.64, 0.84, 1].map((t) => off(line, t, 0));
  if (stalk) marks.push({ k: "stalk", d: through([[x, y], ...rib.slice(0, 2)]) });
  const tone = ["", " t1", " t2"][Math.floor(r() * 3)];
  marks.push({ k: `leaf${tone}`, d: outline });
  // The half that is turned away from the light lies in its own shade.
  marks.push({ k: `dark${tone}`, d: teeth ? `M${b.map(xy).join("L")}${on([...rib].reverse())}Z` : poly(b, [...rib].reverse()) });
  let hatching = "", veining = "";
  for (const side of [-1, 1] as const) {
    const h = half(side); if (h < 1.5) continue;
    // Fine lines run out from the midrib the way the veins do, longer and closer on the dark half.
    if (hatch) for (let t = 0.05; t < 0.9; t += (hatch / length) * r.of(0.8, 1.25)) { const e = Math.min(0.985, t + 0.1), w = h * wide(e), reach = (side > 0 ? r.of(0.5, 0.96) : r.of(0.18, 0.5)) * w; if (reach > 1.4) hatching += `M${xy(at(t + 0.008, side * 0.05 * h))}Q${xy(at(t + 0.035, side * reach * 0.55))} ${xy(at(t + 0.1 * (reach / Math.max(1, w)), side * reach))}`; }
    for (let i = 0; i < veins; i++) { const t = 0.07 + (0.7 * i) / Math.max(1, veins - 1) + r.of(-0.012, 0.012), e = Math.min(0.97, t + 0.13), w = h * wide(e) * 0.93; veining += `M${xy(at(t, 0))}Q${xy(at(t + 0.045, side * w * 0.52))} ${xy(at(e, side * w))}`; }
  }
  if (hatching) marks.push({ k: "hatch", d: hatching });
  if (veining) marks.push({ k: "vein", d: veining });
  marks.push({ k: "rib", d: through(rib) }, { k: "edge", d: outline });
  return marks;
}

/* ── Stem and root ─────────────────────────────────────────────────── */
type Limb = { marks: Mark[]; way: Way; r: (u: number) => number };
/** `from` and `to` are half the width at its ends. A light side, a dark side, and lines that go round it. */
export function limb(pts: Pt[], from: number, to: number, r: Chance, { root = false, swell = 0, knots = 0 }: { root?: boolean; swell?: number; knots?: number } = {}): Limb {
  const w = way(pts, 40), n = 14, wob = Array.from({ length: n + 1 }, () => r.of(0.93, 1.07));
  const width = (u: number) => (mix(from, to, u) + swell * Math.sin(Math.PI * Math.min(1, u * 1.3) ** 0.75) * (1 - u) ** 0.6) * (1 + (knots ? 0.16 * Math.max(0, Math.cos(u * knots * Math.PI * 2)) ** 8 : 0));
  const us = Array.from({ length: n + 1 }, (_, i) => i / n), side = (k: number) => us.map((u, i) => off(w, u, k * width(u) * wob[i]));
  const L = side(-1), R = side(1), body = poly(L, [...R].reverse());
  const marks: Mark[] = [{ k: root ? "root" : "stem", d: body }, { k: root ? "rootdark" : "bark", d: poly(side(0.22), [...R].reverse()) }];
  const long = w.slice(1).reduce((s, q, i) => s + Math.hypot(q.p[0] - w[i].p[0], q.p[1] - w[i].p[1]), 0);
  let rings = "";
  const gap = root ? 3.1 : 2.6;
  for (let s = gap; s < long; s += gap * r.of(0.7, 1.35)) {
    const u = s / long, h = width(u); if (h < 1.1) continue;
    const a = r.of(-0.15, 0.35), dip = (h * 0.3) / long;
    rings += `M${xy(off(w, u, h * 0.97))}Q${xy(off(w, u + dip, h * mix(a, 1, 0.5)))} ${xy(off(w, u + dip * 0.6, h * a))}`;
    if (root && r() < 0.34) rings += `M${xy(off(w, u, -h * 0.96))}Q${xy(off(w, u + dip, -h * 0.6))} ${xy(off(w, u + dip * 0.6, -h * r.of(0.1, 0.45)))}`;
  }
  let grain = "";
  if (!root && from > 3) for (const k of [-0.45, -0.1]) { const a = r.of(0, 0.3), b = r.of(0.6, 0.95); grain += through([0, 0.25, 0.5, 0.75, 1].map((t) => { const u = mix(a, b, t); return off(w, u, k * width(u)); })); }
  if (rings) marks.push({ k: root ? "wrinkle" : "line", d: rings });
  if (grain) marks.push({ k: "line", d: grain });
  marks.push({ k: root ? "rootedge" : "edge", d: `${through(L)}${through(R)}` });
  return { marks, way: w, r: width };
}
/** A hair of a root that finds its own way down. */
export function hair(x: number, y: number, angle: number, length: number, r: Chance): string {
  const pts: Pt[] = [[x, y]]; let a = angle;
  for (let i = 0; i < 4; i++) { a += r.of(-26, 26) + (90 - a) * 0.12; x += (Math.cos(rad(a)) * length) / 4; y += (Math.sin(rad(a)) * length) / 4; pts.push([x, y]); }
  return through(pts);
}
/** A root with its hairs. */
export function root(pts: Pt[], from: number, to: number, r: Chance, { swell = 0, hairs = 8, reach = 34 } = {}): Mark[] {
  const l = limb(pts, from, to, r, { root: true, swell });
  let fine = "";
  for (let i = 0; i < hairs; i++) { const u = r.of(0.12, 0.98), s = spot(l.way, u), k = r() < 0.5 ? -1 : 1, deg = (s.a * 180) / Math.PI + k * r.of(28, 70), p = off(l.way, u, k * l.r(u) * 0.8), len = reach * r.of(0.5, 1.2); fine += hair(p[0], p[1], deg, len, r); if (r() < 0.45) fine += hair(p[0] + Math.cos(rad(deg)) * len * 0.35, p[1] + Math.sin(rad(deg)) * len * 0.35, deg + r.of(-50, 50), len * 0.5, r); }
  return [{ k: "hair", d: fine }, ...l.marks];
}

/* ── Fruits, flowers, sections ─────────────────────────────────────── */
/** A round fruit with a dark side and `ribs` seen from the side. */
export function fruit(x: number, y: number, size: number, r: Chance, { ribs = 6, tilt = 0, long = 1 } = {}): Mark[] {
  const c = Math.cos(rad(tilt)), s = Math.sin(rad(tilt)), at = (a: number, k = 1): Pt => { const px = Math.cos(a) * size * k, py = Math.sin(a) * size * k * long; return [x + px * c - py * s, y + px * s + py * c]; };
  const ring = Array.from({ length: 12 }, (_, i) => at((i / 12) * Math.PI * 2, r.of(0.97, 1.03)));
  const top = at(-Math.PI / 2, 0.86), end = at(Math.PI / 2, 0.93);
  let lines = "", hatch = "";
  for (let i = 0; i < ribs; i++) { const k = -0.8 + (1.6 * i) / Math.max(1, ribs - 1), m: Pt = [x + k * 1.25 * size * c, y + k * 1.25 * size * s]; lines += `M${xy(top)}Q${xy(m)} ${xy(end)}`; }
  for (let i = 0; i < size * 1.1; i++) { const a = mix(-0.7, 1.9, i / (size * 1.1)); hatch += `M${xy(at(a, 0.97))}L${xy(at(a + 0.09, r.of(0.55, 0.82)))}`; }
  const dark = [...Array.from({ length: 7 }, (_, i) => at(mix(-0.9, 2.1, i / 6))), ...Array.from({ length: 5 }, (_, i) => at(mix(1.75, -0.55, i / 4), 0.58))];
  return [{ k: "fruit", d: loop(ring) }, { k: "fruitdark", d: closed(dark, [dark[0]]) }, { k: "wrinkle", d: hatch }, ...(ribs ? [{ k: "wrinkle", d: lines }] : []), { k: "rootedge", d: loop(ring) }];
}

/** The papery calyx of Ashwagandha; with `open` it is torn and shows its berry. */
export function lantern(x: number, y: number, size: number, tilt: number, r: Chance, open = false): Mark[] {
  const c = Math.cos(rad(tilt)), s = Math.sin(rad(tilt)), at = (dx: number, dy: number): Pt => [x + (dx * c - dy * s) * size, y + (dx * s + dy * c) * size];
  const body = `M${xy(at(0, -1))}C${xy(at(0.95, -1.05))} ${xy(at(1.2, 0.35))} ${xy(at(0.12, 1.45))}L${xy(at(0, 1.2))}L${xy(at(-0.12, 1.5))}C${xy(at(-1.2, 0.35))} ${xy(at(-0.95, -1.05))} ${xy(at(0, -1))}Z`;
  const ribs = [-0.7, -0.34, 0.04, 0.4, 0.74].map((k) => `M${xy(at(0, -1))}C${xy(at(k * 1.2, -0.75))} ${xy(at(k * 1.25, 0.5))} ${xy(at(k * 0.1, 1.35))}`).join("");
  let net = "";
  for (let i = 0; i < 9; i++) { const v = -0.55 + i * 0.19, k = r.of(-0.6, 0.5); net += `M${xy(at(k, v))}L${xy(at(k + 0.22, v + r.of(-0.1, 0.14)))}`; }
  return [{ k: "calyx", d: body }, { k: "calyxdark", d: `M${xy(at(0.05, -1))}C${xy(at(0.95, -1.05))} ${xy(at(1.2, 0.35))} ${xy(at(0.12, 1.45))}C${xy(at(0.6, 0.4))} ${xy(at(0.5, -0.5))} ${xy(at(0.05, -1))}Z` },
    ...(open ? [{ k: "berry", d: closed(Array.from({ length: 9 }, (_, i): Pt => { const a = (i / 8) * Math.PI * 2; return at(Math.cos(a) * 0.52, 0.18 + Math.sin(a) * 0.52); })) }, { k: "shine", d: `M${xy(at(-0.26, 0))}Q${xy(at(-0.2, -0.16))} ${xy(at(-0.02, -0.2))}` }] : []),
    { k: "wrinkle", d: ribs + net }, { k: "rootedge", d: body }];
}

/** The two-lipped flower of Vasa: white, with purple lines on the lower lip. */
export function vasaFlower(x: number, y: number, size: number, angle: number, r: Chance): Mark[] {
  const c = Math.cos(rad(angle)), s = Math.sin(rad(angle)), at = (dx: number, dy: number): Pt => [x + (dx * c - dy * s) * size, y + (dx * s + dy * c) * size];
  const C = (...p: [number, number][]) => `C${p.map((q) => xy(at(...q))).join(" ")}`;
  const upper = `M${xy(at(0, -0.1))}${C([0.3, -0.5], [0.72, -0.86], [1.18, -0.74])}${C([1.36, -0.66], [1.3, -0.5], [1.14, -0.46])}${C([0.86, -0.44], [0.62, -0.2], [0.5, 0.04])}Z`;
  const lower = `M${xy(at(0, 0.08))}${C([0.28, 0.02], [0.46, 0], [0.56, 0.02])}${C([0.78, -0.14], [1.1, -0.1], [1.12, 0.1])}${C([1.4, 0.16], [1.42, 0.44], [1.16, 0.5])}${C([1.12, 0.78], [0.8, 0.8], [0.7, 0.56])}${C([0.46, 0.4], [0.24, 0.26], [0, 0.12])}Z`;
  const veins = [[1, 0.06], [1.1, 0.3], [0.86, 0.56], [1.02, 0.44]].map(([a, b]) => `M${xy(at(0.42, 0.14))}Q${xy(at(0.7, 0.14 + (b - 0.14) * 0.3))} ${xy(at(a, b))}`).join("");
  const cup = `M${xy(at(-0.06, -0.14))}L${xy(at(0.22, -0.2))}L${xy(at(0.12, 0))}L${xy(at(0.24, 0.12))}L${xy(at(-0.06, 0.16))}Z`;
  void r;
  return [{ k: "petal", d: upper }, { k: "petal", d: lower }, { k: "blush", d: veins }, { k: "line", d: `M${xy(at(0.5, -0.02))}Q${xy(at(0.9, -0.3))} ${xy(at(1.08, -0.56))}` }, { k: "rootedge", d: upper + lower }, { k: "leaf", d: cup }, { k: "edge", d: cup }];
}

/** A stem or root cut across: bark, wood with its rays, `rings` of growth, and `bundles` round the pith. */
export function section(x: number, y: number, size: number, r: Chance, { rings = 5, rays = 44, bundles = 0, bark = true } = {}): Mark[] {
  const wob = Array.from({ length: 16 }, () => r.of(0.975, 1.025)), ring = (k: number): Pt[] => Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, q = size * k * wob[i]; return [x + Math.cos(a) * q, y + Math.sin(a) * q]; });
  const marks: Mark[] = [];
  if (bark) marks.push({ k: "rootdark", d: loop(ring(1)) });
  marks.push({ k: "root", d: loop(ring(bark ? 0.9 : 1)) });
  let ray = "", dots = "";
  for (let i = 0; i < rays; i++) { const a = (i / rays) * Math.PI * 2 + r.of(-0.03, 0.03), p = r.of(0.2, 0.34), q = r.of(0.62, 0.88); ray += `M${xy([x + Math.cos(a) * size * p, y + Math.sin(a) * size * p])}L${xy([x + Math.cos(a) * size * q, y + Math.sin(a) * size * q])}`; }
  if (bark) for (let i = 0; i < size * 1.7; i++) { const a = (i / (size * 1.7)) * Math.PI * 2; ray += `M${xy([x + Math.cos(a) * size * 0.92, y + Math.sin(a) * size * 0.92])}L${xy([x + Math.cos(a + 0.05) * size * 0.985, y + Math.sin(a + 0.05) * size * 0.985])}`; }
  for (let i = 0; i < size * 0.7; i++) { const a = r.of(0, 6.283), p = Math.sqrt(r()) * size * 0.17, q = size * 0.014 + 0.5; const cx = x + Math.cos(a) * p, cy = y + Math.sin(a) * p; dots += `M${xy([cx - q, cy])}a${f1(q)} ${f1(q)} 0 1 0 ${f1(q * 2)} 0a${f1(q)} ${f1(q)} 0 1 0 ${f1(-q * 2)} 0`; }
  marks.push({ k: "wrinkle", d: ray + dots });
  for (let i = 1; i <= rings; i++) marks.push({ k: "wrinkle", d: loop(ring(0.2 + (0.7 * i) / rings)) });
  for (let i = 0; i < bundles; i++) {
    const a = (i / bundles) * Math.PI * 2 - Math.PI / 2, c = Math.cos(a), s = Math.sin(a), q = size * 0.55, w = Math.min(size * 0.13, (Math.PI * q) / bundles * 0.74), at = (o: number, t: number): Pt => [x + c * (q + o) - s * t, y + s * (q + o) + c * t];
    marks.push({ k: "leaf", d: closed([at(-w * 1.5, 0), at(-w * 0.5, w * 0.72), at(w * 0.8, w), at(w * 1.6, 0), at(w * 0.8, -w), at(-w * 0.5, -w * 0.72), at(-w * 1.5, 0)]) }, { k: "edge", d: closed([at(-w * 1.5, 0), at(-w * 0.5, w * 0.72), at(w * 0.8, w), at(w * 1.6, 0), at(w * 0.8, -w), at(-w * 0.5, -w * 0.72), at(-w * 1.5, 0)]) + `M${xy(at(w * 0.5, -w * 0.86))}Q${xy(at(w * 0.2, 0))} ${xy(at(w * 0.5, w * 0.86))}` });
  }
  marks.push({ k: "rootedge", d: loop(ring(1)) + (bark ? loop(ring(0.9)) : "") });
  return marks;
}
export { rad, way, spot, off, mix, xy, closed, poly, type Chance, type Way };

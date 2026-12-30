/**
 * What the School of Law's laurel is on the other pages: one emblem for each school, open in the middle for a grade or a rank.
 * All are drawn in a square of 120 round its middle, in `currentColor`.
 */
const TURN = 2 * Math.PI;
const n = (x: number) => +x.toFixed(2);
const at = (deg: number, r: number) => { const a = (deg / 360) * TURN; return `${n(60 + r * Math.cos(a))} ${n(60 + r * Math.sin(a))}`; };
const each = <T>(count: number, draw: (i: number) => T) => Array.from({ length: count }, (_, i) => draw(i));

/** Design: a badge with a scalloped edge, sewn on with running stitch. */
const design = () => {
  const edge = each(24, (i) => `${i ? "" : `M${at(0, 52)}`}A7.4 7.4 0 0 1 ${at((i + 1) * 15, 52)}`).join("");
  return `<path d="${edge}Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="7.4 4.64"/>`;
};
/** Business: columns that grow all the way round. */
const business = () => {
  const count = 41;
  return `<path d="${each(count, (i) => { const a = 120 + (300 * i) / (count - 1); return `M${at(a, 41)}L${at(a, 44.5 + 13 * (i / (count - 1)) ** 1.35)}`; }).join("")}" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <path d="M${at(120, 37)}A37 37 0 1 1 ${at(60, 37)}" fill="none" stroke="currentColor" stroke-width="1"/>`;
};
/** Pharmacy: a benzene ring with its six atoms, lying on a side: that leaves the middle wide enough for a rank. */
const pharmacy = () => {
  const ring = (r: number) => `M${each(6, (i) => at(i * 60, r)).join("L")}Z`;
  const inner = [0, 2, 4].map((i) => { const p = (t: number) => { const [ax, ay] = at(i * 60, 42).split(" ").map(Number), [bx, by] = at(60 + i * 60, 42).split(" ").map(Number); return `${n(ax + (bx - ax) * t)} ${n(ay + (by - ay) * t)}`; }; return `M${p(0.12)}L${p(0.88)}`; }).join("");
  return `<path d="${ring(49)}" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="${inner}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    ${each(6, (i) => { const [x, y] = at(i * 60, 49).split(" "); return `<circle cx="${x}" cy="${y}" r="${i % 2 ? 5 : 7.5}" fill="currentColor"/>`; }).join("")}`;
};
/** Ayurveda: two sprigs of pointed leaves with their midribs. */
const ayurveda = () => {
  const leaf = (deg: number, r: number, turn: number, size: number) => `<g transform="translate(${at(deg, r)}) rotate(${n(turn)}) scale(${size})"><path d="M0 0C4-6.500 13-6.500 20 0 13 6 4 5.500 0 0Z" fill="currentColor"/></g>`;
  const side = each(9, (i) => { const a = 98 + i * 17.5, s = 1 - i * 0.035; return leaf(a, 45, a + 62, s * 0.82) + leaf(a + 7, 44, a + 122, s * 0.72); }).join("") + leaf(258, 44.5, 356, 0.75);
  const stem = `<path d="M${at(84, 46)}A45 45 0 0 1 ${at(258, 44.5)}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`;
  return `<g>${stem}${side}</g><g transform="matrix(-1 0 0 1 120 0)">${stem}${side}</g>`;
};
/** Medicine: a ring that a heartbeat runs through. */
const medicine = () => `<path d="M${at(118, 48)}A48 48 0 1 1 ${at(62, 48)}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  <path d="M${at(136, 41)}A41 41 0 1 1 ${at(44, 41)}" fill="none" stroke="currentColor" stroke-width="1" opacity=".6"/>
  <path d="M${at(118, 48)}H46l4-7 5 7h2l4.500-15 6 25 4.500-13 2.500 3H82.530" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
/** Naturopathy: an open lotus seen from above. */
const naturopathy = () => {
  const petal = (deg: number, from: number, to: number, wide: number) => { const m = from + (to - from) * 0.55; return `M${at(deg, from)}C${at(deg - wide, m)} ${at(deg - wide * 0.55, to - 3)} ${at(deg, to)}C${at(deg + wide * 0.55, to - 3)} ${at(deg + wide, m)} ${at(deg, from)}Z`; };
  return `<path d="${each(12, (i) => petal(i * 30 + 15, 40, 59, 13)).join("")}" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="${each(12, (i) => petal(i * 30, 38, 54, 13)).join("")}" fill="currentColor"/>`;
};
export const emblems = { design: design(), business: business(), pharmacy: pharmacy(), ayurveda: ayurveda(), medicine: medicine(), naturopathy: naturopathy() };
/** A cut diamond, for the rating of that name. */
export const gem = `<path d="M34 28H86L104 50 60 98 16 50ZM16 50H104M34 28 42 50 60 98 78 50 86 28M42 50 60 28 78 50" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/>`;

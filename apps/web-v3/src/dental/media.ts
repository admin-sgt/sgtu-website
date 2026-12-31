/** The photographs of the inner pages, by file name. Kept at the size the official website has them, never larger. */
const files = import.meta.glob<{ default: ImageMetadata }>("../media/dental/inner/*", { eager: true });
export const inner = (name: string): ImageMetadata => {
  const hit = files[`../media/dental/inner/${name}`];
  if (!hit) throw new Error(`dental: missing photograph ${name}`);
  return hit.default;
};
export type Shot = { src: ImageMetadata; alt: string; cap?: string; note?: string };
type Raw = { src: string; alt: string; cap?: string | null; note?: string | null };
export const shot = (r: Raw): Shot => ({ src: inner(r.src), alt: r.alt, cap: r.cap || undefined, note: r.note || undefined });

/** What a page of a department, a centre or a story is made of. */
export type Item =
  | { t: "p"; x: string }
  | { t: "h"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "figs"; items: Raw[] }
  | { t: "docs"; items: { x: string; d?: string | null; href: string }[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "qa"; items: { q: string; a: string[] }[] }
  /** names and their numbers */
  | { t: "tally"; items: string[][] };
export type Section = { h: string; items: Item[] };

/** About how tall a section is as a card half the page wide, in pixels. Measured on the page itself. */
const lines = (x: string, per: number) => Math.max(1, Math.ceil(x.length / per));
export const weigh = (s: Section) => 64 + (s.h ? (s.h.length > 56 ? 69 : 41) : 0) + s.items.reduce((n, i) => {
  if (i.t === "p" || i.t === "h") return n + 27 * lines(i.x, 75) + 13;
  if (i.t === "ul") return n + i.items.reduce((m, x) => m + 6 + 24 * lines(x, 72), 13);
  if (i.t === "figs") {
    const all = i.items.map((f) => { const p = inner(f.src), w = Math.min(p.width, 620); return { w, h: (w / p.width) * p.height + 24 + (f.cap ? 34 : 0) }; });
    return n + (all.every((f) => f.w < 305) ? Math.max(...all.map((f) => f.h)) * Math.ceil(all.length / 2) : all.reduce((t, f) => t + f.h, 0));
  }
  if (i.t === "docs") return n + Math.ceil(i.items.length / 2) * 60 + 13;
  if (i.t === "tally") return n + i.items.reduce((m, [x]) => m + 6 + 27 * lines(x, 58), 13);
  return n + 300;
}, 0);

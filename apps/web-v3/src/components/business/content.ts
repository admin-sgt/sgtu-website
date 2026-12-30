/**
 * What the page's parts share. The words stay in data/schools/business.ts and
 * data/programmes.ts (or the CMS); nothing here adds to them.
 */
import type { ImageMetadata } from "astro";
import { levels, programmes, type Programme } from "@/data/programmes";
import { titleHtml } from "@/data/schools/format";
import type { Photo } from "@/data/schools/types";
import { live } from "@/data/site";

/** Keeps a range of figures ("2013-14", "50-55%") on one line. The words are untouched. */
export const keep = (s: string) => titleHtml(s.replace(/\*/g, "\u2217")).replace(/\u2217/g, "*").replace(/\d+-\d+%?/g, '<span class="nb">$&</span>');

/* ── Photographs ───────────────────────────────────────────────────── */
/**
 * The content file points at the live site for most of the school's photos. The
 * same files, untouched, are kept in media/schools/business (the faculty in a folder
 * of their own) so they can be served in the right size for each screen. Only a space
 * in a name becomes a hyphen. A photo that is not among them loads from its own
 * address, as before.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(["../../media/schools/business/*.{webp,jpg}", "../../media/schools/business/faculty/*.{webp,jpg,jpeg}"], { eager: true });
const kept = new Map(Object.entries(files).map(([path, file]) => [path.split("/").pop()!, file.default]));
const nameOf = (photo: Photo) => (typeof photo.src === "string" ? decodeURIComponent(photo.src.split("/").pop()!).replaceAll(" ", "-") : "");
export const local = (photo: Photo): Photo => ({ ...photo, src: kept.get(nameOf(photo)) ?? photo.src });
/** A photo's file name without its ending, by which the stylesheet knows where to look in it: cm-event7. */
export const fileOf = (photo: Photo) => (typeof photo.src === "string" ? nameOf(photo) : photo.src.src.split("/").pop()!).split(".")[0];
/** The same photograph with its background taken out and nothing else changed, where there is one: dean-cm.jpg, dean-cm.cutout.webp. */
export const cutout = (photo?: Photo) => photo && kept.get(nameOf(photo).replace(/\.\w+$/, ".cutout.webp"));

/* ── Programmes, each with a chair ─────────────────────────────────── */
export type Seat = Programme & { title: string; row: string; seat: number };

/** The school's programmes level by level. Every programme has a chair, numbered in the order of the list. */
export function taught(schools: string[]) {
  const mine = programmes.filter((p) => schools.includes(p.school));
  const key = (p: Programme) => `${p.level}|${p.subject}`;
  /** Where two programmes share a subject, the full title tells them apart. */
  const shared = new Set(mine.map(key).filter((k, i, all) => all.indexOf(k) !== i));
  let seat = 0;
  return levels
    .map((l) => ({
      ...l,
      items: mine.filter((p) => p.level === l.id).map((p): Seat => ({
        ...p, title: shared.has(key(p)) ? p.name : p.subject, href: p.href.startsWith("http") ? p.href : live(p.href), row: `p-${p.id}`, seat: seat++,
      })),
    }))
    .filter((l) => l.items.length);
}

/** The chair that is offered first: in the row nearest you, just right of the middle. */
export const firstSeat = (seats: number) => Math.min(seats - 1, Math.floor(seats / 2) + Math.floor(seats / 4));

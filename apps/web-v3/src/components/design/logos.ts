/**
 * Logos of the companies where students have been placed or trained, one file each in
 * media/schools/design/logos, named after it ("Richa Global" is richa-global.svg).
 * A company without a file is set in type, so a name is never lost: to add a logo,
 * add the file.
 *
 * Sources, 28 Dec 2026. The school's own placements page: Inditex, Reliance Ritu
 * Kumar, Newtimes Group, Flixstock, Navugam. The company's own website: Biba,
 * Asmara, Richa Global, PDS, Dhruv Kapoor. Wikimedia Commons: Zara.
 */
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/design/logos/*.{svg,webp}", { eager: true });
const bySlug = new Map(Object.entries(files).map(([path, f]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), f.default]));

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export const logoFor = (name: string) => bySlug.get(slug(name));

/** News, events and blog posts, from the faculty's pages on sgtuniversity.ac.in. Only spelling, spacing and grammar are corrected. */
import data from "./stories.json";

export type Block = { p?: string; h?: string; n?: number; ul?: string[]; link?: string; text?: string };
export type Photo = { src: string; alt: string };
export type Story = { slug: string; title: string; date: string; summary: string; photo: Photo; gallery: Photo[]; blocks: Block[] };
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const at = (base: string) => (s: Story) => ({ ...s, href: `${base}/${s.slug}`, when: day.format(new Date(s.date)) });

export const news = (data.news as Story[]).map(at("/agri/news-and-events"));
export const blogs = (data.blogs as Story[]).map(at("/agri/blogs"));
export type Dated = (typeof news)[number];

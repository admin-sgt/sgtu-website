/** The shape of a school's news stories. Each school keeps its own stories, photographs and design. */
import type { ImageMetadata } from "astro";

export type Photo = { src: ImageMetadata; alt: string; /** An announcement: shown whole, never cropped. */ poster?: boolean };
/** A paragraph, a heading or a list. */
export type Block = string | { h: string } | { ul: string[] };
export type Story = {
  slug: string; title: string; /** The day it happened or, where the site does not say, the day it was posted. */ date: string;
  topic: string; summary: string; photo?: Photo; gallery?: Photo[]; text: Block[]; lang?: "hi";
};

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Newest first, each with its address and its date in words. */
export const dated = (base: string, stories: Story[]) =>
  stories.map((s) => ({ ...s, href: `${base}/${s.slug}`, when: day.format(new Date(s.date)) })).sort((a, b) => b.date.localeCompare(a.date));
export type Dated = ReturnType<typeof dated>[number];

export const byYear = (stories: Dated[]) =>
  [...new Set(stories.map((s) => s.date.slice(0, 4)))].map((year) => ({ year, items: stories.filter((s) => s.date.startsWith(year)) }));

/** For search results, which cut a description off at about 160 characters. */
export const short = (text: string) => (text.length > 158 ? `${text.slice(0, 155).replace(/\s+\S*$/, "")}…` : text);

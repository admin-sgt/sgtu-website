/**
 * The school microsite content model.
 *
 * Every faculty microsite (law.sgtuniversity.ac.in, engineering…, business…)
 * is one `School`: a fixed identity (name, hero, contacts) plus an ordered
 * list of `sections`. Each section is one self-contained block of the story,
 * the way Aalto, LSE and Imperial build school pages from repeating "lifts".
 *
 * Why blocks: a school coordinator edits, reorders, adds or hides a block
 * without touching the others or the code. The shapes below map one-to-one
 * to a Strapi dynamic zone (one component per `kind`), so the same content
 * can come from these files or from the CMS (src/lib/cms.ts) without changing a page.
 *
 * House rules for coordinators (also in data/schools/README.md):
 * - Every number carries its year in `note` or `asOf`.
 * - Keep `text` to two or three sentences; link out for the rest.
 * - Photos: landscape, people doing something, no posed group shots.
 */
import type { ImageMetadata } from "astro";

export type Hue = "cyan" | "magenta" | "mint" | "purple" | "gold" | "sky" | "sweet" | "blue";
export type Link = { label: string; href: string };
/**
 * A bundled photo (src/media), a URL on sgtuniversity.ac.in, or a CMS image.
 * CMS images carry their size, so they are optimised like bundled ones.
 */
export type Photo = { src: ImageMetadata | string; alt: string; width?: number; height?: number };

export type Stat = { value: string; label: string; note?: string };

/** Fields every block shares. */
type BlockBase = {
  /** Anchor id, unique on the page: "study", "research". */
  id: string;
  /** Label in the school's sticky menu. Leave out to keep the block off the menu. */
  nav?: string;
  /** Hide without deleting (a block waiting for sign-off). */
  hidden?: boolean;
  hue?: Hue;
  /** Background: "muted" (light grey) or "tint" (the school's colour, faint). Defaults by kind. */
  surface?: "plain" | "muted" | "tint";
  kicker?: string;
  /** Section title. Wrap one word in *asterisks* to set it in the accent colour. */
  title: string;
  text?: string;
};

/** Who we are: a short story, a photo and the numbers that prove it. */
export type IntroBlock = BlockBase & {
  kind: "intro";
  paragraphs: string[];
  stats: Stat[];
  photo?: Photo;
  /** Approvals and memberships, shown as small badges: "BCI approved". */
  badges?: string[];
};

/** The programmes the school offers, pulled from data/programmes.ts. */
export type ProgrammesBlock = BlockBase & {
  kind: "programmes";
  /** Faculty slug(s) in data/programmes.ts to list. */
  schools: string[];
  /** Short notes per level shown above the cards: { ug: "…" }. */
  levelNotes?: Partial<Record<"ug" | "pg" | "phd" | "short", string>>;
  links?: Link[];
};

/** A chapter of the story: photo on one side, text on the other. Several in a row alternate. */
export type ChapterItem = {
  kicker?: string;
  title: string;
  text: string;
  points?: string[];
  photo: Photo;
  link?: Link;
  hue?: Hue;
};
export type ChaptersBlock = BlockBase & { kind: "chapters"; items: ChapterItem[] };

/** A grid of cards: centres, labs, clubs, research themes. `more` is further photos of the same thing, shown on /business only. */
export type CardItem = { icon?: string; title: string; text: string; meta?: string; href?: string; hue?: Hue; photo?: Photo; more?: Photo[] };
export type CardsBlock = BlockBase & { kind: "cards"; items: CardItem[]; links?: Link[]; layout?: "grid" | "compact" };

/** The dean's (or director's) message, as a quote. */
export type LeaderBlock = BlockBase & {
  kind: "leader";
  name: string;
  role: string;
  photo?: Photo;
  quote: string;
  /** Two or three short paragraphs from the message. */
  paragraphs?: string[];
  link?: Link;
};

/** Faculty members to meet, plus a link to the full directory. */
export type Person = { name: string; role: string; area?: string; photo?: Photo; href?: string };
export type PeopleBlock = BlockBase & { kind: "people"; people: Person[]; stats?: Stat[]; links?: Link[] };

/** Careers: figures, recruiters' names, alumni and links. */
export type CareersBlock = BlockBase & {
  kind: "careers";
  stats?: Stat[];
  /** Recruiter names exactly as in data/recruiters.ts get logos; the rest show as text. */
  recruiters?: string[];
  alumni?: { name: string; role: string; org: string; batch?: string; photo?: Photo }[];
  links?: Link[];
};

/** A bundled logo, a URL on sgtuniversity.ac.in, or a CMS image with its size (optimised like a bundled one). */
export type Logo = ImageMetadata | string | { src: string; width: number; height: number };

/** Partners, approvals and memberships: names with an optional logo. */
export type PartnersBlock = BlockBase & {
  kind: "partners";
  groups: { title: string; items: { name: string; logo?: Logo; note?: string }[] }[];
  links?: Link[];
};

/** Latest news and events. Dated; the oldest drop off as new ones are added. */
export type NewsItem = { title: string; date: string; tag: "News" | "Event" | "Achievement" | "Research"; href: string; photo?: Photo };
export type NewsBlock = BlockBase & { kind: "news"; items: NewsItem[]; links?: Link[] };

/** Questions applicants ask. */
export type FaqBlock = BlockBase & { kind: "faq"; items: { q: string; a: string }[] };

export type Block =
  | IntroBlock | ProgrammesBlock | ChaptersBlock | CardsBlock | LeaderBlock
  | PeopleBlock | CareersBlock | PartnersBlock | NewsBlock | FaqBlock;

export type School = {
  /** Path segment in this app, and the subdomain later: "law" → law.sgtuniversity.ac.in. */
  slug: string;
  /** "Faculty of Law". */
  name: string;
  /** Short name for the menu and lockup: "Law". */
  shortName: string;
  /** Path of the current page on sgtuniversity.ac.in, for links we haven't rebuilt. */
  legacyPath: string;
  hue: Hue;
  hero: {
    /** One line, a promise. Wrap one word in *asterisks* for italic. */
    title: string;
    text: string;
    photo: Photo;
    /** Badges under the title: "BCI approved", "Est. 2013". */
    badges?: string[];
  };
  sections: Block[];
  contact: {
    /** Heading for the closing band: "Talk to the School of Law". */
    title: string;
    text: string;
    email?: string;
    phone?: string;
    phoneHref?: string;
    place: string;
    /** Who looks after this microsite: shown in the footer band. */
    coordinator?: string;
  };
  /** When the content was last checked against the source, "9 Dec 2026". */
  updated: string;
  seo: { title: string; description: string };
};

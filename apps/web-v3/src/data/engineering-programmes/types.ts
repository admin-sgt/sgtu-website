/**
 * Content model for a School of Engineering programme detail page
 * (/engineering/programmes/<slug>). One typed object per programme lives in a
 * sibling file (e.g. `b-tech-in-computer-science-and-engineering.ts`) and is
 * collected in `index.ts`. The `[slug].astro` template renders these fields in
 * the engineering microsite's dark theme.
 *
 * Content source: the live programme page on sgtuniversity.ac.in
 * (/engineering/programmes/<slug>). Keep prose faithful to the source; reword
 * only for clarity. Leave an optional field out when the source has nothing for
 * it — the template hides empty sections.
 */
import type { ImageMetadata } from "astro";

export type LevelLabel = "Undergraduate" | "Postgraduate" | "Doctorate";

export type Faq = { q: string; a: string };

export type ProgrammeDetail = {
  /** URL slug — matches the last segment of the live page and the engineering
   *  page's "View programme" link, e.g. "b-tech-in-computer-science-and-engineering". */
  slug: string;
  /** Degree/award, abbreviated: "B.Tech.", "M.Tech.", "BCA", "MCA", "Ph.D.". */
  degree: string;
  /** What you study: "Computer Science & Engineering". */
  subject: string;
  /** Full published title. */
  name: string;
  level: LevelLabel;
  /** Study level pill colour key — drives the hero accent. */
  hue: "cyan" | "magenta" | "gold" | "mint";

  /** Quick facts shown in the hero strip. */
  duration: string;
  /** e.g. "Full-time, on-campus". */
  mode?: string;
  /** e.g. "Open for 2026-27". */
  intake?: string;
  /** Annual fee as published, e.g. "₹2,50,000 / year". */
  fees?: string;
  /** Per-semester fee, when the source breaks it down. */
  feePerSemester?: string;
  /** Fee concessions / waivers beyond the headline scholarship. */
  concessions?: string[];

  /** Hero photo (import an image from @/media in the data file). */
  photo?: ImageMetadata;
  photoAlt?: string;
  /** Which part of the photo to keep in frame when it crops. */
  photoFocus?: "left" | "centre" | "right";

  /** 1-2 sentence hero lead. */
  tagline: string;
  /** Overview paragraphs (full sentences). */
  overview: string[];
  /** Eligibility paragraphs/points. */
  eligibility?: string[];
  /** Scholarship note, if the source has one. */
  scholarships?: string;

  /** Heading for the study section, e.g. "What you'll study". */
  studyTitle?: string;
  /** Core subjects / areas studied — rendered as the study grid. */
  subjects?: string[];
  /** Total credits, when published. */
  credits?: string;
  /** A short note under the study grid (e.g. electives, specialisation minors). */
  studyNote?: { title: string; text: string };

  /** Programme / learning outcomes. */
  outcomes?: string[];
  /** Specialisations or minors offered. */
  specialisations?: string[];
  /** Curriculum highlights — key subjects, labs, or a short per-year note. */
  curriculum?: string[];
  /** Step-by-step how to apply. */
  applySteps?: string[];
  /** Career pathways / roles. */
  careers?: string[];
  /** Named industry/academic partners, if any. */
  partners?: string[];

  faqs?: Faq[];

  /** Resource links from the source (brochure, syllabus, exam scheme). */
  brochureUrl?: string;
  syllabusUrl?: string;
};

export const APPLY_URL =
  "https://admission.sgtuniversity.ac.in/?utm_source=Website&utm_medium=Website_Apply_Now&utm_campaign=Direct_Portal_Registration";

/** Hue → accent colour, matching the engineering theme's level palette. */
export const hueColor: Record<ProgrammeDetail["hue"], string> = {
  cyan: "#6fa0ff",
  magenta: "#ff8fc4",
  gold: "#f0c75e",
  mint: "#45dca0",
};

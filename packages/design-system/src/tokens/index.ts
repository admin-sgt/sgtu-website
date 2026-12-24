/**
 * Token values for TypeScript: site registries, the style guide, and any
 * script that needs the same numbers as the CSS. Colours come from palette.ts;
 * the rest mirrors core.css (keep the two in step).
 */
export * from "./palette.ts";

/** Min-width breakpoints, in rem (16 px). Same as the comment in core.css. */
export const breakpoints = { sm: 30, md: 48, lg: 64, xl: 80, "2xl": 90 } as const;

/** Surfaces: data-surface values. */
export const surfaces = ["light", "muted", "tint", "brand", "deep", "ink"] as const;
export type Surface = (typeof surfaces)[number];

/**
 * Kinds of site in the platform. Each kind has a default accent and lockup
 * rule; a single site can override the accent in its registry entry.
 */
export const siteKinds = {
  university: { label: "University", defaultAccent: "cyan", lockup: "logo" },
  school: { label: "School / Faculty", defaultAccent: "sky", lockup: "stacked-name" },
  centre: { label: "Centre of Excellence", defaultAccent: "purple", lockup: "stacked-name" },
  department: { label: "Department", defaultAccent: "sky", lockup: "stacked-name" },
  club: { label: "Club / Society", defaultAccent: "coral", lockup: "stacked-name" },
  office: { label: "Office / Cell", defaultAccent: "marine", lockup: "stacked-name" },
} as const;
export type SiteKind = keyof typeof siteKinds;

/** Type scale, for documentation. Sizes in px at 390 → 1440 px viewports. */
export const typeScale = [
  { token: "--text-statement", role: "Statement numerals, section dividers", family: "Fraunces Light", min: 56, max: 144 },
  { token: "--text-display", role: "Hero headline", family: "Fraunces Light", min: 48, max: 96 },
  { token: "--text-h1", role: "Page title (H1)", family: "Fraunces Light", min: 40, max: 72 },
  { token: "--text-h2", role: "Section title (H2)", family: "Fraunces Light", min: 34, max: 48 },
  { token: "--text-h3", role: "Sub-section title (H3)", family: "Fraunces Light", min: 28, max: 36 },
  { token: "--text-h4", role: "Article / block heading (H4)", family: "Fraunces Regular", min: 22, max: 24 },
  { token: "--text-h5", role: "Card title (H5)", family: "Fraunces Regular", min: 19, max: 21 },
  { token: "--text-h6", role: "Small heading, labels (H6)", family: "Inter Semibold", min: 18, max: 18 },
  { token: "--text-lead", role: "Lead paragraph", family: "Inter Regular", min: 18, max: 21 },
  { token: "--text-body", role: "Body copy", family: "Inter Regular", min: 16, max: 17 },
  { token: "--text-sm", role: "Secondary text, UI labels, eyebrows", family: "Inter", min: 14, max: 14 },
  { token: "--text-caption", role: "Captions, metadata, legal", family: "Inter", min: 13, max: 13 },
] as const;

export const spaceScale = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32] as const;

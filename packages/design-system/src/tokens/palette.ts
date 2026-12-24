/**
 * Brand colours, exactly as specified in the SGTU Brand Book v1 (Nov 2026),
 * pages 21–22. This file is the source of truth for every colour token:
 * `pnpm tokens` turns it into src/tokens/generated/colors.css.
 *
 * Do not add colours here that are not in the brand book. UI-only values
 * (neutrals, text-safe shades) are derived from these in scripts/build-tokens.ts.
 */

export type Swatch = {
  /** Token name, used as --color-{token}. */
  token: string;
  /** Name as printed in the brand book. */
  name: string;
  hex: string;
  cmyk?: string;
  pantone?: string;
};

/** Primary palette (brand book p21). Target proportion 60 / 20 / 10 / 10. */
export const primary: Swatch[] = [
  { token: "blue", name: "SGTU Blue", hex: "#0063a8", cmyk: "100 41 0 34", pantone: "P 106-8 C" },
  { token: "deep-blue", name: "SGTU Deep Blue", hex: "#004e77", cmyk: "100 34 0 53", pantone: "P 111-8 C" },
  { token: "cyan", name: "SGTU Cyan", hex: "#00aeef", cmyk: "100 27 0 6", pantone: "P Cyan C" },
  { token: "ink", name: "Almost Black", hex: "#000e16", cmyk: "100 36 0 91" },
  { token: "white", name: "White", hex: "#ffffff", cmyk: "0 0 0 0" },
];

/**
 * Secondary palette (brand book p22). For schools, centres and other bodies of
 * the University, data visualisation and illustration. Never replaces SGTU Blue.
 */
export const secondary: Swatch[] = [
  { token: "mint", name: "Mint", hex: "#48d597", cmyk: "66 0 29 16", pantone: "2412 C" },
  { token: "pesto", name: "Pesto", hex: "#b9efa3", cmyk: "23 0 32 6", pantone: "916 C" },
  { token: "gold", name: "Gold", hex: "#fdda24", cmyk: "0 14 86 1", pantone: "115 C" },
  { token: "coral", name: "Coral", hex: "#ffaa52", cmyk: "0 33 68 0", pantone: "804 U" },
  { token: "sweet", name: "Sweet", hex: "#ef426f", cmyk: "0 72 54 6", pantone: "191 C" },
  { token: "pink", name: "Pink", hex: "#ff92da", cmyk: "0 43 15 0", pantone: "913 C" },
  { token: "magenta", name: "Magenta", hex: "#db3eb1", cmyk: "0 72 19 14", pantone: "239 C" },
  { token: "purple", name: "Purple", hex: "#9678d3", cmyk: "29 43 0 17", pantone: "2655 C" },
  { token: "sky", name: "Sky", hex: "#00a9ce", cmyk: "100 18 0 19", pantone: "312 C" },
  { token: "marine", name: "Marine", hex: "#6bd9de", cmyk: "52 2 0 13", pantone: "318 U" },
];

/**
 * Tint steps from the brand book (p22): each secondary colour is shown at
 * 90 %, 70 %, 40 % and 10 % strength over white. Token: --color-{token}-{step}.
 */
export const tintSteps = [90, 70, 40, 10] as const;

/** Colours that can be a microsite accent: SGTU Cyan (the default) plus the secondary palette. */
export const accentTokens = ["cyan", ...secondary.map((s) => s.token)] as const;
export type Accent = (typeof accentTokens)[number];

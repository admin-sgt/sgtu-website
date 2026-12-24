/** Small colour helpers shared by the token build and the style guide. sRGB only. */

export type RGB = [number, number, number];

export function hexToRgb(hex: string): RGB {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)) as RGB;
}

export function rgbToHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("");
}

/** Mix `a` toward `b`; `amount` 0 returns a, 1 returns b. */
export function mix(a: string, b: string, amount: number): string {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A.map((v, i) => v + (B[i] - v) * amount) as RGB);
}

/** A tint at `strength` % of the colour over white (brand book tint rule). */
export function tint(hex: string, strength: number): string {
  return mix("#ffffff", hex, strength / 100);
}

export function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2.x contrast ratio. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Darken (toward `toward`) in 1 % steps until the colour reaches `ratio`
 * against every background in `against`. Returns the first passing shade.
 */
export function shadeFor(hex: string, against: string[], ratio = 4.5, toward = "#000e16"): string {
  for (let i = 0; i <= 100; i++) {
    const c = mix(hex, toward, i / 100);
    if (against.every((bg) => contrast(c, bg) >= ratio)) return c;
  }
  return toward;
}

/** Whichever of the candidates reads best on `bg`. */
export function bestInk(bg: string, candidates = ["#000e16", "#ffffff"]): string {
  return candidates.reduce((best, c) => (contrast(c, bg) > contrast(best, bg) ? c : best));
}

/** WCAG level for a ratio: normal text needs 4.5, large text and UI parts 3. */
export function wcagLevel(ratio: number): "AAA" | "AA" | "AA Large" | "Fail" {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Fail";
}

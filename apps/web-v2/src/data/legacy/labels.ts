import type { Level } from "./types";

export const levelLabel: Record<Level, string> = {
  UG: "Undergraduate",
  PG: "Postgraduate",
  PhD: "Doctoral",
  Diploma: "Diploma",
  Certificate: "Certificate",
};

/** Split "Label: text" list items so the label can be set in bold. */
export function splitLabel(item: string): { label: string | null; text: string } {
  const m = item.match(/^([^:]{2,40}):\s+(.+)$/);
  return m ? { label: m[1], text: m[2] } : { label: null, text: item };
}

/** "₹2,50,000" -> 250000 */
export function rupeesToNumber(amount: string) {
  return Number(amount.replace(/[^\d]/g, ""));
}

export function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

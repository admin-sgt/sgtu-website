/** What a list in a story holds, so that it can be set to suit. */
const person = /^(Dr|Mr|Ms|Mrs|Prof|Er)\.? [^,]+, /;
const named = /^([^:–]{3,60}?)(?:: | – )(.+)$/;
export type Shape = "people" | "named" | "terms" | "lines";
export const shapeOf = (items: string[]): Shape =>
  items.every((t) => person.test(t)) ? "people"
  : items.every((t) => named.test(t)) ? "named"
  : items.length > 4 && items.every((t) => t.length < 72) ? "terms" : "lines";
export const split = (t: string, shape: Shape): [string, string] => {
  if (shape === "people") { const i = t.indexOf(", "); return [t.slice(0, i), t.slice(i + 2)]; }
  const m = t.match(named)!;
  return [m[1], m[2]];
};

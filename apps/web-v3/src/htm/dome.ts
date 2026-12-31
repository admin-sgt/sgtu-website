/** The outline of the cloche, as a path in a 1 by 1 box, so a photograph under it is exactly covered (the same curve as in scripts/htm-cloche.ts). */
export const dome = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return `${x.toFixed(3)} ${(1 - (1 - Math.abs(2 * x - 1) ** 2.35) ** (1 / 2.35)).toFixed(4)}`; }).join("L");


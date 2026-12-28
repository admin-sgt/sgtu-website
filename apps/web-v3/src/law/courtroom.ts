/**
 * The moot court photograph, used by the hero and again by the courtroom walk. Both take
 * the same files, and upright screens the same size, so a phone downloads it once.
 */
import photo from "./media/courtroom.jpg";

const upright = "(max-aspect-ratio: 1/1) 75vh";
export const courtroom = { src: photo, formats: ["avif", "webp"] as ("avif" | "webp")[], widths: [900, 1440, 1800, 2200, 2753], quality: 60 };
export const courtroomSizes = { hero: `${upright}, (max-aspect-ratio: 3/2) 150vh, 100vw`, walk: `${upright}, 175vw` };

/**
 * The moot court photograph, used by the hero and again by the courtroom walk. Both take
 * the same files, and upright screens the same size, so a phone downloads it once.
 */
import { photoOptions } from "./images";
import photo from "./media/courtroom.jpg";

// The photograph is 126vh wide on upright screens. The sharpest phones take two dots to a point, not three.
const upright = "(max-aspect-ratio: 1/1) and (min-resolution: 2.5dppx) 88vh, (max-aspect-ratio: 1/1) 126vh";
export const courtroom = photoOptions(photo, [900, 1440, 1800, 2200]);
export const courtroomSizes = { hero: `${upright}, (max-aspect-ratio: 3/2) 128vh, 100vw`, walk: `${upright}, 175vw` };

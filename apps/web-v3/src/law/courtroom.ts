/**
 * The moot court photograph, used by the hero and again by the courtroom walk. Both take
 * the same files, and upright screens the same size, so a phone downloads it once.
 */
import { photoOptions } from "./images";
import photo from "./media/courtroom.jpg";

const upright = "(max-aspect-ratio: 1/1) 150vh";
export const courtroom = photoOptions(photo, [900, 1440, 1800, 2200]);
export const courtroomSizes = { hero: `${upright}, (max-aspect-ratio: 3/2) 150vh, 100vw`, walk: `${upright}, 175vw` };

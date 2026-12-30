/**
 * The three photographs in the hero: the file, the middle of the part that is shown and how much of the picture's width it takes, in parts
 * of the whole. They are shown in their own proportions; only the edges are outside the plate. Used by Hero.astro and by still.mjs.
 */
export const PHOTOS = {
  hospital: { file: "photos/hospital-home.webp", view: [0.575, 0.5, 0.777], alt: "A physician with a stethoscope takes notes while a patient speaks, at the SGT Naturopathy and Yoga Hospital" },
  yoga: { file: "yoga/yogacenterbanner.webp", view: [0.67, 0.5, 0.58], alt: "Students in white Yoga Day T-shirts sitting in meditation in rows on the university lawn" },
  practice: { file: "photos/hospital-4.webp", view: [0.62, 0.5, 0.66], alt: "Acupuncture practice: a fine needle is placed at a student’s brow" },
};

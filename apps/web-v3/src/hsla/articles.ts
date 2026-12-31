/** News and events, newest first: the text is the official page's (stories.json), the photographs those shown with it. */
import type { ImageMetadata } from "astro";
import official from "./stories.json";
import { eventPhoto } from "./content";
import { here } from "./pages";

type Photo = { src: ImageMetadata; alt: string };
const shot = (file: string, alt: string): Photo => ({ src: eventPhoto(file), alt });
/* The first photograph opens the story. One of the debate's photographs is left out: a face is cut off at its edge. */
const photos: Record<string, Photo[]> = {
  "seminar-on-bridging-horizons": [
    shot("india-israel.jpg", "Speakers, faculty and students together on stage after the seminar"), shot("india-israel2.jpg", "Five speakers on the seminar panel"),
    shot("india-israel1.jpg", "A speaker at the lectern, reading from a laptop"), shot("india-israel3.jpg", "A speaker in a blue suit addressing the seminar"),
  ],
  "seminar-on-strategizing-indias-role-in-global-peace": [shot("global-peace.jpg", "Speakers, faculty and students on stage after the seminar")],
  "inauguration-of-the-distinguished-speaker-series": [
    shot("lecture-series.jpg", "Six hosts and guests on stage, one holding a framed memento"), shot("lecture-series-b.jpg", "The speaker at a lectern decorated with marigolds"),
    shot("lecture-series-c.jpg", "Guests lighting the lamp at the first lecture"), shot("lecture-series-a.jpg", "Members of the audience seated in the front rows"),
  ],
  "debate-one-nation-one-election": [
    shot("one-nation-b.jpg", "A student speaks into the microphone from the Government bench"), shot("one-nation-c.jpg", "The two benches facing each other across the hall"),
    shot("one-nation.jpg", "A speaker at the lectern as a participant waits behind"),
  ],
  "public-lecture": [shot("public-lecture.jpg", "Faculty and students with Dr. Asmita Kundu after her lecture")],
};
const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const stories = Object.entries(official)
  .map(([slug, s]) => ({ ...s, slug, href: here(`events/${slug}`), date: day.format(new Date(s.held)), photos: photos[slug] }))
  .sort((a, b) => b.held.localeCompare(a.held));
export type Story = (typeof stories)[number];

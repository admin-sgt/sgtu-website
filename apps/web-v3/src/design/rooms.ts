/** The ten rooms under "Labs" on sgtuniversity.ac.in/fashion/about. Eight are on the school's page too; the last two photos are from the live site. */
import type { ImageMetadata } from "astro";
import { designSchool } from "@/data/schools/design";
import seminarHall from "@/media/schools/design/lab-seminar-hall.jpg";
import smartClassroom from "@/media/schools/design/lab-smart-classroom.jpg";

export type Room = { title: string; text: string; photo: ImageMetadata };
export const rooms: Room[] = [
  ...designSchool.sections.flatMap((s) => (s.id === "studios" && s.kind === "cards" ? s.items : [])).map((c) => ({ title: c.title, text: c.text ?? "", photo: c.photo!.src as ImageMetadata })),
  { title: "Seminar Hall", text: "For expert sessions, talks and presentations.", photo: seminarHall },
  { title: "Smart Classroom", text: "A classroom with a digital board, for classes and hands-on workshops.", photo: smartClassroom },
];
export const room = (title: string) => {
  const r = rooms.find((x) => x.title === title);
  if (!r) throw new Error(`No room called ${title}`);
  return r;
};

/** News stories with their own photographs. Every fact is from the story's official page, which is
 *  also the link; read 30 Dec 2026. Base: https://sgtuniversity.ac.in/engineering/news-and-events/ */
import type { ImageMetadata } from "astro";
import { news } from "./content";
import engineersDay from "@/media/engineering/news/engineers-day.jpg";
import metro from "@/media/engineering/news/metro-casting-yard.jpg";
import lecture from "@/media/engineering/news/corrosion-lecture.jpg";
import vlsi from "@/media/engineering/news/vlsi-inauguration.jpg";
import ev from "@/media/engineering/news/ev-day.jpg";
import hella from "@/media/engineering/news/forvia-hella-visit.jpg";

export type Story = { date: string; iso: string; title: string; text?: string; href: string; photo: ImageMetadata; alt: string };

export const lead: Story = {
  // engineers-day-2026.html
  date: "15 September 2026", iso: "2026-09-15", title: "Engineers’ Day 2026", href: news("engineers-day-2026"), photo: engineersDay,
  text: "Departments ran their own contests, Tech Titans, BRIDGE-O-THON, BUILD BLITZ and PROMPTATHON among them, and winners received awards.",
  alt: "A guest lights the ceremonial lamp at Engineers’ Day while staff and students look on",
};
export const second: Story = {
  // technical-exposure-visit-delhi-metro-casting-yard.html
  date: "10 February 2026", iso: "2026-02-10", title: "Inside a Delhi Metro casting yard", href: news("technical-exposure-visit-delhi-metro-casting-yard"), photo: metro,
  text: "Twelve B.Tech. Civil Engineering students followed precast metro segments from shuttering and reinforcement to casting, curing and tensioning.",
  alt: "Civil engineering students and staff in front of a gantry crane at the Delhi Metro casting yard",
};
export const more: Story[] = [
  // expert-lecture-corrosion-in-concrete-silent-killer-rcc.html
  { date: "26 August 2026", iso: "2026-08-26", title: "Expert lecture on corrosion in concrete", href: news("expert-lecture-corrosion-in-concrete-silent-killer-rcc"), photo: lecture, alt: "A structural engineer speaks to civil engineering students around a table" },
  // inauguration-of-state-of-the-art-vlsi-design-lab.html
  { date: "14 November 2025", iso: "2025-11-14", title: "VLSI Design Lab inaugurated", href: news("inauguration-of-state-of-the-art-vlsi-design-lab"), photo: vlsi, alt: "The chief guest gives the keynote at the inauguration of the VLSI Design Lab" },
  // industrial-visit-to-forvia-hella-dhankot-plant.html
  { date: "3 December 2024", iso: "2024-12-03", title: "26 students at the FORVIA HELLA plant", href: news("industrial-visit-to-forvia-hella-dhankot-plant"), photo: hella, alt: "Mechanical engineering students and faculty in the reception of the FORVIA HELLA plant at Dhankot" },
  // one-day-electric-vehicle-training-program.html
  { date: "9 April 2024", iso: "2024-04-09", title: "School students try electric vehicles", href: news("one-day-electric-vehicle-training-program"), photo: ev, alt: "A school student takes the wheel of an open electric car during the training day" },
];
/** Shown with photographs in Centres of Excellence, so listed here by name only. */
export const alsoNews = [
  { date: "10 December 2026", iso: "2026-12-10", title: "LEADS Centre, powered by FORVIA HELLA", href: news("leads-centre-powered-by-forvia-hella") },
  { date: "10 December 2026", iso: "2026-12-10", title: "Green Hydrogen Lab, powered by Mankind Pharma", href: news("green-hydrogen-lab-powered-by-mankind-pharma") },
  { date: "29 July 2026", iso: "2026-07-29", title: "MoU signed with UltraTech Cement", href: news("sgt-university-ultratech-cement-mou-centre-of-excellence") },
];

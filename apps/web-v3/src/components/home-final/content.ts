/**
 * What this homepage adds to the shared content: which photo goes with which
 * faculty, and each family's accent colour. Facts, names and links still come
 * from data/site.ts, data/home.ts, data/menu.ts and data/recruiters.ts.
 */
import type { ImageMetadata } from "astro";
import { clusters, faculties, facultyUrl, type ClusterId } from "@/data/site";
import { levels, programmes } from "@/data/programmes";

import patient from "@/media/medical-patient-care.jpg";
import dental from "@/media/dental-preclinical.jpg";
import theatre from "@/media/ahs-ot-simulation.jpg";
import pharmacy from "@/media/pharmacy-microscopes.jpg";
import yoga from "@/media/yoga-lawn.jpg";
import optics from "@/media/science-physics.jpg";
import agri from "@/media/agri-soil-lab.jpg";
import evLab from "@/media/engineering-ev-lab.jpg";
import management from "@/media/management-discussion.jpg";
import law from "@/media/law-students-steps.jpg";
import chef from "@/media/htm-chef.jpg";
import controlRoom from "@/media/media-control-room.jpg";
import runway from "@/media/design-runway.jpg";
import lecture from "@/media/education-lecture.jpg";
import radiology from "@/media/medical-radiology.jpg";

type Photo = { src: ImageMetadata; alt: string };

/**
 * One photo for each faculty that has one. Nursing, Physiotherapy, Indian
 * Medical System, Behavioural Sciences and Humanities use their family's
 * photo until Brand Communication supplies their own.
 */
const facultyPhoto: Record<string, Photo> = {
  medical: { src: patient, alt: "Medical students attending to a patient" },
  dental: { src: dental, alt: "A dental student at work in the preclinical lab" },
  ahs: { src: theatre, alt: "Students in an operation theatre simulation" },
  pharmacy: { src: pharmacy, alt: "Students at microscopes" },
  fnys: { src: yoga, alt: "Students doing yoga on the lawn" },
  science: { src: optics, alt: "A student at an optics bench in the physics lab" },
  agri: { src: agri, alt: "A student testing samples in the soil lab" },
  engineering: { src: evLab, alt: "Students building an electric kart" },
  cm: { src: management, alt: "Management students in discussion" },
  law: { src: law, alt: "Students on the campus steps" },
  htm: { src: chef, alt: "A student chef in the training kitchen" },
  masscomm: { src: controlRoom, alt: "Students in the media control room" },
  fashion: { src: runway, alt: "The student fashion show" },
  education: { src: lecture, alt: "A lecture in progress" },
};

const familyPhoto: Record<ClusterId, Photo> = {
  health: { src: radiology, alt: "Staff and a patient at the CT scanner" },
  science: { src: agri, alt: "A student testing samples in the soil lab" },
  business: { src: law, alt: "Students on the campus steps" },
  arts: { src: runway, alt: "The student fashion show" },
};

/**
 * Accent per family, from the brand book's secondary palette. The site data
 * gives Business "gold"; this page uses Coral in its place (no yellow here).
 */
const accent: Record<ClusterId, string> = {
  health: "var(--color-mint)",
  science: "var(--color-sky)",
  business: "var(--color-coral)",
  arts: "var(--color-magenta)",
};

/**
 * A faculty's page in this site, if it is built: the address site.ts gives it,
 * or a page file named after its slug (Allied Health Sciences has a page at
 * /ahs that site.ts does not list yet).
 */
const pageFiles = Object.keys(import.meta.glob("../../pages/*.astro"));
/** INTERIM: faculties with a page that is not ready to show; hidden from the homepage until it is. */
const notReady: string[] = [];
const builtUrl = (slug: string) => {
  if (notReady.includes(slug)) return undefined;
  const url = facultyUrl(slug);
  if (url.startsWith("/")) return url;
  return pageFiles.some((p) => p.endsWith(`/pages/${slug}.astro`)) ? `/${slug}` : undefined;
};

/** The four families of study, each with its faculties that have a built page. */
export const families = clusters.map((c) => ({
  id: c.id,
  label: c.label,
  accent: accent[c.id],
  photo: familyPhoto[c.id],
  list: faculties
    // INTERIM: only faculties whose page is built in this site; the rest are hidden until theirs is.
    .filter((f) => f.cluster === c.id && builtUrl(f.slug))
    .map((f) => ({ slug: f.slug, name: f.name, href: builtUrl(f.slug)!, accent: accent[c.id], family: c.label, photo: facultyPhoto[f.slug] ?? familyPhoto[c.id] })),
}));
export type Family = (typeof families)[number];

/** The four levels of study, with how many programmes the site lists at each and the most common awards. */
export const levelRows = levels.map((l) => {
  const mine = programmes.filter((p) => p.level === l.id);
  const tally = new Map<string, number>();
  for (const p of mine) tally.set(p.degree, (tally.get(p.degree) ?? 0) + 1);
  const awards = [...tally].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([d]) => d);
  return { id: l.id, label: l.label, entry: l.entry, count: mine.length, awards, href: `/study?level=${l.id}` };
});

/** The three Centres of Excellence, each from its own page on sgtuniversity.ac.in/dental (read 31 Dec 2026). */
import { centres as home, clinicPhoto } from "./content";
import data from "./data/centres.json";
import { shot, type Section, type Shot } from "./media";
import { HOME } from "./pages";
export const centres = data.map((c) => {
  const h = home.find((x) => x.page === `${c.slug}.html`)!;
  const lead: Shot = { src: clinicPhoto(h.shots[0].file), alt: h.shots[0].alt };
  return { slug: c.slug, path: `${HOME}/${c.slug}`, title: h.name, depts: h.depts, points: h.points, photo: lead, facts: c.facts as string[][], sections: c.sections as Section[], own: c.photo ? shot(c.photo) : undefined };
});
export type Centre = (typeof centres)[number];

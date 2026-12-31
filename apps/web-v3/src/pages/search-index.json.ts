/**
 * /search-index.json: the pages and facts the AI search service answers from,
 * and what the site's own search boxes look through (scripts/site-search.ts).
 * Built as a static file with the site, so the index always matches the menus.
 */
import type { APIRoute } from "astro";
import { azIndex, storySections } from "@/data/menu";
import { clusters, faculties, facultyUrl, figures, footer, impact, programmeUrl, site } from "@/data/site";
import { levels, programmes } from "@/data/programmes";
import { families } from "@/components/home-final/content";

const clusterLabel = Object.fromEntries(clusters.map((c) => [c.id, c.label]));
const levelLabel = Object.fromEntries(levels.map((l) => [l.id, l.label]));
const facultyName = Object.fromEntries(faculties.map((f) => [f.slug, f.name]));

export const GET: APIRoute = () => {
  const pages = [
    ...azIndex().flatMap((g) => g.links),
    ...footer.flatMap((c) => c.links),
    ...faculties.map((f) => ({ label: f.name, href: facultyUrl(f.slug) })),
    ...storySections.flatMap((s) => s.cards.map((c) => ({ label: `${s.label}: ${c.title}`, href: c.href }))),
    { label: "Study: all programmes, with search and filters", href: "/study" },
    { label: "Find your programme in three questions (Future Students)", href: "/for/future-students" },
    { label: "Parents & Guardians: fees, safety, hostels and a campus visit", href: "/for/parents" },
    { label: "Apply online (admissions portal)", href: site.applyUrl },
  ];
  const seen = new Set<string>();
  const unique = pages.filter((p) => !seen.has(p.href + p.label) && seen.add(p.href + p.label));

  const body = {
    university: {
      name: site.name,
      fullName: site.fullName,
      summary: site.description,
      address: site.address.join(", "),
      tollFree: site.tollFree,
      applyUrl: site.applyUrl,
    },
    figures: figures.map((f) => `${f.label}: ${f.value} (${f.note})`),
    rankings: impact,
    faculties: faculties.map((f) => ({ name: f.name, family: clusterLabel[f.cluster], url: facultyUrl(f.slug) })),
    /** Each faculty's page in this site. */
    schools: families.flatMap((f) => f.list).map((f) => ({ name: f.name, url: f.href })),
    programmes: programmes.map((p) => ({
      name: p.name,
      degree: p.degree,
      subject: p.subject,
      level: levelLabel[p.level],
      duration: p.duration,
      faculty: facultyName[p.school],
      ...(p.specialisations ? { specialisations: p.specialisations } : {}),
      url: programmeUrl(p.href),
    })),
    pages: unique.map((p) => ({ title: p.label, url: p.href })),
  };

  return new Response(JSON.stringify(body), { headers: { "Content-Type": "application/json" } });
};

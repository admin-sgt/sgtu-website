import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { LinkItem, NavItem, SiteIdentity } from "@sgtu/design-system/lib/types.ts";
import { siteKinds } from "@sgtu/design-system/tokens";
import { facultyContent } from "@/data/faculty";
import { cmsArticles, cmsPeople, cmsSchool } from "@/lib/cms";

export type Site = CollectionEntry<"sites">;

export const getSites = () => getCollection("sites");
export const getMicrosites = async () => (await getSites()).filter((s) => s.data.kind !== "university");
export const getUniversity = async () => (await getEntry("sites", "university"))!;

export function identity(site: Site): SiteIdentity {
  const { kind, name, shortName, path, accent } = site.data;
  return { kind, name, shortName, href: path, accent: accent ?? siteKinds[kind].defaultAccent };
}

/** Default navigation for a microsite of each kind, used when its registry entry has none. */
export function siteNav(site: Site): NavItem[] {
  if (site.data.nav.length) return site.data.nav;
  const p = site.data.path;
  const links: Record<string, [string, string][]> = {
    school: [["Programmes", "programmes"], ["Placements", "#placements"], ["Leadership", "#leadership"], ["Research", "#research"], ["Student voices", "#testimonials"], ["FAQ", "#faq"]],
    department: [["Programmes", "programmes"], ["Faculty", "faculty"], ["Facilities", "facilities"], ["Contact", "contact"]],
    centre: [],
    club: [],
    office: [["About", "about"], ["Services", "services"], ["Contact", "contact"]],
    university: [],
  };
  if (site.data.kind === "school") {
    const cms = cmsSchool(site.id);
    const c = facultyContent(site.id);
    const has: Record<string, boolean> = cms
      ? {
          "#leadership": Boolean(cms.dean?.message || cms.heads.length),
          "#research": cmsArticles(site.id, ["blog"]).length > 0,
          "#testimonials": cms.testimonials.length > 0,
        }
      : { "#leadership": Boolean(c.dean || c.heads.length), "#research": c.articles.length > 0, "#testimonials": c.testimonials.length > 0 };
    links.school = links.school.filter(([, slug]) => has[slug] ?? true);
    // CMS schools have their own faculty and news pages; they replace the Research
    // and Student voices anchors so the header keeps room for "Apply now" at 1440 px.
    if (cms) {
      const pages: [string, string][] = [];
      if (cmsPeople(site.id).length) pages.push(["Faculty", "professors"]);
      if (cmsArticles(site.id, ["news", "event"]).length) pages.push(["News and events", "news-and-events"]);
      links.school = [links.school[0], ...pages, ...links.school.slice(1).filter(([, slug]) => !["#research", "#testimonials"].includes(slug))];
    }
  }
  return [{ label: "Overview", href: p }, ...links[site.data.kind].map(([label, slug]) => ({ label, href: slug.startsWith("#") ? `${p}${slug}` : `${p}/${slug}` }))];
}

/** Footer links for a microsite band. */
export const siteFooterLinks = (site: Site): LinkItem[] =>
  siteNav(site).filter((i) => i.href).map((i) => ({ label: i.label, href: i.href! }));

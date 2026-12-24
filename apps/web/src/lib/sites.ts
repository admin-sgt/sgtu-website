import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { LinkItem, NavItem, SiteIdentity } from "@sgtu/design-system/lib/types.ts";
import { siteKinds } from "@sgtu/design-system/tokens";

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
    school: [["Programmes", "programmes"], ["Why study here", "#why"], ["News & events", "#news"], ["Contact", "#contact"]],
    department: [["Programmes", "programmes"], ["Faculty", "faculty"], ["Facilities", "facilities"], ["Contact", "contact"]],
    centre: [],
    club: [],
    office: [["About", "about"], ["Services", "services"], ["Contact", "contact"]],
    university: [],
  };
  return [{ label: "Overview", href: p }, ...links[site.data.kind].map(([label, slug]) => ({ label, href: slug.startsWith("#") ? `${p}${slug}` : `${p}/${slug}` }))];
}

/** Footer links for a microsite band. */
export const siteFooterLinks = (site: Site): LinkItem[] =>
  siteNav(site).filter((i) => i.href).map((i) => ({ label: i.label, href: i.href! }));

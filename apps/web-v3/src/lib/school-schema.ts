/**
 * What search engines read about a school, built from the same facts the pages show.
 * Every page names the university and the school once, by @id, and everything else points at them.
 */
import { site } from "@/data/site";
import { short } from "@/data/stories";

export type Node = Record<string, unknown>;
export type School = { name: string; path: string; /** The word after # in the school's @id. */ id?: "school" | "faculty"; founded?: string; departments?: string[] };

const home = import.meta.env.SITE;
export const full = (path: string) => new URL(path, home).href;
export const schoolId = (s: School) => `${full(s.path)}#${s.id ?? "school"}`;
const uni = { "@id": `${full("/")}#university` };

const [street, city] = site.address as [string, string];
const address = { "@type": "PostalAddress", streetAddress: street, addressLocality: city.split(",")[0], addressRegion: "Haryana", postalCode: city.match(/\d{6}/)?.[0], addressCountry: "IN" };
export const university: Node = { "@type": "CollegeOrUniversity", ...uni, name: site.name, alternateName: site.fullName, url: full("/"), address, sameAs: site.social.map((s) => s.href) };

export const school = (s: School, more: Node = {}): Node => ({
  "@type": "CollegeOrUniversity", "@id": schoolId(s), name: `${s.name}, ${site.name}`, url: full(s.path), telephone: site.tollFreeHref.replace("tel:", ""), address, parentOrganization: uni,
  ...(s.founded && { foundingDate: s.founded }),
  ...(s.departments && { department: s.departments.map((d) => ({ "@type": "Organization", name: `Department of ${d}` })) }),
  ...more,
});

export const breadcrumb = (trail: { label: string; href: string }[]): Node => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: site.name, href: "/" }, ...trail].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: full(c.href) })),
});

const articles = ["NewsArticle", "BlogPosting", "Article"];
export const isArticle = (n: Node) => articles.includes(n["@type"] as string);

/** A story also says which page it is on, who publishes it and which picture goes with it. */
export const story = (n: Node, s: School, path: string, image: string): Node =>
  isArticle(n) ? { image, mainEntityOfPage: full(path), author: { "@id": schoolId(s) }, publisher: { "@id": schoolId(s) }, ...n } : n;

/** "<" is escaped so no text, CMS text included, can close the script element. */
export const jsonLd = (graph: Node[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

/** Search results show about 65 characters. Where the school's name does not fit beside the page's own, the page's own stays. The layout adds the university's name. */
export const headline = (text: string, schoolName: string) => {
  const end = `, ${schoolName}`, title = text.replace(`, ${site.name}`, "");
  return title.endsWith(end) && `${title} | ${site.name}`.length > 65 ? title.slice(0, -end.length) : title;
};

/** A search description: cut to length, or, where it is a single short line, with the school's name after it. */
export const describe = (text: string, schoolName: string) => short(text.length < 70 ? `${text} ${schoolName}, ${site.name}, Gurugram.` : text);

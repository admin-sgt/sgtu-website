import { getEntry } from "astro:content";
import { clusters, schools } from "@/data/academics";

export const clusterAccent = { health: "mint", science: "sky", business: "gold", arts: "magenta" } as const;
export const clusterLabel = (id: string) => clusters.find((c) => c.id === id)?.label ?? "";

/** Registry entry for a faculty; every faculty in the content has one. */
export async function siteFor(slug: string) {
  const entry = await getEntry("sites", slug);
  if (!entry) throw new Error(`No site registry entry for faculty "${slug}"`);
  return entry;
}

export const schoolPaths = () => schools.map((s) => ({ params: { school: s.slug }, props: { slug: s.slug } }));

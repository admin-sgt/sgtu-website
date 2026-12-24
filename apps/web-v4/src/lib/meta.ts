import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Page metadata: title (the root layout appends the site name), description
 * and canonical path. Use as `export const metadata = pageMeta({ ... })`.
 */
export function pageMeta({ title, description = site.description, path }: { title?: string; description?: string; path: string }): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}, Gurugram | NAAC A+ Multidisciplinary University`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, type: "website" },
  };
}

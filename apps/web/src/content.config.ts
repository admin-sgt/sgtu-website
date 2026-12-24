/**
 * The site registry: the University and every microsite (schools, centres of
 * excellence, departments, clubs, offices). One entry decides a microsite's
 * URL, name, lockup, accent colour and navigation. Later this collection can
 * load from Strapi instead of sites.json without changing the pages.
 */
import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";
import { accentTokens, siteKinds } from "@sgtu/design-system/tokens";

const link = z.object({ label: z.string(), href: z.string(), external: z.boolean().optional(), description: z.string().optional() });
const navItem = z.object({
  label: z.string(),
  href: z.string().optional(),
  groups: z.array(z.object({ title: z.string().optional(), links: z.array(link) })).optional(),
});

const sites = defineCollection({
  loader: file("src/content/sites.json"),
  schema: z.object({
    kind: z.enum(Object.keys(siteKinds) as [keyof typeof siteKinds, ...(keyof typeof siteKinds)[]]),
    /** Full name used in the lockup, e.g. "Faculty of Engineering and Technology". */
    name: z.string(),
    shortName: z.string().optional(),
    /** URL path of the microsite home, no trailing slash. Schools keep today's /{school} paths. */
    path: z.string().regex(/^\/[a-z0-9\-/]*$/),
    accent: z.enum(accentTokens).optional(),
    /** id of the parent site (a department's school). The University is the root. */
    parent: z.string().optional(),
    /** Grouping for schools: health, science, business, arts. */
    cluster: z.enum(["health", "science", "business", "arts"]).optional(),
    description: z.string(),
    /** Microsite navigation. Empty = the default for its kind (src/lib/sites.ts). */
    nav: z.array(navItem).default([]),
    contact: z
      .object({ address: z.array(z.string()).optional(), phone: link.optional(), email: link.optional() })
      .optional(),
  }),
});

export const collections = { sites };

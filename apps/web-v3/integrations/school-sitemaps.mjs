// @ts-check
import { readFile, writeFile, readdir, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

/**
 * After a build, writes one sitemap for each school at the address the live site uses for it,
 * such as /law/law_sitemap.xml. It reads the finished pages, so a sitemap can only list what was
 * built, and a page marked noindex never appears. A date is given only where the page has a real one.
 */
export const schools = ["law", "education", "agri", "science", "physiotherapy", "bhs"];

/** @param {string} s */
const plain = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
/** @param {string} s */
const xml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** @param {string} tag @param {string} name */
const attr = (tag, name) => plain(tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "");

/** @param {string} html @param {string} site */
export function entry(html, site) {
  const head = html.slice(0, html.indexOf("</head>"));
  const metas = head.match(/<meta [^>]*>/g) ?? [];
  /** @param {string} name */
  const meta = (name) => metas.filter((m) => attr(m, "name") === name || attr(m, "property") === name).map((m) => attr(m, "content"));
  if (meta("robots").some((r) => r.includes("noindex"))) return null;
  const loc = attr(head.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  if (!loc) return null;
  // The page's share picture and every photograph that has a description. Decoration has none.
  const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const shown = (main.match(/<img [^>]*>/g) ?? []).filter((i) => attr(i, "alt") && attr(i, "src")).map((i) => new URL(attr(i, "src"), site).href);
  const images = [...new Set([...meta("og:image"), ...shown])].filter((i) => !i.endsWith(".svg")).slice(0, 1000);
  return { loc, date: meta("article:published_time")[0], images };
}

/** @returns {import("astro").AstroIntegration} */
export default function schoolSitemaps() {
  let site = "";
  return {
    name: "school-sitemaps",
    hooks: {
      "astro:config:done": ({ config }) => { site = config.site ?? ""; },
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        for (const school of schools) {
          const inner = await readdir(join(root, school), { recursive: true }).catch(() => []);
          const files = [`${school}.html`, ...inner.filter((f) => f.endsWith(".html")).sort().map((f) => join(school, f))];
          const pages = (await Promise.all(files.map(async (f) => entry(await readFile(join(root, f), "utf8"), site)))).filter((e) => e !== null);
          const urls = pages.map((p) => [
            "  <url>", `    <loc>${xml(p.loc)}</loc>`, ...(p.date ? [`    <lastmod>${p.date}</lastmod>`] : []),
            ...p.images.map((i) => `    <image:image><image:loc>${xml(i)}</image:loc></image:image>`), "  </url>",
          ].join("\n"));
          await mkdir(join(root, school), { recursive: true });
          await writeFile(join(root, school, `${school}_sitemap.xml`), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`);
          logger.info(`${school}: ${pages.length} pages`);
        }
      },
    },
  };
}

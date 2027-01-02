// @ts-check
import { mkdir, readdir, rename, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { basename, join } from "node:path";
import { query, requests } from "../src/lib/cms-query.ts";

/**
 * Before the site is built, fetches the pictures of the CMS schools into src/media/cms (ignored by git), so that they are optimised
 * and served like every other picture and no page links to the CMS. Imported pictures that are unchanged are in src/media already
 * and are left out; src/lib/cms.ts decides the same way. A file there that no school uses any more is removed.
 * @param {string | undefined} url @param {string | undefined} token
 * @returns {import("astro").AstroIntegration}
 */
export default function cmsMedia(url, token) {
  return {
    name: "cms-media",
    hooks: {
      "astro:config:setup": async ({ config, logger }) => {
        const dir = fileURLToPath(new URL("media/cms/", config.srcDir));
        if (!url) return;
        const base = url.replace(/\/$/, "");
        /** @type {Map<string, string>} */
        const wanted = new Map();
        /** @param {any} v */
        const walk = (v) => {
          if (!v || typeof v !== "object") return;
          if (typeof v.url === "string" && typeof v.mime === "string") {
            const [, source, size] = v.caption?.match(/^(.+) \| ([\d.]+)$/) ?? [];
            if (!source || Number(size) !== v.size) wanted.set(basename(v.url), v.url.startsWith("http") ? v.url : base + v.url);
          } else Object.values(v).forEach(walk);
        };
        for (const [type, what] of Object.entries(requests)) for (let page = 1, last = 1; page <= last; page++) {
          const res = await fetch(`${base}/api/${type}?${query({ ...what, pagination: { page, pageSize: 100 } }).join("&")}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
          if (!res.ok) throw new Error(`CMS ${type}: HTTP ${res.status}`);
          const body = await res.json();
          walk(body.data);
          last = body.meta.pagination.pageCount;
        }
        await mkdir(dir, { recursive: true });
        const have = await readdir(dir);
        await Promise.all(have.filter((f) => !wanted.has(f)).map((f) => rm(join(dir, f))));
        // A replaced picture can keep its name, so every one is fetched again
        await Promise.all([...wanted].map(async ([name, from]) => {
          const res = await fetch(from);
          if (!res.ok) throw new Error(`CMS picture ${from}: HTTP ${res.status}`);
          await writeFile(join(dir, `${name}.part`), Buffer.from(await res.arrayBuffer()));
          await rename(join(dir, `${name}.part`), join(dir, name));
        }));
        logger.info(`${wanted.size} pictures from the CMS`);
      },
    },
  };
}

// @ts-check
import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { redirects } from "./src/data/redirects.ts";
import schoolSitemaps from "./integrations/school-sitemaps.mjs";
import cmsMedia from "./integrations/cms-media.mjs";
import cmsWords from "./integrations/cms-words.mjs";

// SGT University website, version 3. Built fresh on the shared design-system
// tokens (colour, type, spacing) with its own layout and components.

// School content can come from the Strapi CMS (src/lib/cms.ts). Its pictures are fetched before the
// build (integrations/cms-media.mjs). Vite reads .env only after this file, so read it here (the environment wins).
/** @param {string} name */
const fromFile = (name) => {
  try {
    return parseEnv(readFileSync(new URL(name, import.meta.url), "utf8"));
  } catch {
    return {};
  }
};
/** @type {Record<string, string | undefined>} */
const env = { ...fromFile(".env"), ...fromFile(".env.local"), ...process.env };

export default defineConfig({
  site: "https://sgtuniversity.ac.in",
  trailingSlash: "never",
  redirects,
  integrations: [cmsMedia(env.STRAPI_URL, env.STRAPI_TOKEN), cmsWords({ url: env.STRAPI_URL, record: env.CMS_RECORD }), schoolSitemaps()],
  build: {
    format: "file",
    // CSP: no inline <style> or <script>; every asset is an external file.
    inlineStylesheets: "never",
  },
  vite: { build: { assetsInlineLimit: 0 } },
});

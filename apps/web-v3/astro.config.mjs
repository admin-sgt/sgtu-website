// @ts-check
import { defineConfig } from "astro/config";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { redirects } from "./src/data/redirects.ts";
import schoolSitemaps from "./integrations/school-sitemaps.mjs";

// SGT University website, version 3. Built fresh on the shared design-system
// tokens (colour, type, spacing) with its own layout and components.

// School content can come from the Strapi CMS (src/lib/cms.ts). Its images are
// fetched at build and optimised like bundled ones, so the CMS host is allowed here.
// Vite reads .env only after this file, so read STRAPI_URL here (the environment wins).
/** @param {string} name */
const fromFile = (name) => {
  try {
    return parseEnv(readFileSync(new URL(name, import.meta.url), "utf8")).STRAPI_URL;
  } catch {
    return undefined;
  }
};
const STRAPI_URL = process.env.STRAPI_URL || fromFile(".env.local") || fromFile(".env");
const cms = STRAPI_URL ? new URL(STRAPI_URL) : null;

export default defineConfig({
  site: "https://sgtuniversity.ac.in",
  trailingSlash: "never",
  redirects,
  integrations: [schoolSitemaps()],
  build: {
    format: "file",
    // CSP: no inline <style> or <script>; every asset is an external file.
    inlineStylesheets: "never",
  },
  vite: { build: { assetsInlineLimit: 0 } },
  image: {
    remotePatterns: cms ? [{ protocol: cms.protocol.slice(0, -1), hostname: cms.hostname, port: cms.port || undefined }] : [],
  },
});

// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://sgtuniversity.ac.in",
  // One canonical URL form (audit finding: /path and /path/ both returned 200).
  trailingSlash: "never",
  build: {
    format: "file",
    // CSP: no inline <style>; every stylesheet is an external file.
    inlineStylesheets: "never",
  },
  // CSP: never inline scripts either.
  vite: { build: { assetsInlineLimit: 0 } },
  integrations: [sitemap()],
});

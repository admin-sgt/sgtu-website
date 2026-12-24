// @ts-check
import { defineConfig } from "astro/config";

// The design-system reference. Internal: every page is noindex.
export default defineConfig({
  site: "https://design.sgtuniversity.ac.in",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: { shikiConfig: { theme: "github-light-high-contrast" } },
});

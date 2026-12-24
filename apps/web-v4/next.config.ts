import type { NextConfig } from "next";
import path from "node:path";

// SGT University website, version 4: the v3 design on Next.js (App Router).
// School content can come from the Strapi CMS (src/lib/cms.ts); its images go
// through next/image, so the CMS host is allowed here.
const cms = process.env.STRAPI_URL ? new URL(process.env.STRAPI_URL) : null;
const dev = process.env.NODE_ENV !== "production";

const config: NextConfig = {
  trailingSlash: false,
  // The design system ships TypeScript and CSS source, not a build.
  transpilePackages: ["@sgtu/design-system"],
  turbopack: { root: path.join(import.meta.dirname, "../..") },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: cms
      ? [{ protocol: cms.protocol.slice(0, -1) as "http" | "https", hostname: cms.hostname, port: cms.port }]
      : [],
    // A local Strapi (127.0.0.1) is a private address; allow it in development only.
    dangerouslyAllowLocalIP: dev,
  },
};

export default config;

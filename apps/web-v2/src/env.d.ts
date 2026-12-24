interface ImportMetaEnv {
  /** Strapi base URL, e.g. http://127.0.0.1:1337. Unset: build from local data only (src/lib/cms.ts). */
  readonly STRAPI_URL?: string;
  /** Read-only Strapi API token for the build. */
  readonly STRAPI_TOKEN?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

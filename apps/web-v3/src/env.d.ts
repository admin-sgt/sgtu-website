interface ImportMetaEnv {
  /** Strapi base URL, e.g. http://127.0.0.1:1337. Unset: build from local data only (src/lib/cms.ts). */
  readonly STRAPI_URL?: string;
  /** Read-only Strapi API token for the build. */
  readonly STRAPI_TOKEN?: string;
  /** The AI search service URL. Unset: plain search without AI. */
  readonly PUBLIC_AI_SEARCH_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

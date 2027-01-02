/**
 * Node module hooks that let scripts/seed-v3.mjs import the web-v3 school files
 * (apps/web-v3/src/data/schools/*.ts) outside Astro:
 * - "@/…" resolves to apps/web-v3/src/…, and imports without an extension get ".ts";
 * - an image import becomes { src: <absolute path>, file: true } instead of Astro's ImageMetadata.
 * Node strips the TypeScript types itself (Node 22.18+).
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SRC = new URL('../../apps/web-v3/src/', import.meta.url);
const IMAGE = /\.(jpe?g|png|webp|avif|gif|svg)$/i;

/** The school files ask src/lib/cms.ts for the CMS's version. Here they are what fills the CMS, so they get nothing from it. */
const NO_CMS = `data:text/javascript,${encodeURIComponent('export const cmsSchools = []; export const keptName = () => undefined; export const live = (x) => x; export const directory = () => []; export const profiles = (_, x) => x; export const stories = (_, x) => x; export const morePhotosOf = (_, x) => x; export const story = () => undefined; export const added = () => undefined; export const words = (_k, _t, x) => x; export const wordsOfEach = (_k, x) => x; export const portraits = () => new Map();')}`;

export async function resolve(specifier, context, next) {
  if (specifier === '@/lib/cms') return { url: NO_CMS, shortCircuit: true };
  let spec = specifier.startsWith('@/') ? new URL(specifier.slice(2), SRC).href : specifier;
  if ((spec.startsWith('.') || spec.startsWith('file:')) && !/\.[a-z]+$/i.test(spec)) {
    const url = new URL(spec, context.parentURL);
    if (existsSync(fileURLToPath(url) + '.ts')) spec = url.href + '.ts';
  }
  return next(spec, context);
}

export async function load(url, context, next) {
  if (IMAGE.test(url)) {
    const path = fileURLToPath(url);
    return { format: 'module', shortCircuit: true, source: `export default ${JSON.stringify({ src: path, file: true })};` };
  }
  if (url.startsWith(SRC.href) && url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: `export default ${readFileSync(fileURLToPath(url), 'utf8')};` };
  return next(url, context);
}

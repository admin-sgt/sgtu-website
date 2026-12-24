/**
 * Node module hooks that let scripts/seed-v3.mjs import the web-v3 school files
 * (apps/web-v3/src/data/schools/*.ts) outside Astro:
 * - "@/…" resolves to apps/web-v3/src/…, and imports without an extension get ".ts";
 * - an image import becomes { src: <absolute path>, file: true } instead of Astro's ImageMetadata.
 * Node strips the TypeScript types itself (Node 22.18+).
 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const SRC = new URL('../../apps/web-v3/src/', import.meta.url);
const IMAGE = /\.(jpe?g|png|webp|avif|gif|svg)$/i;

export async function resolve(specifier, context, next) {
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
  return next(url, context);
}

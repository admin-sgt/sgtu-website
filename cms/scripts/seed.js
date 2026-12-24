#!/usr/bin/env node
/**
 * Load a school's seed bundle (from tools/scrape-official/seed_school.py) into
 * Strapi, and give the website build a read-only API token.
 *
 *   node scripts/seed.js ../tools/scrape-official/out/seed/masscomm.json
 *
 * Idempotent: documents are matched by school + slug and updated, files by
 * their source (kept in the file's caption), so a re-run never duplicates.
 * Every document is published. Runs Strapi in-process (no HTTP), so the dev
 * server may stay up.
 *
 * Token: creates "website-build" (read-only) once and writes STRAPI_URL and
 * STRAPI_TOKEN to apps/web-v2/.env. A token's key is shown only at creation, so
 * when the token exists but .env has no key, the token is regenerated.
 */
const fs = require('fs');
const path = require('path');
const { compileStrapi, createStrapi } = require('@strapi/strapi');

const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.avif': 'image/avif', '.pdf': 'application/pdf',
  '.doc': 'application/msword', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xls': 'application/vnd.ms-excel', '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
};
const ENV_FILE = path.resolve(__dirname, '../../apps/web-v2/.env');
const TOKEN_NAME = 'website-build';

const bundlePath = process.argv[2];
if (!bundlePath) {
  console.error('usage: node scripts/seed.js <bundle.json>');
  process.exit(1);
}
const bundle = JSON.parse(fs.readFileSync(bundlePath, 'utf8'));
const stats = { uploaded: 0, reused: 0, missing: 0, created: 0, updated: 0, failed: 0 };

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  try {
    const school = await upsert(app, 'api::school.school', { slug: bundle.school.slug }, await resolve(app, bundle.school));
    for (const [uid, list] of [['api::programme.programme', bundle.programmes], ['api::person.person', bundle.people], ['api::article.article', bundle.articles]]) {
      for (const item of list) {
        const filters = { slug: item.slug, school: { documentId: school.documentId } };
        if (uid === 'api::article.article') filters.kind = item.kind;
        await upsert(app, uid, filters, { ...(await resolve(app, item)), school: school.documentId });
      }
    }
    await ensureToken(app);
  } finally {
    await app.destroy();
  }
  console.log(JSON.stringify(stats));
  if (stats.failed) process.exitCode = 1;
}

/** Replace every {file, alt, url} reference with an uploaded file id; drop entries whose file is missing. */
async function resolve(app, value) {
  if (Array.isArray(value)) {
    const out = [];
    for (const v of value) {
      const r = await resolve(app, v);
      // a component whose required image is missing (e.g. a logo) is left out
      if (r !== undefined && !(r && typeof r === 'object' && r.__drop)) out.push(r);
    }
    return out;
  }
  if (value && typeof value === 'object') {
    if ('file' in value && ('url' in value || 'alt' in value)) return value.file ? upload(app, value) : null;
    const out = {};
    for (const [k, v] of Object.entries(value)) out[k] = await resolve(app, v);
    if ('image' in value && out.image === null && 'name' in value && !('title' in value)) return { __drop: true };
    return out;
  }
  return value;
}

async function upload(app, ref) {
  const key = ref.url || `local:${path.basename(ref.file)}`;
  const existing = await app.db.query('plugin::upload.file').findOne({ where: { caption: key } });
  if (existing) {
    stats.reused++;
    return existing.id;
  }
  if (!fs.existsSync(ref.file)) {
    stats.missing++;
    return null;
  }
  const ext = path.extname(ref.file).toLowerCase();
  const [file] = await app.plugin('upload').service('upload').upload({
    data: { fileInfo: { name: path.basename(ref.file), alternativeText: ref.alt || null, caption: key } },
    files: { filepath: ref.file, originalFilename: path.basename(ref.file), mimetype: MIME[ext] || 'application/octet-stream', size: fs.statSync(ref.file).size },
  });
  stats.uploaded++;
  return file.id;
}

/** Create or update the document matching `filters`, then publish it. */
async function upsert(app, uid, filters, data) {
  const docs = app.documents(uid);
  try {
    const found = await docs.findFirst({ filters, status: 'draft' });
    const doc = found
      ? await docs.update({ documentId: found.documentId, data })
      : await docs.create({ data });
    await docs.publish({ documentId: doc.documentId });
    stats[found ? 'updated' : 'created']++;
    return doc;
  } catch (e) {
    stats.failed++;
    const details = e.details?.errors?.map((x) => `${x.path.join('.')}: ${x.message}`).join('; ');
    console.error(`  failed ${uid} ${JSON.stringify(filters.slug)}: ${e.message}${details ? ` (${details})` : ''}`);
    return { documentId: null };
  }
}

async function ensureToken(app) {
  const env = fs.existsSync(ENV_FILE) ? fs.readFileSync(ENV_FILE, 'utf8') : '';
  const service = app.service('admin::api-token');
  const existing = await service.getByName(TOKEN_NAME);
  if (existing && /^STRAPI_TOKEN=.+/m.test(env)) return;
  const token = existing
    ? await service.regenerate(existing.id)
    : await service.create({ name: TOKEN_NAME, description: 'Read-only token for the Astro website build', type: 'read-only', lifespan: null });
  const lines = env.split('\n').filter((l) => l && !/^STRAPI_(URL|TOKEN)=/.test(l));
  lines.push('STRAPI_URL=http://127.0.0.1:1337', `STRAPI_TOKEN=${token.accessKey}`);
  fs.writeFileSync(ENV_FILE, lines.join('\n') + '\n');
  console.log(`  API token "${TOKEN_NAME}" ${existing ? 'regenerated' : 'created'}; written to ${path.relative(process.cwd(), ENV_FILE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

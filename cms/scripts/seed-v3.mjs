#!/usr/bin/env node
/**
 * Load the web-v3 school microsites (apps/web-v3/src/data/schools/*.ts) into
 * Strapi, and give the web-v3 build a read-only API token.
 *
 *   node scripts/seed-v3.mjs            every school file
 *   node scripts/seed-v3.mjs law        only the files named
 *
 * Fills the School fields web-v3 reads (hero, sections, contact, checkedOn, seo,
 * legacyUrl) and leaves the web-v2 fields alone. Photos are uploaded once:
 * bundled ones from src/media, live-site ones downloaded from their URL; each is
 * matched by its source (kept in the file's caption), so a re-run never
 * duplicates. Every school is published. Runs Strapi in-process (no HTTP), so
 * the dev server may stay up.
 *
 * Token: creates "website-v3-build" (read-only) once and writes STRAPI_URL and
 * STRAPI_TOKEN to apps/web-v3/.env. A token's key is shown only at creation, so
 * when the token exists but .env has no key, the token is regenerated.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire, register } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

register('./web-v3-loader.mjs', import.meta.url);

const require = createRequire(import.meta.url);
const { compileStrapi, createStrapi } = require('@strapi/strapi');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WEB = path.resolve(HERE, '../../apps/web-v3');
const SCHOOLS_DIR = path.join(WEB, 'src/data/schools');
const ENV_FILE = path.join(WEB, '.env');
const TOKEN_NAME = 'website-v3-build';
const LIVE = 'https://sgtuniversity.ac.in';
const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.avif': 'image/avif',
};
const NOT_SCHOOLS = new Set(['index', 'types', 'format']);

const only = process.argv.slice(2);
const stats = { uploaded: 0, reused: 0, missing: 0, created: 0, updated: 0, failed: 0 };

async function main() {
  const schools = await loadSchools();
  if (!schools.length) throw new Error(`no school files matched ${only.join(', ')}`);
  // Strapi resolves its config and src/ from the working directory
  process.chdir(path.resolve(HERE, '..'));
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  try {
    for (const school of schools) {
      await upsert(app, 'api::school.school', { slug: school.slug }, await toCms(app, school));
      console.log(`  ${school.slug}: ${school.sections.length} sections`);
    }
    await ensureToken(app);
  } finally {
    await app.destroy();
  }
  console.log(JSON.stringify(stats));
  if (stats.failed || stats.missing) process.exitCode = 1;
}

/** Every exported School in data/schools (a file may be picked by name on the command line). */
async function loadSchools() {
  const files = fs.readdirSync(SCHOOLS_DIR)
    .filter((f) => f.endsWith('.ts') && !NOT_SCHOOLS.has(path.basename(f, '.ts')))
    .filter((f) => !only.length || only.includes(path.basename(f, '.ts')));
  const out = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(SCHOOLS_DIR, f)).href);
    out.push(...Object.values(mod).filter((v) => v && typeof v === 'object' && 'slug' in v && Array.isArray(v.sections)));
  }
  return out;
}

/* ---------- data/schools/types.ts → the School type in Strapi ---------- */

const texts = (list) => (list ?? []).map((text) => ({ text }));
const links = (list) => (list ?? []).map(({ label, href }) => ({ label, href }));
const stat = (list) => (list ?? []).map(({ value, label, note }) => ({ value, label, note: note ?? null }));
const link = (l) => (l ? { label: l.label, href: l.href } : null);

async function toCms(app, s) {
  const photo = async (p) => (p ? { image: await upload(app, p.src, p.alt), alt: p.alt || null } : null);
  const block = async (b) => {
    const base = {
      __component: `blocks.${b.kind}`, anchor: b.id, nav: b.nav ?? null, hidden: Boolean(b.hidden), hue: b.hue ?? null,
      surface: b.surface ?? null, kicker: b.kicker ?? null, title: b.title, text: b.text ?? null,
    };
    switch (b.kind) {
      case 'intro':
        return { ...base, paragraphs: texts(b.paragraphs), stats: stat(b.stats), photo: await photo(b.photo), badges: texts(b.badges) };
      case 'programmes':
        return {
          ...base, schools: texts(b.schools), links: links(b.links),
          ugNote: b.levelNotes?.ug ?? null, pgNote: b.levelNotes?.pg ?? null, phdNote: b.levelNotes?.phd ?? null, shortNote: b.levelNotes?.short ?? null,
        };
      case 'chapters':
        return {
          ...base,
          items: await Promise.all(b.items.map(async (c) => ({
            kicker: c.kicker ?? null, title: c.title, text: c.text, points: texts(c.points), photo: await photo(c.photo), link: link(c.link), hue: c.hue ?? null,
          }))),
        };
      case 'cards':
        return {
          ...base, links: links(b.links), layout: b.layout ?? null,
          items: await Promise.all(b.items.map(async (c) => ({
            icon: c.icon ?? null, title: c.title, text: c.text, meta: c.meta ?? null, href: c.href ?? null, hue: c.hue ?? null, photo: await photo(c.photo),
          }))),
        };
      case 'leader':
        return { ...base, name: b.name, role: b.role, quote: b.quote, photo: await photo(b.photo), paragraphs: texts(b.paragraphs), link: link(b.link) };
      case 'people':
        return {
          ...base, stats: stat(b.stats), links: links(b.links),
          people: await Promise.all(b.people.map(async (p) => ({ name: p.name, role: p.role, area: p.area ?? null, href: p.href ?? null, photo: await photo(p.photo) }))),
        };
      case 'careers':
        return {
          ...base, stats: stat(b.stats), recruiters: texts(b.recruiters), links: links(b.links),
          alumni: await Promise.all((b.alumni ?? []).map(async (a) => ({ name: a.name, role: a.role, org: a.org, batch: a.batch ?? null, photo: await photo(a.photo) }))),
        };
      case 'partners':
        return {
          ...base, links: links(b.links),
          groups: await Promise.all(b.groups.map(async (g) => ({
            title: g.title,
            items: await Promise.all(g.items.map(async (it) => ({ name: it.name, note: it.note ?? null, logo: it.logo ? await upload(app, it.logo, it.name) : null }))),
          }))),
        };
      case 'news':
        return {
          ...base, links: links(b.links),
          items: await Promise.all(b.items.map(async (n) => ({ title: n.title, date: n.date, tag: n.tag, href: n.href, photo: await photo(n.photo) }))),
        };
      case 'faq':
        return { ...base, items: b.items.map((f) => ({ question: f.q, answer: f.a })) };
      default:
        throw new Error(`${s.slug}: unknown block kind "${b.kind}"`);
    }
  };
  const sections = [];
  for (const b of s.sections) sections.push(await block(b));
  return {
    slug: s.slug,
    name: s.name,
    shortName: s.shortName,
    hue: s.hue,
    hero: await upload(app, s.hero.photo.src, s.hero.photo.alt),
    heroAlt: s.hero.photo.alt || null,
    heroTitle: s.hero.title,
    heroText: s.hero.text,
    heroBadges: texts(s.hero.badges),
    sections,
    contact: {
      title: s.contact.title, text: s.contact.text, email: s.contact.email ?? null, phone: s.contact.phone ?? null,
      phoneHref: s.contact.phoneHref ?? null, place: s.contact.place, coordinator: s.contact.coordinator ?? null,
    },
    checkedOn: isoDate(s.updated),
    legacyUrl: s.legacyPath ? LIVE + s.legacyPath : null,
    seo: { metaTitle: s.seo.title, metaDescription: s.seo.description },
  };
}

/** "9 Dec 2026" → "2026-12-09"; null when the file has no parsable date. */
function isoDate(text) {
  const d = new Date(text);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/* ---------- Strapi ---------- */

/**
 * An image as an uploaded file id. `src` is a bundled image ({src: path, file: true}
 * from web-v3-loader.mjs) or a URL, downloaded first. Missing files count in stats.
 */
async function upload(app, src, alt) {
  const local = typeof src === 'object' && src?.file;
  const key = local ? `web-v3:${path.relative(WEB, src.src)}` : src;
  const existing = await app.db.query('plugin::upload.file').findOne({ where: { caption: key } });
  if (existing) {
    stats.reused++;
    return existing.id;
  }
  let file = local ? src.src : null;
  if (!local) {
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      file = path.join(os.tmpdir(), `seed-v3-${Date.now()}-${decodeURIComponent(path.basename(new URL(src).pathname))}`);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    } catch (e) {
      stats.missing++;
      console.error(`  missing ${src}: ${e.message}`);
      return null;
    }
  }
  if (!fs.existsSync(file)) {
    stats.missing++;
    console.error(`  missing ${file}`);
    return null;
  }
  const name = local ? path.basename(file) : decodeURIComponent(path.basename(new URL(src).pathname));
  const [uploaded] = await app.plugin('upload').service('upload').upload({
    data: { fileInfo: { name, alternativeText: alt || null, caption: key } },
    files: { filepath: file, originalFilename: name, mimetype: MIME[path.extname(file).toLowerCase()] || 'application/octet-stream', size: fs.statSync(file).size },
  });
  if (!local) fs.rmSync(file, { force: true });
  stats.uploaded++;
  return uploaded.id;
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
    : await service.create({ name: TOKEN_NAME, description: 'Read-only token for the web-v3 Astro build', type: 'read-only', lifespan: null });
  const lines = env.split('\n').filter((l) => l && !/^STRAPI_(URL|TOKEN)=/.test(l));
  lines.push('STRAPI_URL=http://127.0.0.1:1337', `STRAPI_TOKEN=${token.accessKey}`);
  fs.writeFileSync(ENV_FILE, lines.join('\n') + '\n');
  console.log(`  API token "${TOKEN_NAME}" ${existing ? 'regenerated' : 'created'}; written to ${path.relative(process.cwd(), ENV_FILE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

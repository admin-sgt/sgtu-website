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
const MEDIA = path.join(WEB, 'src/media/schools');
/** Between a picture's source and its size in KB, in the file's caption. src/lib/cms.ts in web-v3 reads both. */
const SIZE = ' | ';
const TOKEN_NAME = 'website-v3-build';
const LIVE = 'https://sgtuniversity.ac.in';
const MIME = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif',
  '.svg': 'image/svg+xml', '.avif': 'image/avif',
};
const NOT_SCHOOLS = new Set(['index', 'types', 'format']);

/** The words and pictures of every page and programme, noted by a build of web-v3 (see seedPageTexts). */
const PAGE_TEXT = path.join(HERE, 'page-text.json');

const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
/** --reset: page texts go back to what the site's files say. Without it, what editors changed there stays. */
const reset = process.argv.includes('--reset');
const stats = { uploaded: 0, reused: 0, missing: 0, created: 0, updated: 0, failed: 0 };

/** A school's teachers: how its list leads to the profile in team.json. */
const nameOf = (href) => href?.split('/').pop().replace(/\.html$/, '');
const TEAMS = {
  design: (p, all) => all.find((d) => d.name === p.name),
  business: (p, all) => all.find((d) => d.slug === nameOf(p.href)),
  pharmacy: (p, all) => all.find((d) => d.slug === nameOf(p.href)),
  ayurveda: (p, all) => all.find((d) => d.slug === (nameOf(p.href) === 'dr.swati' ? 'dr-swati-chauhan' : nameOf(p.href).toLowerCase())),
  medicine: (p, all) => all.find((d) => d.id === p.id),
  naturopathy: (p, all) => all.find((d) => d.slug === p.slug),
};
const facultyOf = (s) => s.sections.find((b) => b.kind === 'people' && ['people', 'faculty'].includes(b.id));

async function seedPeople(app, school, documentId) {
  const details = school.slug === 'naturopathy' ? (await source('naturopathy/team.ts')).saved : json(`${school.slug}/team.json`);
  const text = (v) => (Array.isArray(v) ? v.join('\n') : v) || null;
  let order = 0;
  for (const p of facultyOf(school).people) {
    const d = TEAMS[school.slug](p, details), slug = (d?.slug ?? d?.id ?? nameOf(p.href) ?? p.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '')).toLowerCase();
    const own = path.join(MEDIA, `medicine/faculty/${p.id}.webp`);
    const photo = p.photo ?? (school.slug === 'medicine' && fs.existsSync(own) ? { src: { src: own, file: true }, alt: '' } : null);
    await upsert(app, 'api::person.person', { slug, school: { documentId } }, {
      slug, name: p.name, designation: p.role, department: p.area ?? null, order: ++order, school: documentId, legacyUrl: p.href ?? '',
      photo: photo && (await upload(app, photo.src, photo.alt)),
      qualification: text(d?.qualification), experience: text(d?.experience), email: text(d?.email), publications: text(d?.publications), conferences: text(d?.conferences),
      registration: text(d?.registration), awardCount: text(d?.awardCount), awards: text(d?.awards), teaching: text(d?.teaching), research: text(d?.research),
      bio: d?.bio?.join('\n\n') || null,
    });
  }
  console.log(`  ${school.slug}: ${order} people`);
}

/* ---------- news and events ---------- */

const json = (file) => JSON.parse(fs.readFileSync(path.join(WEB, 'src', file), 'utf8'));
const source = (file) => import(pathToFileURL(path.join(WEB, 'src', file)).href);
const kept = (file) => ({ src: path.join(MEDIA, file), file: true });
const lastPart = (href) => decodeURIComponent(href.split('/').pop()).replace(/\.html$/, '');
const newsBlock = (s) => s.sections.find((b) => b.kind === 'news');
/** A line that starts with # is a heading, a list is a list, anything else a paragraph. */
const parts = (text) => text.map((t) => (Array.isArray(t) ? { li: t } : t.startsWith('# ') ? { h: t.slice(2) } : { p: t }));

/** Every story of a school: { href, title, date, tag?, body: Part[], photos: { src, alt }[] }, the main photo first. */
const STORIES = {
  design: (s) => {
    const texts = json('design/articles.json');
    return newsBlock(s).items.map((e) => {
      const t = texts[lastPart(e.href).replace(/-[^\x00-\x7F]+$/, '')];
      return { ...e, body: t.body, photos: [e.photo, ...t.photos.map((p) => ({ src: kept(`design/events/more/${p}.webp`), alt: '' }))] };
    });
  },
  business: () => json('business/articles.json').map((t) => ({ ...t, href: `${LIVE}/cm/news-and-events/${t.was}.html`, photos: t.photos.map((p) => ({ src: kept(`business/events/${p}.webp`), alt: '' })) })),
  pharmacy: async (s) => {
    const texts = json('pharmacy/articles.json'), { morePhotos } = await source('data/schools/pharmacy-details.ts');
    return newsBlock(s).items.map((n) => {
      const page = n.href.split('/').pop();
      return { ...n, body: texts.find((t) => t.page === page).body, photos: [n.photo, ...(morePhotos[page] ?? []).map((f) => ({ src: kept(`pharmacy/stories/${f.replaceAll(',', '').replace(/[\s-]+/g, '-')}`), alt: '' }))] };
    });
  },
  ayurveda: async () => {
    const { stories } = await source('data/schools/ayurveda-stories.ts'), { moreEvents } = await source('ayurveda/more-events.ts');
    return [...stories, ...moreEvents].map((s) => ({ ...s, href: s.page, body: parts(s.text), photos: s.photos.map((p) => ({ src: kept(`ayurveda/${s.folder ?? 'stories'}/${p.file}`), alt: p.alt })) }));
  },
  medicine: async () => (await source('data/schools/medicine-stories.ts')).stories.map((s) => ({
    ...s, href: `${LIVE}/medical/news-and-events/${encodeURIComponent(s.slug)}.html`, body: parts(s.text), photos: s.photos.map((p) => ({ src: kept(`medicine/stories/${p.file}.webp`), alt: p.alt })),
  })),
  naturopathy: () => json('data/schools/naturopathy-stories.json').map((s) => ({
    ...s, photos: s.photos.map((p) => ({ src: kept(`naturopathy/${p}`), alt: '' })),
    // Lines that start with a dot, one after another, are one list
    body: s.text.reduce((all, t) => { const last = all.at(-1); if (!t.startsWith('• ')) all.push({ p: t }); else if (last?.li) last.li.push(t.slice(2)); else all.push({ li: [t.slice(2)] }); return all; }, []),
  })),
};

/** /fnys keeps its content in a form of its own, which data/schools/naturopathy.ts also reads back: here it is as a School, like the others. */
async function naturopathy() {
  const d = await source('data/schools/naturopathy.ts');
  const pic = (file, alt = '') => ({ src: kept(`naturopathy/${file}`), alt });
  const { about, nature, learning, partners, dean, accreditations } = d;
  return {
    slug: 'naturopathy', name: 'School of Naturopathy & Yogic Sciences', shortName: 'Naturopathy', hue: 'mint', legacyPath: '/fnys/index.html', updated: '29 Dec 2026',
    hero: { title: d.hero.title, text: d.hero.text, photo: pic('hero/sculpture-1500.webp', 'The sculpture of ribbons in the hero'), badges: d.hero.recognised.map((r) => r.name.join(' ')) },
    sections: [
      { kind: 'partners', id: 'employers', title: d.employers.title, groups: [{ title: 'Employers', items: d.employers.list.map((e) => ({ name: e.name, logo: kept(`medicine/companies/${e.file}`) })) }] },
      { kind: 'intro', id: 'about', title: about.title, text: about.lead, paragraphs: about.more, stats: about.facts, photo: pic(about.photo.file, about.photo.alt) },
      { kind: 'cards', id: 'strengths', title: 'Strengths (this heading is not shown)', items: about.highlights.map((h) => ({ title: h.title, text: h.text, photo: pic(h.photo.file, h.photo.alt) })) },
      { kind: 'cards', id: 'firsts', title: 'What no other college can say (this heading is not shown)', items: about.firsts.map((f, i) => ({ title: f.claim, text: f.text, photo: i ? undefined : pic(about.factsPhoto.file, about.factsPhoto.alt) })) },
      { kind: 'cards', id: 'life', title: d.life.title, items: d.row.map((r) => ({ title: r.title, href: r.href, photo: pic(r.file, r.alt) })) },
      { kind: 'programmes', id: 'programme', title: d.programmes.title, schools: ['fnys'] },
      { kind: 'cards', id: 'treatments', title: nature.title, text: nature.lead, items: nature.items.map((n) => ({ title: n.name, meta: n.treatment, text: n.text, photo: pic(n.file, n.alt) })) },
      { kind: 'chapters', id: 'learning', title: learning.title, items: learning.stages.map((s) => ({ title: s.title, text: s.text, photo: pic(s.photo, s.alt), link: s.href && { label: s.link, href: s.href } })) },
      {
        kind: 'cards', id: 'partners', title: partners.title, links: [partners.certificate],
        items: [partners.wnf, partners.ccryn, partners.utah].map((p) => ({ title: p.name, text: p.text, href: p.href, photo: p.photo && pic(p.photo.file, p.photo.alt) })),
      },
      { kind: 'leader', id: 'dean', title: dean.title, name: dean.name, role: dean.role, quote: dean.excerpt, text: dean.message, paragraphs: dean.biography, photo: pic(dean.file) },
      { kind: 'people', id: 'faculty', title: d.faculty.title, people: d.faculty.people.map((p) => ({ ...p, href: `${LIVE}/fnys/professors/${p.slug}.html`, photo: pic(p.file) })) },
      { kind: 'cards', id: 'alumni', title: d.alumni.title, items: d.alumni.voices.map((v) => ({ title: v.name, text: v.text, photo: pic(v.file) })) },
      { kind: 'faq', id: 'faq', title: d.faq.title, items: d.faq.items },
      {
        kind: 'partners', id: 'accreditations', title: accreditations.title, links: [{ label: 'All accreditations and rankings', href: accreditations.href }],
        groups: [{ title: 'Accreditations', items: accreditations.list.map((a) => ({ name: a.name, logo: kept(`naturopathy/${a.file}`) })) }],
      },
    ],
    contact: d.contact, seo: d.seo,
    /** Shown on the School's other pages too, so Page text has them as well. */
    shared: [...d.places, ...d.albums].flatMap((p) => p.photos.map((f) => `web-v3:src/media/schools/naturopathy/${f}`)),
  };
}

/**
 * The words and pictures of the single pages, the programmes, the departments and the templates, one entry each. page-text.json is their list;
 * make it anew after words in web-v3's files have changed: in apps/web-v3, `pnpm cms:words`. A picture that a school, a teacher or a story has
 * already is left to that entry.
 */
async function seedPageTexts(app, school, documentId) {
  const list = JSON.parse(fs.readFileSync(PAGE_TEXT, 'utf8')).filter((e) => e.key.startsWith(`${school.slug}/`)), taken = new Set([...used].filter((s) => !school.shared?.includes(s)));
  let lines = 0;
  for (const e of list) {
    const before = reset ? null : await app.documents('api::page-text.page-text').findFirst({ filters: { key: e.key }, status: 'draft', populate: { words: true, pictures: { populate: ['image'] } } });
    const words = e.words.map(({ where, text }) => ({ where, original: text, text: before?.words.find((w) => w.original === text)?.text ?? text }));
    const pictures = [];
    for (const { where, source } of e.pictures) {
      if (taken.has(source)) continue;
      const now = before?.pictures.find((p) => p.source === source)?.image?.id;
      pictures.push({ where, source, image: now ?? (await upload(app, { src: path.join(WEB, source.replace('web-v3:', '')), file: true }, '')) });
    }
    lines += words.length;
    if (!words.length && !pictures.length) continue;
    await upsert(app, 'api::page-text.page-text', { key: e.key }, { key: e.key, title: `${school.shortName}: ${e.title}`, school: documentId, words, pictures });
  }
  // An entry whose page or programme is no longer there
  for (const old of await app.documents('api::page-text.page-text').findMany({ filters: { key: { $startsWith: `${school.slug}/` } }, fields: ['key'] })) {
    if (!list.some((e) => e.key === old.key)) await app.documents('api::page-text.page-text').delete({ documentId: old.documentId });
  }
  console.log(`  ${school.slug}: ${list.length} page texts, ${lines} lines`);
}

async function seedStories(app, school, documentId) {
  const list = await STORIES[school.slug](school), slugs = new Set();
  for (const s of list) {
    const slug = lastPart(s.href).normalize('NFD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (slugs.has(slug)) throw new Error(`${school.slug}: two stories called ${slug}`);
    slugs.add(slug);
    const photos = [];
    for (const p of s.photos) photos.push({ image: await upload(app, p.src, p.alt), alt: p.alt || null });
    await upsert(app, 'api::article.article', { slug, school: { documentId } }, {
      slug, title: s.title, shortTitle: s.short ?? null, date: s.date, tag: s.tag ?? null, kind: s.tag === 'News' ? 'news' : 'event', school: documentId, legacyUrl: s.href, photos,
      body: s.body.map((b) => (b.h ? `## ${b.h}` : b.li ? b.li.map((l) => `- ${l}`).join('\n') : b.p)).join('\n\n'),
    });
  }
  console.log(`  ${school.slug}: ${list.length} stories`);
}

async function main() {
  const schools = await loadSchools();
  if (!schools.length) throw new Error(`no school files matched ${only.join(', ')}`);
  // Strapi resolves its config and src/ from the working directory
  process.chdir(path.resolve(HERE, '..'));
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  try {
    for (const school of schools) {
      used.clear();
      const { documentId } = await upsert(app, 'api::school.school', { slug: school.slug }, await toCms(app, school));
      if (documentId && TEAMS[school.slug]) await seedPeople(app, school, documentId);
      if (documentId && STORIES[school.slug]) await seedStories(app, school, documentId);
      if (documentId) await seedPageTexts(app, school, documentId);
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
  if (!only.length || only.includes('naturopathy')) out.push(await naturopathy());
  return out;
}

/* ---------- data/schools/types.ts → the School type in Strapi ---------- */

const texts = (list) => (list ?? []).map((text) => ({ text }));
const links = (list) => (list ?? []).map(({ label, href }) => ({ label, href }));
const stat = (list) => (list ?? []).map(({ value, label, note }) => ({ value, label, note: note ?? null }));
const link = (l) => (l ? { label: l.label, href: l.href } : null);

/** Where a page shows its sections in another order than its file lists them: editors see them as the page has them. */
const PAGE_ORDER = {
  design: ['about', 'news', 'study', 'learning', 'studios', 'dean', 'people', 'careers', 'alumni', 'industry', 'partners', 'organisations', 'faq', 'accreditations'],
  business: ['careers', 'about', 'study', 'learning', 'partners', 'dean', 'people', 'life', 'news', 'faq', 'accreditations'],
};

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
            icon: c.icon ?? null, title: c.title, text: c.text ?? null, meta: c.meta ?? null, href: c.href ?? null, hue: c.hue ?? null, photo: await photo(c.photo),
            more: await Promise.all((c.more ?? []).map(photo)),
          }))),
        };
      case 'leader':
        return { ...base, name: b.name, role: b.role, quote: b.quote, photo: await photo(b.photo), paragraphs: texts(b.paragraphs), link: link(b.link) };
      case 'people':
        return {
          ...base, stats: stat(b.stats), links: links(b.links),
          // The faculty are entries of their own (seedPeople)
          people: TEAMS[s.slug] && b === facultyOf(s) ? [] : await Promise.all(b.people.map(async (p) => ({ name: p.name, role: p.role, area: p.area ?? null, href: p.href ?? null, photo: await photo(p.photo) }))),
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
          // Where the page lists every story, they are entries of their own (seedStories)
          items: ['design', 'pharmacy'].includes(s.slug) ? [] : await Promise.all(b.items.map(async (n) => ({ title: n.title, date: n.date, tag: n.tag, href: n.href, photo: await photo(n.photo) }))),
        };
      case 'faq':
        return { ...base, items: b.items.map((f) => ({ question: f.q, answer: f.a })) };
      default:
        throw new Error(`${s.slug}: unknown block kind "${b.kind}"`);
    }
  };
  const sections = [], order = PAGE_ORDER[s.slug] ?? [], at = (b) => (order.includes(b.id) ? order.indexOf(b.id) : Infinity);
  for (const b of [...s.sections].sort((a, b) => (at(a) === at(b) ? 0 : at(a) - at(b)))) sections.push(await block(b));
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

/** The pictures that the current school's entries have asked for, by source. */
const used = new Set();
let copies;
/** The copy of a live-site picture kept in src/media/schools, by its file name (spaces may be hyphens there). Null when there is none, or more than one. */
function keptCopy(url) {
  const tidy = (name) => name.replace(/[\s,_-]+/g, '-').toLowerCase();
  copies ??= Map.groupBy(fs.globSync('**/*.{webp,jpg,jpeg,png}', { cwd: MEDIA }), (f) => tidy(path.basename(f)));
  const found = copies.get(tidy(decodeURIComponent(path.basename(new URL(url).pathname)))) ?? [];
  return found.length === 1 ? path.join(MEDIA, found[0]) : null;
}

/**
 * An image as an uploaded file id. `src` is a bundled image ({src: path, file: true}
 * from web-v3-loader.mjs) or a URL, downloaded first. Missing files count in stats.
 */
async function upload(app, src, alt) {
  const local = typeof src === 'object' && src?.file;
  const key = local ? `web-v3:${path.relative(WEB, src.src)}` : src;
  used.add(key);
  const files = app.db.query('plugin::upload.file');
  const existing = await files.findOne({ where: { caption: { $startsWith: `${key}${SIZE}` } } });
  if (existing) {
    stats.reused++;
    return existing.id;
  }
  // A live-site picture is taken from the copy kept in src/media where there is one: faster, and some are gone from the live site
  const kept = local ? src.src : keptCopy(src);
  let file = kept;
  if (!kept) {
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
  if (!kept) fs.rmSync(file, { force: true });
  // The size tells the site whether the picture is still the imported one or an editor has replaced it
  await files.update({ where: { id: uploaded.id }, data: { caption: `${key}${SIZE}${uploaded.size}` } });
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

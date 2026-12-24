#!/usr/bin/env node
/**
 * Shortcut for what a super admin can also do in the admin panel: create an admin
 * user and their "School access" entry (Content Manager → School access).
 *
 *   node scripts/create-school-editor.js <email> <school-slug>[,<school-slug>…] [options]
 *     --sections=schoolPage,programmes,people,articles   what they may manage (default: all)
 *     --no-publish                                       drafts only
 *     --name="First Last"
 *
 * The "School editor" and "School publisher" roles come from src/index.ts; saving the
 * School access entry gives the user the right ones. A new user gets a random password,
 * printed once. Loads Strapi in-process, so it runs with the server up or down.
 */
const crypto = require('crypto');
const { compileStrapi, createStrapi } = require('@strapi/strapi');

const args = process.argv.slice(2);
const opt = (k) => args.find((a) => a.startsWith(`--${k}=`))?.split('=')[1];
const [email, schoolArg] = args.filter((a) => !a.startsWith('--'));
if (!email || !schoolArg) {
  console.error('usage: node scripts/create-school-editor.js <email> <school-slug>[,…] [--sections=…] [--no-publish] [--name="First Last"]');
  process.exit(1);
}
const SECTIONS = ['schoolPage', 'programmes', 'people', 'articles'];
const sections = (opt('sections') ?? SECTIONS.join(',')).split(',');
const unknown = sections.filter((s) => !SECTIONS.includes(s));
if (unknown.length) {
  console.error(`unknown section(s): ${unknown.join(', ')}; use ${SECTIONS.join(', ')}`);
  process.exit(1);
}
const [firstname = 'School', lastname = 'Editor'] = (opt('name') ?? '').split(' ').filter(Boolean);

async function main() {
  const app = await createStrapi(await compileStrapi()).load();
  app.log.level = 'error';
  try {
    const schools = [];
    for (const slug of schoolArg.split(',')) {
      const s = await app.documents('api::school.school').findFirst({ filters: { slug } });
      if (!s) throw new Error(`No school with slug "${slug}"`);
      schools.push(s);
    }
    const user = await ensureUser(app);
    const data = {
      user: user.id,
      schools: schools.map((s) => s.documentId),
      ...Object.fromEntries(SECTIONS.map((s) => [s, sections.includes(s)])),
      canPublish: !args.includes('--no-publish'),
    };
    const access = app.documents('api::editor-scope.editor-scope');
    const existing = await app.db.query('api::editor-scope.editor-scope').findOne({ where: { user: { id: user.id } } });
    if (existing) await access.update({ documentId: existing.documentId, data });
    else await access.create({ data: { ...data, note: 'Created by scripts/create-school-editor.js' } });
    console.log(`${email}: ${schools.map((s) => s.slug).join(', ')} · ${sections.join(', ')} · ${data.canPublish ? 'can publish' : 'drafts only'}`);
  } finally {
    await app.destroy();
  }
}

async function ensureUser(app) {
  const existing = await app.db.query('admin::user').findOne({ where: { email: email.toLowerCase() } });
  if (existing) return existing;
  // a new user needs a role to be created; the School access entry then adds "School editor"
  const role = await app.db.query('admin::role').findOne({ where: { name: 'School editor' } });
  const password = crypto.randomBytes(9).toString('base64url') + 'Aa1!';
  const user = await app.service('admin::user').create({ email, firstname, lastname, password, isActive: true, roles: [role.id] });
  console.log(`Created ${email}\n  password: ${password}\n  (shown once; change it after signing in)`);
  return user;
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});

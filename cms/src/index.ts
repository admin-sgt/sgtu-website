import type { Core } from '@strapi/strapi';
import { errors } from '@strapi/utils';
import { editorViews } from './admin-views';

/**
 * School-scoped access (Strapi Community has no per-entry RBAC, so it is built here).
 *
 * A super admin manages everything in Content Manager → "School access": one entry per
 * admin user, with the schools they may edit, which sections (school page, programmes,
 * people, articles) and whether they may publish.
 *
 * - Saving an entry gives the user the "School editor" role (read, create, edit, delete)
 *   and, when "Can publish" is ticked, the "School publisher" role (publish only), so
 *   users who may not publish never see a Publish button. Deleting the entry removes both.
 * - The roles' permissions are rebuilt at every start (so new fields are covered). Each
 *   permission carries a condition below that reads the user's School access entry.
 * - A document middleware enforces the same rules on every write by a school editor:
 *   the section must be ticked, publishing needs "Can publish", and the school must be
 *   one of theirs (filled in automatically when they have one). Strapi does not check
 *   conditions when an entry is created, so this is what stops a create.
 *
 * Super admins and other roles are not affected.
 */
type AdminUser = { id: number; email: string; roles?: { id: number; code: string }[] };
type Access = {
  schools: { documentId: string; slug: string }[];
  schoolPage: boolean;
  programmes: boolean;
  people: boolean;
  articles: boolean;
  canPublish: boolean;
};

const ROLES = {
  editor: { name: 'School editor', description: 'Reads and edits the schools given to them in Content Manager → School access. Managed automatically; do not edit.' },
  publisher: { name: 'School publisher', description: 'Publishes in the schools given to them in Content Manager → School access, when "Can publish" is ticked. Managed automatically; do not edit.' },
} as const;
const SCOPE = 'api::editor-scope.editor-scope';
const SCHOOL = 'api::school.school';
const SECTIONS = {
  'api::programme.programme': 'programmes',
  'api::person.person': 'people',
  'api::article.article': 'articles',
  'api::page-text.page-text': 'schoolPage',
} as const;
const NOTHING = { id: { $eq: -1 } };
const CM = 'plugin::content-manager.explorer.';
const MEDIA = ['plugin::upload.read', 'plugin::upload.assets.create', 'plugin::upload.assets.update', 'plugin::upload.assets.download', 'plugin::upload.assets.copy-link'];

async function accessOf(strapi: Core.Strapi, userId: number): Promise<Access | null> {
  const entry = await strapi.db.query(SCOPE).findOne({
    where: { user: { id: userId } },
    populate: { schools: { select: ['documentId', 'slug'] } },
  });
  if (!entry) return null;
  // a school has a draft and a published row; count it once
  const schools = [...new Map((entry.schools as Access['schools']).map((s) => [s.documentId, s])).values()];
  return { ...(entry as Access), schools };
}

const isSuperAdmin = (user: AdminUser) => Boolean(user.roles?.some((r) => r.code === 'strapi-super-admin'));

/** documentIds referenced by a relation value: "id", {documentId}, {connect|set: [...]}. */
function relationIds(value: unknown): string[] {
  if (!value) return [];
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(relationIds);
  if (typeof value === 'object') {
    const v = value as Record<string, unknown>;
    if (typeof v.documentId === 'string') return [v.documentId];
    return [...relationIds(v.connect), ...relationIds(v.set)];
  }
  return [];
}

/** Conditions: name → which schools pass, given the user's access. */
function conditionList() {
  const list: { name: string; displayName: string; field: 'slug' | 'school.slug'; allow: (a: Access) => boolean }[] = [
    { name: 'school-read', displayName: 'School access: read school', field: 'slug', allow: () => true },
    { name: 'school-page', displayName: 'School access: edit school page', field: 'slug', allow: (a) => a.schoolPage },
    { name: 'school-page-publish', displayName: 'School access: publish school page', field: 'slug', allow: (a) => a.schoolPage && a.canPublish },
  ];
  for (const section of Object.values(SECTIONS)) {
    list.push(
      { name: section, displayName: `School access: ${section}`, field: 'school.slug', allow: (a) => a[section] },
      { name: `${section}-publish`, displayName: `School access: publish ${section}`, field: 'school.slug', allow: (a) => a[section] && a.canPublish },
    );
  }
  return list;
}

/** A role's permissions: content actions (publish only, or everything but publish), each behind its condition. */
function rolePermissions(strapi: Core.Strapi, kind: keyof typeof ROLES) {
  const actions = strapi.service('admin::permission').actionProvider.values().filter((a: { section: string }) => a.section === 'contentTypes');
  const all = strapi.service('admin::content-type').getPermissionsWithNestedFields(actions) as {
    action: string;
    subject: string;
    properties?: { fields?: string[] };
  }[];
  const out: object[] = [];
  for (const p of all) {
    const verb = p.action.replace(CM, '');
    if ((verb === 'publish') !== (kind === 'publisher')) continue;
    const fields = p.properties?.fields;
    if (p.subject === SCHOOL) {
      const condition = { read: 'school-read', update: 'school-page', publish: 'school-page-publish' }[verb];
      if (!condition) continue; // no create or delete of schools
      // slug and the reverse relations stay read-only
      const keep = (f: string) => verb === 'read' || !['slug', 'programmes', 'people', 'articles'].includes(f.split('.')[0]);
      out.push({ ...p, properties: fields ? { ...p.properties, fields: fields.filter(keep) } : p.properties, conditions: [`api::${condition}`] });
    } else if (p.subject in SECTIONS) {
      const section = SECTIONS[p.subject as keyof typeof SECTIONS];
      if (!['read', 'create', 'update', 'delete', 'publish'].includes(verb)) continue;
      // the entries of page texts belong to pages of the site: editors change them, they neither add nor delete any
      if (p.subject === 'api::page-text.page-text' && ['create', 'delete'].includes(verb)) continue;
      out.push({ ...p, conditions: [`api::${verb === 'publish' ? `${section}-publish` : section}`] });
    }
  }
  if (kind === 'editor') out.push(...MEDIA.map((action) => ({ action, subject: null, properties: {}, conditions: [] })));
  return out;
}

async function ensureRoles(strapi: Core.Strapi) {
  const roles = strapi.service('admin::role');
  for (const kind of Object.keys(ROLES) as (keyof typeof ROLES)[]) {
    let role = await strapi.db.query('admin::role').findOne({ where: { name: ROLES[kind].name } });
    if (!role) role = await roles.create(ROLES[kind]);
    await roles.assignPermissions(role.id, rolePermissions(strapi, kind));
  }
}

/** Give or take the School editor and School publisher roles to match the user's School access. */
async function syncRole(strapi: Core.Strapi, userId: number | undefined) {
  if (!userId) return;
  const user = await strapi.db.query('admin::user').findOne({ where: { id: userId }, populate: ['roles'] });
  if (!user) return;
  const access = await accessOf(strapi, userId);
  const editor = await strapi.db.query('admin::role').findOne({ where: { name: ROLES.editor.name } });
  const publisher = await strapi.db.query('admin::role').findOne({ where: { name: ROLES.publisher.name } });
  const managed = new Set([editor?.id, publisher?.id]);
  const ids: number[] = user.roles.map((r: { id: number }) => r.id).filter((id: number) => !managed.has(id));
  if (access && editor) ids.push(editor.id);
  if (access?.canPublish && publisher) ids.push(publisher.id);
  // an admin user must keep a role: without School access the School editor role shows nothing
  if (!ids.length && editor) ids.push(editor.id);
  const now = user.roles.map((r: { id: number }) => r.id).sort().join();
  if ([...ids].sort().join() !== now) await strapi.service('admin::user').updateById(userId, { roles: ids });
}

/**
 * Admin views, applied at every start so a fresh database gets them too:
 * - each shared component's main field, which titles its collapsed rows in repeatable
 *   lists (Strapi defaults to the id, so rows like "highlights" showed blank);
 * - what an editor sees of a school, a teacher, a story and a page text (admin-views.ts);
 * - the School access screen: entry title, labels, help text, list columns, field order.
 */
const COMPONENT_TITLES: Record<string, string> = {
  'shared.key-value': 'label', 'shared.fee': 'label',
  'shared.card': 'title', 'shared.logo': 'name', 'shared.leader': 'name', 'shared.profile': 'name',
  'shared.list-section': 'title',
};
const SCOPE_FIELDS: Record<string, [label: string, description: string]> = {
  user: ['User', 'The admin user this entry is for. Create users in Settings → Users.'],
  schools: ['Schools', 'Schools this user may work on.'],
  schoolPage: ['School page', 'Edit the main page and all Page texts.'],
  programmes: ['Programmes', ''],
  people: ['People', 'Faculty profiles.'],
  articles: ['Articles', 'News, events and blogs.'],
  canPublish: ['Can publish', 'Off: drafts only. On: can also publish (gets the School publisher role).'],
  email: ['Email', 'Filled in automatically from the user.'],
  note: ['Note', ''],
};

async function configureAdminViews(strapi: Core.Strapi) {
  const cm = strapi.plugin('content-manager');
  const components = cm.service('components');
  for (const [uid, mainField] of Object.entries(COMPONENT_TITLES)) {
    const component = strapi.components[uid as keyof typeof strapi.components];
    if (!component) continue;
    const conf = await components.findConfiguration(component);
    if (conf.settings.mainField !== mainField) {
      await components.updateConfiguration(component, { ...conf, settings: { ...conf.settings, mainField } });
    }
  }
  await editorViews(strapi);

  const types = cm.service('content-types');
  const scope = strapi.contentTypes[SCOPE];
  const conf = await types.findConfiguration(scope);
  const metadatas = { ...conf.metadatas };
  for (const [field, [label, description]] of Object.entries(SCOPE_FIELDS)) {
    if (!metadatas[field]) continue;
    metadatas[field] = {
      edit: { ...metadatas[field].edit, label, description, ...(field === 'email' ? { editable: false } : {}), ...(field === 'user' ? { mainField: 'email' } : {}), ...(field === 'schools' ? { mainField: 'name' } : {}) },
      list: { ...metadatas[field].list, label },
    };
  }
  await types.updateConfiguration(scope, {
    settings: { ...conf.settings, mainField: 'email', defaultSortBy: 'email' },
    metadatas,
    layouts: {
      ...conf.layouts,
      list: ['email', 'schools', 'people', 'articles', 'canPublish'],
      edit: [
        [{ name: 'user', size: 6 }, { name: 'schools', size: 6 }],
        [{ name: 'schoolPage', size: 6 }, { name: 'people', size: 6 }],
        [{ name: 'articles', size: 6 }, { name: 'canPublish', size: 6 }],
        [{ name: 'note', size: 6 }, { name: 'email', size: 6 }],
      ],
    },
  });
}

export default {
  register({ strapi }: { strapi: Core.Strapi }) {
    strapi.documents.use(async (ctx, next) => {
      // School access entries: keep the user's role in step
      if (ctx.uid === SCOPE && ['create', 'update', 'delete'].includes(ctx.action)) {
        const params = ctx.params as { documentId?: string };
        const before = params.documentId
          ? await strapi.db.query(SCOPE).findOne({ where: { documentId: params.documentId }, populate: ['user'] })
          : null;
        const result = await next();
        const documentId = (result as { documentId?: string } | null)?.documentId;
        const after = documentId ? await strapi.db.query(SCOPE).findOne({ where: { documentId }, populate: ['user'] }) : null;
        // the email shown in the School access list follows the chosen user
        if (after && after.email !== (after.user?.email ?? null)) {
          await strapi.db.query(SCOPE).update({ where: { id: after.id }, data: { email: after.user?.email ?? null } });
        }
        await syncRole(strapi, before?.user?.id);
        if (after?.user?.id !== before?.user?.id) await syncRole(strapi, after?.user?.id);
        return result;
      }

      // Programmes, people, articles: section ticked, publish allowed, own school
      const WRITES = ['create', 'update', 'delete', 'publish', 'unpublish', 'discardDraft'];
      if (!(ctx.uid in SECTIONS) || !WRITES.includes(ctx.action)) return next();
      const state = strapi.requestContext.get()?.state as { user?: AdminUser; auth?: { strategy?: { name?: string } } } | undefined;
      const user = state?.auth?.strategy?.name === 'admin' ? state.user : undefined;
      if (!user || isSuperAdmin(user)) return next(); // scripts, API tokens and super admins
      const access = await accessOf(strapi, user.id);
      if (!access) return next(); // not a school editor; their role decides
      if (!access[SECTIONS[ctx.uid as keyof typeof SECTIONS]]) throw new errors.ForbiddenError('Your School access does not include this section.');
      if (['publish', 'unpublish'].includes(ctx.action) && !access.canPublish) throw new errors.ForbiddenError('Your School access does not allow publishing.');
      if (!['create', 'update'].includes(ctx.action)) return next();

      const allowed = new Set(access.schools.map((s) => s.documentId));
      const data = ((ctx.params as { data?: Record<string, unknown> }).data ??= {});
      const asked = relationIds(data.school);
      if (asked.some((id) => !allowed.has(id))) throw new errors.ForbiddenError('You can only add content to your own schools.');
      if (ctx.action === 'create' && asked.length === 0) {
        if (access.schools.length !== 1) throw new errors.ValidationError('Choose the school this entry belongs to.');
        data.school = access.schools[0].documentId;
      }
      return next();
    });
  },

  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const provider = strapi.service('admin::permission').conditionProvider;
    for (const c of conditionList()) {
      await provider.register({
        name: c.name,
        displayName: c.displayName,
        category: 'School access',
        async handler(user: AdminUser) {
          const access = await accessOf(strapi, user.id);
          const slugs = access && c.allow(access) ? access.schools.map((s) => s.slug) : [];
          return slugs.length ? { [c.field]: { $in: slugs } } : NOTHING;
        },
      });
    }
    await ensureRoles(strapi);
    await configureAdminViews(strapi);
    // existing entries: bring roles and the listed email in step (e.g. after this file changes)
    for (const entry of await strapi.db.query(SCOPE).findMany({ populate: ['user'] })) {
      if (entry.user && entry.email !== entry.user.email) await strapi.db.query(SCOPE).update({ where: { id: entry.id }, data: { email: entry.user.email } });
      await syncRole(strapi, entry.user?.id);
    }
  },
};

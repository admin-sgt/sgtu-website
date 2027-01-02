import type { Core } from '@strapi/strapi';

/**
 * What an editor sees in the Content Manager, applied at every start so that a fresh database has it too.
 *
 * The screens follow the school pages of web-v3: only what those pages use, in their order, with a name and a hint for each field. A field that
 * is not listed here is not shown, but it and its content stay: the School, Person and Article types still hold what the older web-v2 reads.
 */
type Field = [name: string, label: string, hint?: string, size?: 4 | 6 | 8 | 12];
type View = { title: string; fields: Field[]; list?: string[]; locked?: string[] };

const ADDRESS = 'The last part of the web address, in small letters with hyphens: dr-anita-sharma. Do not change it once the page is there.';
const OLD_ADDRESS: Field = ['legacyUrl', 'Address on the old website', 'Leave empty for a new entry. Do not change it on an existing one.', 12];

const TYPES: Record<string, View> = {
  'api::school.school': {
    title: 'name', list: ['name', 'shortName'],
    fields: [
      ['name', 'School name'], ['shortName', 'Short name'],
      ['heroTitle', 'Top of the page: title', 'A word between *stars* gets the accent colour.', 12], ['heroText', 'Top of the page: text', '', 12],
      ['hero', 'Top of the page: picture', 'On /ims, /medical and /fnys the top is a drawn scene, so this picture is not shown there.'], ['heroAlt', 'What the picture shows', 'One short sentence, for people who cannot see it.'],
      ['heroBadges', 'Top of the page: recognition', 'Short lines such as "Any Class 12 stream". Shown on /fashion, /cm and /fnys.'],
      ['sections', 'Sections of the page', 'In the order of the page. Open one to change it.'],
      ['contact', 'End of the page: contact'], ['seo', 'Google: title and description'],
      ['slug', 'Internal name', 'Do not change: the website finds the school by it.'],
    ],
  },
  'api::person.person': {
    title: 'name', list: ['name', 'designation', 'school', 'department'],
    fields: [
      ['name', 'Name'], ['designation', 'Designation', 'For example: Assistant Professor'], ['school', 'School'], ['department', 'Department', 'Exactly as the other teachers of the department have it.'],
      ['photo', 'Photo', 'Without a photo the teacher is not shown, except in Medicine.'], ['order', 'Place in the list', '1 comes first.'],
      ['qualification', 'Qualification', 'One per line.'], ['experience', 'Experience', 'For example: 5 years'], ['email', 'Email'], ['registration', 'Registration number'],
      ['publications', 'Number of publications'], ['conferences', 'Number of conferences'], ['awardCount', 'Number of awards'], ['awards', 'Awards', 'One per line.', 12],
      ['teaching', 'Subjects taught', 'One per line.'], ['research', 'Research interests', 'One per line.'], ['bio', 'About the teacher'],
      ['slug', 'Web address', ADDRESS, 12], OLD_ADDRESS,
    ],
  },
  'api::article.article': {
    title: 'title', list: ['title', 'date', 'kind', 'school'],
    fields: [
      ['title', 'Title', '', 12], ['shortTitle', 'Short title', 'For small cards. May stay empty.'], ['date', 'Date'], ['school', 'School'], ['kind', 'News or event'], ['tag', 'Label on the card', 'For example: Workshop. May stay empty.'],
      ['photos', 'Photos', 'The first is the main one. At least one is needed, except in Ayurveda and Medicine.'],
      ['body', 'Story', 'An empty line starts a new paragraph, "## " a heading, "- " a line of a list.'],
      ['slug', 'Web address', ADDRESS, 12], OLD_ADDRESS,
    ],
  },
  'api::page-text.page-text': {
    title: 'title', list: ['title', 'school'],
    fields: [['title', 'Page', '', 12], ['words', 'Texts', 'Open a line and change "Text on the page".'], ['pictures', 'Pictures']],
    locked: ['title'],
  },
};

/** What every section has: its words first, what the page needs to place it last. */
const section = (...own: Field[]): View => ({
  title: 'title',
  fields: [
    ['title', 'Heading', 'A word between *stars* gets the accent colour.', 12], ['kicker', 'Small line above the heading', 'Not every page shows it.', 12], ['text', 'Text below the heading', 'Not every page shows it.', 12],
    ...own,
    ['hidden', 'Hide this section', 'True takes it off the page.', 4], ['nav', 'Name in the menu', '', 4], ['anchor', 'Internal name', 'Do not change.', 4],
  ],
});
const LINKS: Field = ['links', 'Links'];
const PHOTO: Field = ['photo', 'Photo'];

const COMPONENTS: Record<string, View> = {
  'blocks.intro': section(['paragraphs', 'Paragraphs'], PHOTO, ['stats', 'Numbers'], ['badges', 'Recognition']),
  'blocks.programmes': section(
    ['schools', 'Internal names of the programme list', 'Do not change. The programmes themselves are in Page text.'], ['ugNote', 'Note on bachelor’s programmes'], ['pgNote', 'Note on master’s programmes'], ['phdNote', 'Note on doctoral programmes'], ['shortNote', 'Note on short courses'], LINKS,
  ),
  'blocks.chapters': section(['items', 'Parts']),
  'blocks.cards': section(['items', 'Cards'], LINKS),
  'blocks.leader': section(['name', 'Name'], ['role', 'Designation'], PHOTO, ['quote', 'Quote'], ['paragraphs', 'Full message'], ['link', 'Link']),
  'blocks.people': section(['people', 'People', 'Empty for the teachers: they are in Person. Filled for an advisory board.'], ['stats', 'Numbers'], LINKS),
  'blocks.careers': section(['recruiters', 'Companies'], ['stats', 'Numbers'], ['alumni', 'Alumni and students'], LINKS),
  'blocks.partners': section(['groups', 'Groups of partners'], LINKS),
  'blocks.news': section(['items', 'Stories chosen by hand', 'Empty when the page takes them from Article.'], LINKS),
  'blocks.faq': section(['items', 'Questions']),

  'site.card': { title: 'title', fields: [['title', 'Title or name'], ['meta', 'Small line'], ['text', 'Text', '', 12], PHOTO, ['more', 'More photos', 'Shown on /cm only.'], ['href', 'Link', '', 8], ['hue', 'Colour', 'Used on /fashion.', 4]] },
  'site.chapter': { title: 'title', fields: [['title', 'Title'], ['kicker', 'Small line above'], ['text', 'Text', '', 12], ['points', 'Points'], PHOTO, ['link', 'Link'], ['hue', 'Colour', 'Used on /fashion.']] },
  'site.photo': { title: 'alt', fields: [['image', 'Picture'], ['alt', 'What the picture shows', 'One short sentence, for people who cannot see it.']] },
  'site.stat': { title: 'label', fields: [['value', 'Number', '', 4], ['label', 'What it counts', '', 4], ['note', 'Note', 'For example the year.', 4]] },
  'site.link': { title: 'label', fields: [['label', 'Words'], ['href', 'Address']] },
  'site.partner-group': { title: 'title', fields: [['title', 'Group', '', 12], ['items', 'Partners']] },
  'site.partner': { title: 'name', fields: [['name', 'Name'], ['logo', 'Logo'], ['note', 'Note', '', 12]] },
  'site.alumnus': { title: 'name', fields: [['name', 'Name'], ['role', 'Position'], ['org', 'Company'], ['batch', 'Batch'], PHOTO] },
  'site.person': { title: 'name', fields: [['name', 'Name'], ['role', 'Designation'], ['area', 'Subject or company'], ['href', 'Link'], PHOTO] },
  'site.news-item': { title: 'title', fields: [['title', 'Title', '', 12], ['date', 'Date'], ['tag', 'Label'], ['href', 'Link', '', 12], PHOTO] },
  'site.contact': { title: 'title', fields: [['title', 'Heading', '', 12], ['text', 'Text', '', 12], ['email', 'Email'], ['place', 'Place'], ['phone', 'Phone, as written'], ['phoneHref', 'Phone, as a link', 'For example: tel:+911242278183'], ['coordinator', 'Coordinator', '', 12]] },
  'site.line': { title: 'text', fields: [['text', 'Text on the page', 'Change only this one. In a list, each new line becomes a new item.', 12], ['where', 'Where it stands'], ['original', 'First version (locked)']], locked: ['where', 'original'] },
  'site.picture': { title: 'where', fields: [['image', 'Picture'], ['where', 'Where it stands'], ['source', 'First picture (locked)', '', 12]], locked: ['where', 'source'] },
  'shared.seo': { title: 'metaTitle', fields: [['metaTitle', 'Title in Google', 'About 60 letters.', 12], ['metaDescription', 'Description in Google', 'About 155 letters.', 12]] },
  'shared.faq': { title: 'question', fields: [['question', 'Question', '', 12], ['answer', 'Answer', '', 12]] },
  'shared.list-item': { title: 'text', fields: [['text', 'Text', '', 12]] },
};

/** These take the whole width, whatever is asked. */
const WIDE = ['component', 'dynamiczone', 'richtext', 'json'];

function configured(model: { attributes: Record<string, { type: string }> }, conf: any, view: View) {
  const metadatas = { ...conf.metadatas }, rows: { name: string; size: number }[][] = [];
  let room = 0;
  for (const [name, label, hint = '', asked = 6] of view.fields) {
    const type = model.attributes[name]?.type;
    if (!type || !metadatas[name]) throw new Error(`admin-views: no field "${name}"`);
    const size = WIDE.includes(type) ? 12 : asked;
    metadatas[name] = { ...metadatas[name], edit: { ...metadatas[name].edit, label, description: hint, editable: !view.locked?.includes(name) }, list: { ...metadatas[name].list, label } };
    if (size > room) { rows.push([]); room = 12; }
    rows.at(-1)!.push({ name, size });
    room -= size;
  }
  return { settings: { ...conf.settings, mainField: view.title }, metadatas, layouts: { list: view.list ?? conf.layouts.list, edit: rows } };
}

export async function editorViews(strapi: Core.Strapi) {
  const cm = strapi.plugin('content-manager');
  for (const [service, views, models] of [['content-types', TYPES, strapi.contentTypes], ['components', COMPONENTS, strapi.components]] as const) {
    for (const [uid, view] of Object.entries(views)) {
      const model = (models as Record<string, any>)[uid], conf = await cm.service(service).findConfiguration(model);
      await cm.service(service).updateConfiguration(model, { ...conf, ...configured(model, conf, view) });
    }
  }
}

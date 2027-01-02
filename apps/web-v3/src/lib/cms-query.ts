/** What the site asks Strapi for. Shared by lib/cms.ts and integrations/cms-media.mjs, so both see the same pictures. */

/** Strapi's bracket syntax: {populate: {dean: {populate: ["photo"]}}} → populate[dean][populate][0]=photo */
export function query(params: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(params).flatMap(([k, v]) => {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v && typeof v === "object") return query(v as Record<string, unknown>, key);
    return [`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`];
  });
}

const photo = { populate: ["image"] };
const withPhoto = { populate: { photo } };

export const populate = {
  hero: true, heroBadges: true, contact: true, seo: true,
  sections: {
    on: {
      "blocks.intro": { populate: { paragraphs: true, stats: true, badges: true, photo } },
      "blocks.programmes": { populate: { schools: true, links: true } },
      "blocks.chapters": { populate: { items: { populate: { points: true, link: true, photo } } } },
      "blocks.cards": { populate: { items: { populate: { photo, more: photo } }, links: true } },
      "blocks.leader": { populate: { photo, paragraphs: true, link: true } },
      "blocks.people": { populate: { people: withPhoto, stats: true, links: true } },
      "blocks.careers": { populate: { stats: true, recruiters: true, alumni: withPhoto, links: true } },
      "blocks.partners": { populate: { groups: { populate: { items: { populate: ["logo"] } } }, links: true } },
      "blocks.news": { populate: { items: withPhoto, links: true } },
      "blocks.faq": { populate: { items: true } },
    },
  },
};

/** Everything the site reads, by its address in the API. */
export const requests = {
  schools: { populate },
  people: { populate: { photo: true, school: { fields: ["slug"] } } },
  articles: { populate: { photos: { populate: ["image"] }, school: { fields: ["slug"] } }, sort: "createdAt" },
  "page-texts": { fields: ["key", "title"], populate: { words: true, pictures: { populate: ["image"] } } },
};

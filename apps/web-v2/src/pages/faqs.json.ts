/**
 * Every FAQ as one JSON file, loaded by the admissions chat the first time a
 * visitor asks a question (so it is not in every page's HTML).
 * Short keys: s faculty slug, n faculty name, p programme, q question, a answer lines.
 */
import { faqGroups } from "@/data/faqs";

export const GET = () =>
  Response.json(
    faqGroups.flatMap((g) => g.items.map((i) => ({ id: i.id, s: g.slug, n: g.shortName, p: i.programme, q: i.q, a: i.a }))),
  );

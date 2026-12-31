/**
 * The mandatory disclosures of the dental college, from sgtuniversity.ac.in/dental/mandatory-disclosure (read 31 Dec 2026).
 * Not here: attendance registers and lists with the phone numbers of teachers and students.
 */
import data from "./data/disclosures.json";
import { HOME, link } from "./pages";
export type Doc = { x: string; href: string };
export type Disclosure = {
  slug: string; kind: "annexure1" | "annexure2" | "months"; title: string;
  rows?: { x: string; pts: string[]; docs: Doc[]; d?: string }[];
  figures?: { x: string; v: string; pts: string[]; d?: string }[];
  departments?: { x: string; pts: string[][] }[];
  docs?: Doc[];
};
export const disclosures = (data as unknown as Disclosure[]).map((d) => ({ ...d, path: `${HOME}/${d.slug}`, href: link(`${HOME}/${d.slug}`) }));

/**
 * The programmes of data/programmes.ts with the names that the CMS has for them, for the pages of the schools below. Only for what runs while
 * the site is built: a script for the browser imports data/programmes.ts, so that nothing of the CMS is sent to visitors.
 */
import { words } from "@/lib/cms";
import { programmes as listed, type Programme } from "./programmes";

export { levels, type LevelId, type Programme } from "./programmes";

/** The schools' names in the CMS. Medicine's programmes are in schools/medicine-programmes.ts. */
const inCms: Record<string, string> = { fashion: "design", cm: "business", pharmacy: "pharmacy", ims: "ayurveda", fnys: "naturopathy" };
export const programmes: Programme[] = listed.map((p) => (inCms[p.school] ? words(`${inCms[p.school]}/programmes/${p.id}`, p.name, p) : p));

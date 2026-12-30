/** Everyone who teaches here, with what each one’s own page says (profiles.json), read 29 Dec 2026. Spelling corrected; the words are the site’s. */
import type { ImageMetadata } from "astro";
import profiles from "./profiles.json";
import { dean, staff } from "./people";
import { pic } from "./pic";

const photo = (id: string): ImageMetadata | undefined => { try { return pic(`people/${id}`); } catch { return undefined; } };
type Profile = (typeof profiles)["akshita"];
export const team = staff.flatMap((s) => s.members.map((m) => ({ ...m, department: s.department, photo: photo(m.id), profile: (profiles as Record<string, Profile>)[m.id] as Profile | undefined })));
export type Person = (typeof team)[number];
/** The ones with a page of their own. */
export const profiled = team.filter((p): p is Person & { page: string; profile: Profile; photo: ImageMetadata } => !!(p.page && p.profile && p.photo));

export const deanProfile = {
  name: dean.name, role: dean.role, department: "", photo: pic("photos/dean"), page: "/bhs/meet-the-dean",
  profile: {
    years: "29", publications: "40", conferences: "115", email: "",
    qualifications: ["Ph.D.", "M.A. in Psychology", "MBA in Human Resource Management", "UGC NET"],
    bio: [] as string[],
    teaches: ["Personality development", "Counselling", "Organisational behaviour", "Culture and change"],
    studies: [...dean.studies],
  },
};
export const initials = (name: string) => name.replace(/^\S+ (\(Dr\) |\(Retd\) )?/, "").split(" ").map((w) => w[0]).join("");

/** Interests grouped in plain words. Each person is matched on what their own page says they teach and study. */
const words: [string, string, RegExp][] = [
  ["therapy", "Therapy", /therap|counsel|intervention|rehabilitation/i],
  ["brain", "Brain and cognition", /neuro|cogniti|eeg|brain|eye tracking|insomnia|biopsych/i],
  ["health", "Health and well-being", /health|well-being|stress|optimism|mindful|body image|medicine/i],
  ["social", "Society and relationships", /social (psych|media)|relationship|gender|parent|peace|cultur|divorce/i],
  ["work", "Work and organisations", /organi[sz]ation|workplace|behaviour at work|human resource|decision/i],
  ["young", "Children and young people", /child|adolesc|youth|autism|develop?mental/i],
];
export const interests = words.map(([id, label]) => ({ id, label }));
export const matches = (p: Person) => { const text = [p.studies, ...(p.profile?.studies ?? []), ...(p.profile?.teaches ?? [])].join("; "); return words.filter(([, , re]) => re.test(text)).map(([id]) => id); };

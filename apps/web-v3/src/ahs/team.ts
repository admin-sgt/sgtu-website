/** The faculty's 61 members, condensed from their profiles on sgtuniversity.ac.in/ahs/professors/. Order and departments follow the home page. */
import type { DeptId } from "./departments";
import data from "./team.json";

export type Member = {
  slug: string; name: string; role: string; dept: DeptId;
  /** Head of department. */
  head: boolean;
  photo: boolean;
  qualifications: string[];
  experience?: string; publications?: string; conferences?: string; awards?: string; honours?: string[];
  /** Only addresses at the university's own domain are shown. */
  email?: string;
  bio: string[];
  teaching?: string[]; research?: string[];
};
export const team = data as Member[];
export const memberUrl = (m: Pick<Member, "slug">) => `/ahs/professors/${m.slug}`;
export const memberPhoto = (m: Member) => (m.photo ? `/ahs/img/faculty/${m.slug}.jpg` : undefined);
/** For a person without a photograph. */
export const monogram = (m: Member) => m.name.replace(/^(Dr|Mr|Mrs|Ms|Miss)\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("");
/** Heads first, then the rest in the order of the home page. */
export const membersOf = (dept: DeptId) => team.filter((m) => m.dept === dept).sort((a, b) => Number(b.head) - Number(a.head));

export const dean = {
  name: "Prof. (Dr.) A. Selvapandiyan",
  role: "Dean, Faculty of Allied Health Sciences",
  email: "dean.fahs@sgtuniversity.org",
  href: "/ahs/meet-the-dean",
  photo: "/ahs/img/dean.jpg",
};

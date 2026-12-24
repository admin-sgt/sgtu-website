/**
 * The Future Students shortlist, shared by the journey and decision pages.
 * Kept in the URL (?p=a,b,c) so a shortlist can be shared or bookmarked, and
 * mirrored in localStorage so it survives moving between pages.
 */
const KEY = "sgtu-shortlist";
const ANSWERS = "sgtu-journey";

export type Answers = { stage?: string; interest?: string; priority?: string };

const read = <T>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode: the URL still carries the state */
  }
};

export const loadShortlist = (valid: Set<string>, max: number): string[] => {
  const fromUrl = new URLSearchParams(location.search).get("p");
  const ids = fromUrl !== null ? fromUrl.split(",") : read<string[]>(KEY, []);
  return [...new Set(ids)].filter((id) => valid.has(id)).slice(0, max);
};
export const saveShortlist = (ids: string[]) => write(KEY, ids);

export const loadAnswers = (): Answers => {
  const q = new URLSearchParams(location.search);
  const saved = read<Answers>(ANSWERS, {});
  return {
    stage: q.get("stage") ?? saved.stage,
    interest: q.get("interest") ?? saved.interest,
    priority: q.get("priority") ?? saved.priority,
  };
};
export const saveAnswers = (a: Answers) => write(ANSWERS, a);

/** Query string for the current state, without empty values. */
export const stateQuery = (a: Answers, ids: string[]) => {
  const q = new URLSearchParams();
  if (a.stage) q.set("stage", a.stage);
  if (a.interest) q.set("interest", a.interest);
  if (a.priority) q.set("priority", a.priority);
  if (ids.length) q.set("p", ids.join(","));
  const s = q.toString();
  return s ? `?${s}` : "";
};

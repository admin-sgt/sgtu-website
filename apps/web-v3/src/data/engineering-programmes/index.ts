/**
 * Collects every programme detail file in this folder. Each `<slug>.ts` exports
 * a `programme: ProgrammeDetail`; drop a new file in and it is picked up here and
 * built into a page at /engineering/programmes/<slug> automatically.
 */
import type { ProgrammeDetail } from "./types";

const modules = import.meta.glob<{ programme: ProgrammeDetail }>("./*.ts", {
  eager: true,
});

export const programmeDetails: ProgrammeDetail[] = Object.entries(modules)
  // Skip the shared files that aren't a programme.
  .filter(([path]) => !/\/(types|index)\.ts$/.test(path))
  .map(([, m]) => m.programme)
  .filter((p): p is ProgrammeDetail => Boolean(p))
  .sort((a, b) => a.name.localeCompare(b.name));

export function getProgramme(slug: string): ProgrammeDetail | undefined {
  return programmeDetails.find((p) => p.slug === slug);
}

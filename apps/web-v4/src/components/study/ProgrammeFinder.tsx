/**
 * Every programme, grouped by faculty, with search and filters.
 *
 * Without JavaScript this is the full list, grouped by faculty. With it, the
 * filter panel appears: search, level, subject area and faculty. The counts on
 * each filter show how many programmes it would leave, and the state is kept
 * in the URL (?q=&level=&area=&school=) so a filtered view can be shared.
 * Any link on the page with data-pf-level / data-pf-area / data-pf-school sets
 * the filters instead of reloading the page.
 *
 * This server component prepares the list (and each programme's search text);
 * ProgrammeFinderView renders it and holds the filter state.
 */
import ProgrammeFinderView, { type FinderGroup } from "./ProgrammeFinderView";
import { clusters, faculties, live } from "@/data/site";
import { levels, programmes, type LevelId } from "@/data/programmes";
import { searchText } from "@/scripts/programme-search";

const fee = (file: string) => live(`/assets/docs/fees/${file}.pdf`);
const fees: Record<string, string> = {
  agri: fee("agricultural-science"), ahs: fee("allied-health-science"), bhs: fee("behavioural-science"),
  cm: fee("commerce-and-management-2025"), dental: fee("dental-science"), education: fee("faculty-of-education"),
  engineering: fee("engineering"), fashion: fee("fashion-design"), htm: fee("hotel-and-tourism-management"),
  ims: fee("indian-medical-system"), law: fee("law"), masscomm: fee("mass-communication"),
  medical: fee("medicine-and-health-sciences"), fnys: fee("naturopathy"), nursing: fee("nursing"),
  pharmacy: fee("pharmacy"), physiotherapy: fee("physiotherapy"), science: fee("faculty-of-science"),
};

const levelById = Object.fromEntries(levels.map((l) => [l.id, l])) as Record<LevelId, (typeof levels)[number]>;
const order: Record<LevelId, number> = { ug: 0, pg: 1, phd: 2, short: 3 };
const clusterById = Object.fromEntries(clusters.map((c) => [c.id, c]));

const groups: FinderGroup[] = faculties.map((f) => ({
  slug: f.slug,
  name: f.name,
  cluster: f.cluster,
  area: clusterById[f.cluster].label,
  hue: clusterById[f.cluster].accent,
  siteHref: live(`/${f.slug}`),
  feesHref: fees[f.slug],
  items: programmes
    .filter((p) => p.school === f.slug)
    .map((p, i) => ({ p, i }))
    .sort((a, b) => order[a.p.level] - order[b.p.level] || a.i - b.i)
    .map(({ p }) => {
      const level = levelById[p.level];
      const extra = [f.name, level.label, ...(p.specialisations ?? []), ...(p.tags ?? [])];
      return {
        id: p.id,
        href: live(p.href),
        name: p.name,
        degree: p.degree,
        subject: p.subject,
        duration: p.duration,
        level: p.level,
        specialisations: p.specialisations,
        tags: p.tags,
        search: searchText({ degree: p.degree, subject: p.subject, name: p.name, extra }),
      };
    }),
}));

export default function ProgrammeFinder() {
  return <ProgrammeFinderView groups={groups} total={programmes.length} />;
}

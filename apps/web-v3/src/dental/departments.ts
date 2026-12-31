/** The nine departments and the pages below them, each from its own page on sgtuniversity.ac.in/dental/departments (read 31 Dec 2026). */
import { deptChart, depts, type DeptId } from "./content";
import pagesData from "./data/department-pages.json";
import data from "./data/departments.json";
import { shot, type Item, type Section, type Shot } from "./media";
import { DEPARTMENTS, link } from "./pages";
import { teachersOf } from "./team";

type Doc = { x: string; href: string };
const order = Object.keys(depts) as DeptId[];
const list = [...data].sort((a, b) => order.indexOf(a.id as DeptId) - order.indexOf(b.id as DeptId));
export const departments = list.map((d) => {
  const id = d.id as DeptId, chart = deptChart.find((c) => c.id === id)!;
  return {
    id, slug: d.slug, path: `${DEPARTMENTS}/${d.slug}`, href: link(`${DEPARTMENTS}/${d.slug}`), name: d.title, photo: shot(d.photo), sections: d.sections as Section[], docs: d.docs as Doc[],
    does: chart.does, points: chart.points, head: { name: chart.head.replace(/^Dr (?=\w)/, "Dr. "), role: chart.role.replace(/^Prof and/, "Professor and") }, teachers: teachersOf(id),
  };
});
export type Department = (typeof departments)[number];
export const departmentPages = pagesData.map((p) => {
  const dept = departments.find((d) => d.id === p.dept)!;
  return { slug: p.slug, path: `${DEPARTMENTS}/${p.slug}`, href: link(`${DEPARTMENTS}/${p.slug}`), dept, title: p.title, short: p.short, photo: p.photo ? shot(p.photo) : dept.photo, sections: p.sections as Section[], docs: p.docs as Doc[] };
});
export type DepartmentPage = (typeof departmentPages)[number];
export const pagesOf = (id: DeptId) => departmentPages.filter((p) => p.dept.id === id);
/** The questions patients and students ask, from the department's own page of questions. */
export const asked = (id: DeptId) => pagesOf(id).flatMap((p) => p.sections).flatMap((s) => s.items).flatMap((i: Item) => (i.t === "qa" ? i.items : []));
export type { Shot };

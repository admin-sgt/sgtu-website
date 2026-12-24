/**
 * Header and "Menu & search" content for v3.
 *
 * Every link below was taken from sgtuniversity.ac.in (header, footer and
 * homepage, read 4 Dec 2026) or from the v2 data. Links marked INTERIM point at
 * the closest real page until v3 has its own; review them before launch.
 */
import type { ImageMetadata } from "@/lib/image";
import { clusters, faculties, facultyUrl, site } from "./site";

import airVisit from "@/media/menu/air-visit.jpg";
import engineersDay from "@/media/menu/engineers-day-2026.jpg";
import museo from "@/media/menu/museo-camera.jpg";
import ultratech from "@/media/menu/ultratech-mou.jpg";
import womenastic from "@/media/menu/womenastic.jpg";
import nursingAward from "@/media/menu/nursing-award.jpg";
import bindal from "@/media/menu/justice-rajesh-bindal.jpg";
import diwali from "@/media/menu/diwali.jpg";
import synergy from "@/media/menu/synergy-rocket.jpg";
import holi from "@/media/holi.jpg";
import medical from "@/media/medical-patient-care.jpg";
import lectureHall from "@/media/lecture-hall.jpg";
import walking from "@/media/students-walking.jpg";
import library from "@/media/library.jpg";

/** `hue` colours the link's marker (data-hue in site.css), e.g. a faculty's family colour. */
export type MenuLink = { label: string; href: string; hue?: string };

const u = (path: string) => `https://sgtuniversity.ac.in${path}`;

/* ── Header ────────────────────────────────────────────────────────── */

export const primaryLinks: (MenuLink & { icon: string })[] = [
  { label: "Study", href: "/study", icon: "book-open" },
  { label: "Apply", href: site.admissionsUrl, icon: "rocket" },
  // INTERIM: Stories opens news and events until v3 has its own stories page
  // (News / Events / Today / Stories) combining news, events and blogs.
  { label: "Stories", href: u("/life-at-sgt/news-and-events/index"), icon: "heart" },
];

/**
 * "Info for": quick journeys by audience. Each ends on the page where that
 * visitor acts (apply, enquire, sign in). Labels in Title Case.
 * INTERIM: several point at the nearest existing page until v3 has its own.
 */
export const infoFor: (MenuLink & { icon: string; hint: string })[] = [
  { label: "Future Students", href: "/for/future-students", icon: "graduation-cap", hint: "Find your programme in three questions" },
  { label: "International Students", href: u("/office-of-external-affairs.html"), icon: "globe", hint: "Admissions, visas and exchanges" },
  { label: "Parents & Guardians", href: "/for/parents", icon: "heart", hint: "Fees, safety, hostels and a campus visit" },
  { label: "Current Students", href: u("/life-at-sgt/student-welfare-centre.html"), icon: "book-open", hint: "Portal, exams and student support" },
  { label: "Researchers & PhD Applicants", href: u("/research/introduction.html"), icon: "flask", hint: "Ph.D. admissions and collaborations" },
  { label: "Alumni", href: u("/alumni.html"), icon: "users", hint: "Stay connected and give back" },
  { label: "Employers & Recruiters", href: u("/corporate-resource-center.html"), icon: "building", hint: "Hire our graduates and interns" },
  { label: "Faculty & Staff", href: "https://erp.sgtu.in/", icon: "login", hint: "ERP sign-in and staff services" },
];

/** The last row of "Info for": everyone else (media, partners, vendors, visitors, job seekers). */
export const infoForOther = { label: "Other", href: u("/contact-us.html"), icon: "message", hint: "Media, partners, jobs and anything else" };

/* ── Main menu tab ─────────────────────────────────────────────────── */

/** A titled group of links inside a section, e.g. a family of faculties. */
export type MenuGroup = { label: string; hue?: string; links: MenuLink[] };
export type MenuSection = { label: string; href?: string; links?: MenuLink[]; groups?: MenuGroup[] };

export const mainMenu: MenuSection[] = [
  {
    label: "About SGTU",
    links: [
      { label: "Our university", href: u("/about/our-university.html") },
      { label: "Our Chancellor", href: u("/about/our-chancellor.html") },
      { label: "Our Vice Chancellor", href: u("/about/our-vice-chancellor.html") },
      { label: "Organisational structure", href: u("/about/organizational-structure.html") },
      { label: "Accreditation and rankings", href: u("/about/accreditations-ranking.html") },
      { label: "Regulations and policies", href: u("/about/regulations-policies.html") },
      { label: "NIRF", href: u("/about/nirf.html") },
      { label: "Annual report", href: u("/annual-report.html") },
    ],
  },
  {
    label: "School/Faculty",
    links: [
      { label: "Study at SGT", href: u("/academics/study-at-sgt.html") },
    ],
    // The four families, as on the home page; faculties A-Z inside each, in the family's colour.
    groups: clusters.map((c) => ({
      label: c.label,
      hue: c.accent,
      links: faculties
        .filter((f) => f.cluster === c.id)
        .sort((a, b) => a.name.localeCompare(b.name, "en"))
        .map((f) => ({ label: f.name, href: facultyUrl(f.slug), hue: c.accent })),
    })),
  },
  {
    label: "Admissions",
    links: [
      { label: "Admissions overview", href: "/admissions" },
      { label: "Admission procedure", href: u("/admissions/admission-procedure.html") },
      { label: "All programmes", href: "/study" },
      { label: "MBBS / BAMS / BDS", href: u("/admissions/admit-for-mbbs-bams-bds.html") },
      { label: "MD / MS / MDS", href: u("/admissions/admit-for-md-ms-mds.html") },
      { label: "CUET counselling", href: u("/admissions/cuet-counseling-guidelines.html") },
      { label: "PhD admissions", href: u("/research/phd.html") },
      { label: "Scholarship policy 2026-27", href: u("/about/docs/scholarship-policy-2026-27-I.pdf") },
      { label: "Apply online", href: site.applyUrl },
      { label: "SGT Online", href: "https://sgtonline.in/" },
    ],
  },
  {
    label: "Research",
    links: [
      { label: "Research at SGT", href: u("/research/introduction.html") },
      { label: "Projects", href: u("/research/projects.html") },
      { label: "Publications", href: u("/research/publications.html") },
      { label: "Central Sophisticated Instrumentation Facility", href: u("/research/research-labs.html") },
      { label: "IPR cell", href: u("/research/ipr") },
      { label: "Ramanujan Research Centre", href: u("/ramanujan-research-centre.html") },
      { label: "Innovation @ SGTU", href: "https://www.acicsgtu.xyz/" },
      { label: "Institution's Innovation Council", href: "https://iic.sgtuniversity.ac.in/" },
    ],
  },
  {
    label: "Campus Life",
    links: [
      { label: "Student Welfare Centre", href: u("/life-at-sgt/student-welfare-centre.html") },
      { label: "Accommodation", href: u("/life-at-sgt/accommodation.html") },
      { label: "Synergy", href: u("/life-at-sgt/synergy.html") },
      { label: "Academic clubs", href: u("/academic-clubs.html") },
      { label: "News and events", href: u("/life-at-sgt/news-and-events/index.html") },
      { label: "Blogs", href: u("/life-at-sgt/blogs.html") },
      { label: "Nurturing environment", href: u("/nurturing-environment.html") },
      { label: "Green environment", href: u("/green-environment.html") },
    ],
  },
  { label: "International Collaborations", href: u("/office-of-external-affairs.html") },
  {
    label: "Careers",
    links: [
      { label: "Jobs at SGT University", href: u("/careers.html") },
      { label: "Centre for Career Advancement", href: u("/corporate-resource-center.html") },
      { label: "Student Training & Development Centre", href: u("/stdc/index.html") },
    ],
  },
  {
    label: "IQAC",
    links: [
      { label: "IQAC home", href: "https://iqac1.sgtuniversity.ac.in/" },
      { label: "Event calendar", href: "https://iqac1.sgtuniversity.ac.in/event_calendar.html" },
      { label: "Feedback", href: "https://iqac1.sgtuniversity.ac.in/feedback.html" },
      { label: "Public self-disclosure", href: u("/public-self-disclosure") },
      { label: "Mandatory disclosure", href: u("/mandatory-disclosure") },
    ],
  },
];

/** INTERIM: there is no athletics page yet; Student Welfare runs sport. */
export const athletics: MenuLink = { label: "SGTU Athletics", href: u("/life-at-sgt/student-welfare-centre.html") };

export const importantLinks: MenuLink[] = [
  { label: "Contact us", href: u("/contact-us.html") },
  { label: "Get directions", href: "https://maps.app.goo.gl/87184r231fRBWEc37" },
  { label: "Campus map", href: u("/assets/docs/SGT-University-Map.pdf") },
  { label: "Academic calendar", href: u("/academic-calendar.html") },
  { label: "Exam corner", href: u("/academics/examination.html") },
  { label: "ERP login", href: "https://erp.sgtu.in/" },
  { label: "Grievances and complaints", href: u("/grievance-complaints.html") },
  { label: "Alumni", href: u("/alumni.html") },
  { label: "Tenders", href: u("/tenders.html") },
];

/* ── Search tab ────────────────────────────────────────────────────── */

/** Site search runs on Google, limited to the university's domain, until v3 has its own. */
export const searchAction = { url: "https://www.google.com/search", site: "sgtuniversity.ac.in" };

export const popularSearches: MenuLink[] = [
  { label: "About SGTU", href: u("/about/our-university.html") },
  { label: "Accommodations", href: u("/life-at-sgt/accommodation.html") },
  { label: "Transport", href: u("/life-at-sgt/accommodation.html#easeofaccess") },
  { label: "Careers", href: u("/careers.html") },
];

/* ── Tools & resources tab ─────────────────────────────────────────── */

export type Tool = MenuLink & { icon: string };

export const tools: Tool[] = [
  { label: "Library & Information Centre", href: u("/about/library.html"), icon: "library" },
  { label: "ERP login for students and staff", href: "https://erp.sgtu.in/", icon: "login" },
  { label: "Transportation", href: u("/life-at-sgt/accommodation.html#easeofaccess"), icon: "bus" },
  { label: "Email", href: "mailto:info@sgtuniversity.org", icon: "mail" }, // INTERIM: no webmail link published
  { label: "Virtual Campus Tour", href: "/virtual-tour", icon: "compass" },
  { label: "Clubs & Societies", href: u("/academic-clubs.html"), icon: "users" },
  { label: "Student Welfare", href: u("/life-at-sgt/student-welfare-centre.html"), icon: "heart" },
  { label: "Centres of Excellence", href: "/#centres", icon: "award" },
  { label: "Research", href: u("/research/introduction.html"), icon: "flask" },
  { label: "SGT Hospital", href: "https://www.sgthospital.org/", icon: "hospital" },
  { label: "News & Events", href: u("/life-at-sgt/news-and-events/index.html"), icon: "newspaper" },
];

/* ── Story cards (left pane) ───────────────────────────────────────── */

/**
 * Tag colours: each kind of story gets its own accent, wherever it appears
 * (homepage news, the menu's story cards). Values name a brand colour family.
 */
const tagTones: Record<string, string> = {
  News: "blue", Achievement: "gold", Event: "magenta", Festival: "mint", Fest: "mint",
  Alumni: "sky", Opinion: "pesto", Blog: "pesto", "Web stories": "cyan", Press: "blue",
};
export const toneOf = (tag: string) => tagTones[tag] ?? "cyan";

export type Card = { title: string; href: string; tag: string; image: ImageMetadata; alt: string };
export type StorySection = { id: string; label: string; more: MenuLink; cards: Card[] };

const news = {
  bindal: { title: "Justice Rajesh Bindal, former Supreme Court judge, joins the School of Law", href: "https://www.linkedin.com/posts/sgt-university-faculty-of-law_sgtuniversity-schooloflaw-legaleducation-activity-7491852596597411840-VLRF/", tag: "News", image: bindal, alt: "Justice Rajesh Bindal" },
  ultratech: { title: "SGT University signs an MoU with UltraTech Cement", href: u("/engineering/news-and-events/sgt-university-ultratech-cement-mou-centre-of-excellence"), tag: "News", image: ultratech, alt: "SGT University and UltraTech Cement representatives at the MoU signing" },
  nursing: { title: "School of Nursing wins at the ICC National Nursing Excellence Awards 2026", href: u("/nursing/news-and-events/winner-at-the-icc-national-nursing-excellence-awards-2026"), tag: "Achievement", image: nursingAward, alt: "School of Nursing team receiving the ICC award" },
  impact: { title: "61st in the world for Good Health in the THE Impact Rankings 2026", href: u("/life-at-sgt/blogs/sgt-university-ranked-among-the-worlds-top-universities-in-the-impact-rankings-2026.html"), tag: "Achievement", image: medical, alt: "Medical students attending to a patient on the ward" },
  womenastic: { title: "Alumni start-up Womenastic named among India's top six at UNDP Youth Co 2026", href: u("/life-at-sgt/news-and-events/womenastic-top-6-startup-undp-2026"), tag: "Alumni", image: womenastic, alt: "The Womenastic founders" },
  air: { title: "Media students explore professional broadcasting at All India Radio", href: u("/masscomm/news-and-events/smcf-students-explore-professional-broadcasting-all-india-radio"), tag: "Event", image: airVisit, alt: "Students at All India Radio, New Delhi" },
  engineers: { title: "Engineers' Day 2026", href: u("/engineering/news-and-events/engineers-day-2026"), tag: "Event", image: engineersDay, alt: "Engineers' Day 2026 at SGT University" },
  museo: { title: "Media students meet Museo Camera founder Aditya Arya", href: u("/masscomm/news-and-events/experiential-learning-smcf-students-museo-camera-aditya-arya"), tag: "Event", image: museo, alt: "Students at the Museo Camera museum" },
} satisfies Record<string, Card>;

export const storySections: StorySection[] = [
  {
    id: "news",
    label: "News",
    more: { label: "All news", href: u("/life-at-sgt/news-and-events/index.html") },
    cards: [news.impact, news.bindal, news.ultratech, news.nursing, news.womenastic, news.air],
  },
  {
    id: "events",
    label: "Events",
    more: { label: "Event calendar", href: "https://iqac1.sgtuniversity.ac.in/event_calendar.html" },
    cards: [
      news.air,
      news.engineers,
      news.museo,
      { title: "Two days of Diwali festivities on campus", href: u("/life-at-sgt/news-and-events/sgt-university-celebrates-diwali-with-two-days-of-festivities-and-togetherness.html"), tag: "Festival", image: diwali, alt: "Students and staff light the ceremonial lamp at the Diwali celebration" },
      { title: "Synergy at SGT University", href: u("/life-at-sgt/synergy.html"), tag: "Fest", image: synergy, alt: "A rocket display at Synergy" },
      { title: "Holi on campus", href: u("/life-at-sgt/news-and-events/index.html"), tag: "Festival", image: holi, alt: "Students celebrating Holi with coloured powder" },
    ],
  },
  {
    id: "today",
    label: "Today",
    more: { label: "Read SGT Times", href: "https://sgttimes.com/" },
    // The most recent dated items, newest first.
    cards: [news.air, news.engineers, news.museo, news.ultratech, news.womenastic, news.nursing],
  },
  {
    id: "stories",
    label: "Stories",
    more: { label: "All stories", href: u("/life-at-sgt/blogs.html") },
    cards: [
      news.womenastic,
      news.impact,
      { title: "Expert Voices from SGT faculty", href: u("/expert-voices.html"), tag: "Opinion", image: lectureHall, alt: "A lecture in progress" },
      { title: "SGTU web stories", href: u("/sgtu-web-stories.html"), tag: "Web stories", image: walking, alt: "Students walking together on campus" },
      { title: "Campus blogs", href: u("/life-at-sgt/blogs.html"), tag: "Blog", image: library, alt: "Students reading in the library" },
      news.bindal,
    ],
  },
];

/* ── A-Z index ─────────────────────────────────────────────────────── */

const azExtra: MenuLink[] = [
  { label: "Disclaimer", href: u("/disclaimer.html") },
  { label: "Privacy policy", href: u("/privacy-policy.html") },
  { label: "Terms of use", href: u("/terms-of-use.html") },
  { label: "FAQs", href: u("/faq.html") },
  { label: "Holiday list 2026", href: u("/assets/docs/list-of-holidays-2026.pdf") },
  { label: "Internal Complaints Committee", href: u("/internal-compliants-committee.html") },
  { label: "SGT Times", href: "https://sgttimes.com/" },
  { label: "Women's Study Centre", href: u("/womens-study-center.html") },
  { label: "SGT ka Sparsh", href: u("/sgt-ka-sparsh.html") },
  { label: "UGC e-Samadhan", href: "http://samadhaan.ugc.ac.in/" },
  { label: "Swayam", href: "https://swayam.gov.in/" },
];

/** Every header, menu and footer link once, A to Z. */
export function azIndex(extra: MenuLink[] = []): { letter: string; links: MenuLink[] }[] {
  const all = [
    ...primaryLinks.filter((l) => l.label !== "Apply").map(({ label, href }) => ({ label, href })),
    ...infoFor.map((l) => ({ label: `Info for ${l.label}`, href: l.href })),
    ...mainMenu.flatMap((s) => (s.links || s.groups ? [...(s.links ?? []), ...(s.groups ?? []).flatMap((g) => g.links)] : [{ label: s.label, href: s.href! }])),
    athletics,
    ...importantLinks,
    ...tools.map(({ label, href }) => ({ label, href })),
    ...azExtra,
    ...extra,
  ];
  const byLabel = new Map<string, MenuLink>();
  for (const l of all) {
    const key = l.label.toLowerCase();
    if (!byLabel.has(key)) byLabel.set(key, l);
  }
  const sorted = [...byLabel.values()].sort((a, b) => a.label.localeCompare(b.label, "en-IN"));
  const groups = new Map<string, MenuLink[]>();
  for (const l of sorted) {
    const letter = /[a-z]/i.test(l.label[0]) ? l.label[0].toUpperCase() : "#";
    groups.set(letter, [...(groups.get(letter) ?? []), l]);
  }
  return [...groups].map(([letter, links]) => ({ letter, links }));
}

import type { NavLink } from "./types";

export const site = {
  name: "SGT University",
  fullName: "Shree Guru Gobind Singh Tricentenary University",
  url: "https://sgtuniversity.ac.in",
  motto: ["Leadership", "Innovation", "Ethics"],
  tagline: "Determined to excel",
  description:
    "SGT University, Gurugram: a NAAC A+ accredited multidisciplinary university with 19 faculties, 200+ programmes and a tertiary-care teaching hospital in Delhi NCR.",
  applyUrl:
    "https://admission.sgtuniversity.ac.in/?utm_source=Website&utm_medium=Website_Apply_Now&utm_campaign=Direct_Portal_Registration",
  onlineUrl: "https://sgtonline.in/",
  iqacUrl: "https://iqac1.sgtuniversity.ac.in/",
  programmesUrl: "https://sgtuniversity.ac.in/list-of-programmes",
  tollFree: "1800 102 5661",
  tollFreeHref: "tel:18001025661",
  address: {
    line1: "Gurgaon–Badli Road, Chandu, Budhera",
    city: "Gurugram",
    region: "Haryana",
    postcode: "122505",
    country: "India",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/sgtuniversity/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/school/sgt-university/" },
    { label: "YouTube", href: "https://www.youtube.com/@SGTUniversityGurgaonNCR" },
    { label: "Facebook", href: "https://www.facebook.com/sgtuniversitygurgaon" },
    { label: "X", href: "https://twitter.com/SGTUniversity" },
  ] satisfies NavLink[],
};

/**
 * Pages on the live site that this build has no page for yet. They point at the live site (verified 200 on 17 Oct 2026; directory-style
 * pages need their trailing slash there). Swap for internal routes as new
 * pages ship.
 */
const live = (path: string) => `${site.url}${path}`;
export const links = {
  programmes: live("/list-of-programmes"),
  admissions: live("/admissions/admission-procedure"),
  research: live("/research/introduction"),
  campusLife: live("/life-at-sgt/student-welfare-centre"),
  about: live("/about/our-university"),
  leadership: live("/about/organizational-structure"),
  accreditation: live("/about/accreditations-ranking"),
  news: live("/life-at-sgt/news-and-events/"),
  placements: live("/corporate-resource-center"),
  alumni: live("/alumni"),
  contact: live("/contact-us"),
  careers: live("/careers"),
  impact: live("/life-at-sgt/blogs/sgt-university-ranked-among-the-worlds-top-universities-in-the-impact-rankings-2026"),
  school: (slug: string) => live(`/${slug}/`),
};

/** Header bar. Kept short on purpose; the full map lives in the menu overlay. */
export const primaryNav: NavLink[] = [
  { label: "Programmes", href: "/catalogue" },
  { label: "Admissions", href: "/admissions" },
  { label: "Research", href: "/research" },
  { label: "Campus Life", href: "/life" },
  { label: "About", href: links.about },
];

export const menuNav: (NavLink & { note: string; image: string })[] = [
  { label: "Programmes", href: "/catalogue", note: "19 faculties · 200+ programmes", image: "/media/photos/engineering-ai-lab.jpg" },
  { label: "Admissions", href: "/admissions", note: "How to apply, fees, visits and contact", image: "/media/photos/graduate-portrait.jpg" },
  { label: "AI at SGT", href: "/ai-sgt", note: "Learn with AI in every degree", image: "/media/photos/research-cell-culture.jpg" },
  { label: "Campus Life", href: "/life", note: "Clubs, festivals, sport, NCC", image: "/media/photos/fest-cheering.jpg" },
  { label: "Virtual Tour", href: "/tour", note: "Drive through the campus, see the labs", image: "/media/photos/campus-road.jpg" },
  { label: "News & Events", href: links.news, note: "What is happening on campus", image: "/media/photos/convocation-caps.jpg" },
];

export const menuColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Study",
    links: [
      { label: "How to apply", href: "/admissions#apply" },
      { label: "Find a degree", href: "/find-degree" },
      { label: "Compare programmes", href: "/compare" },
      { label: "Estimate costs", href: "/cost" },
      { label: "Course AI cases", href: "/course-ai" },
      { label: "SGT Online", href: "/online" },
      { label: "Apply online", href: site.applyUrl, external: true },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "SGT Days", href: "/sgt-days" },
      { label: "Synergy 2026", href: "/synergy-2026" },
      { label: "Campus labs", href: "/campus" },
      { label: "Your visit plan", href: "/plan" },
      { label: "Counselling", href: "/counselling" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Research", href: "/research" },
      { label: "Entrepreneurship", href: "/entrepreneurship" },
      { label: "Quality & rankings", href: "/quality" },
      { label: "Distinguished personalities", href: "/people" },
    ],
  },
  {
    title: "University",
    links: [
      { label: "About SGT", href: links.about },
      { label: "Leadership", href: links.leadership },
      { label: "Accreditation", href: links.accreditation },
      { label: "Contact", href: links.contact },
    ],
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Study",
    links: [
      { label: "Programmes", href: "/catalogue" },
      { label: "Admissions", href: "/admissions" },
      { label: "Fees & costs", href: "/cost" },
      { label: "Apply online", href: site.applyUrl, external: true },
      { label: "SGT Online", href: "/online" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "AI at SGT", href: "/ai-sgt" },
      { label: "Research", href: "/research" },
      { label: "Campus life", href: "/life" },
      { label: "Virtual tour", href: "/tour" },
      { label: "News & events", href: links.news },
      { label: "About SGT", href: links.about },
    ],
  },
  {
    title: "University",
    links: [
      { label: "Accreditation", href: links.accreditation },
      { label: "Quality & rankings", href: "/quality" },
      { label: "Alumni", href: links.alumni },
      { label: "Careers", href: links.careers },
      { label: "Contact", href: links.contact },
    ],
  },
];

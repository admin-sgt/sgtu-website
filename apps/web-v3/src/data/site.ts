/**
 * University facts and navigation for v3. Every figure here is taken from the
 * v2 data (which was crawled from sgtuniversity.ac.in, Oct-Nov 2026); nothing
 * is invented. Pages not rebuilt in v3 yet link to the live site.
 */

export const live = (path: string) => `https://sgtuniversity.ac.in${path}`;

/** Schools whose programmes have their own pages in v3, at the live address without ".html". */
const programmePages = ["masscomm"];
/** A programme's page: ours if the school has them, otherwise the one on the live site. */
export const programmeUrl = (path: string) => (programmePages.includes(path.split("/")[1]) ? path.replace(/\.html$/, "") : live(path));

export const site = {
  /** Master switch for search engines. While false, every page is marked noindex, whatever the page itself asks for. Set it to true at launch. */
  searchable: false,
  name: "SGT University",
  fullName: "Shree Guru Gobind Singh Tricentenary University",
  description:
    "SGT University, Gurugram: a NAAC A+ accredited multidisciplinary university with 19 faculties, 200+ programmes and a tertiary-care teaching hospital in Delhi NCR.",
  /** The admissions page: where the site's Apply links lead (it links on to the portal). */
  admissionsUrl: "/admissions",
  applyUrl:
    "https://admission.sgtuniversity.ac.in/?utm_source=Website&utm_medium=Website_Apply_Now&utm_campaign=Direct_Portal_Registration",
  tollFree: "1800 102 5661",
  tollFreeHref: "tel:18001025661",
  whatsapp: "https://wa.me/917303887070",
  mapUrl: "https://sgtuniversity.ac.in/assets/docs/SGT-University-Map.pdf",
  directionsUrl: "https://maps.app.goo.gl/87184r231fRBWEc37",
  address: ["Gurgaon-Badli Road, Chandu, Budhera", "Gurugram, Haryana 122505", "India"],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/sgtuniversity/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/school/sgt-university/" },
    { label: "YouTube", href: "https://www.youtube.com/@SGTUniversityGurgaonNCR" },
    { label: "Facebook", href: "https://www.facebook.com/sgtuniversitygurgaon" },
    { label: "X", href: "https://twitter.com/SGTUniversity" },
  ],
};

export type Link = { label: string; href: string };

export const nav: Link[] = [
  { label: "Study", href: "/study" },
  { label: "Faculties", href: "/#faculties" },
  { label: "Research", href: live("/research") },
  { label: "Campus life", href: live("/life-at-sgt/student-welfare-centre") },
  { label: "About", href: live("/about/our-university") },
];

/** Footer columns: a concise cut of the live site's six footer columns. */
export const footer: { title: string; links: Link[] }[] = [
  {
    title: "Admissions",
    links: [
      { label: "Apply for 2027-28", href: site.applyUrl },
      { label: "How to apply", href: live("/admissions/admission-procedure.html") },
      { label: "All programmes", href: "/study" },
      { label: "Scholarships", href: live("/about/docs/scholarship-policy-2026-27-I.pdf") },
      { label: "FAQ", href: live("/faq.html") },
    ],
  },
  {
    title: "Students",
    links: [
      { label: "Academic calendar", href: live("/academic-calendar.html") },
      { label: "Exam corner", href: live("/academics/examination.html") },
      { label: "Library", href: live("/about/library.html") },
      { label: "Placements", href: live("/corporate-resource-center.html") },
      { label: "ERP login", href: "https://erp.sgtu.in/" },
    ],
  },
  {
    title: "University",
    links: [
      { label: "Awards and ranking", href: live("/about/accreditations-ranking.html") },
      { label: "Research and innovation", href: live("/research/projects.html") },
      { label: "SGT Hospital", href: "https://www.sgthospital.org/" },
      { label: "Annual report", href: live("/annual-report.html") },
      { label: "Careers", href: live("/careers.html") },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact us", href: live("/contact-us.html") },
      { label: "Grievance and complaints", href: live("/grievance-complaints.html") },
      { label: "Anti-ragging", href: live("/assets/docs/website-homepage-antiragging-information-II.pdf") },
      { label: "Public self-disclosure", href: live("/public-self-disclosure") },
      { label: "Sitemap", href: live("/a-z_list.html") },
    ],
  },
];

export const legal: Link[] = [
  { label: "Disclaimer", href: live("/disclaimer.html") },
  { label: "Privacy policy", href: live("/privacy-policy.html") },
  { label: "Terms of use", href: live("/terms-of-use.html") },
];

/** Headline figures, as published on sgtuniversity.ac.in. */
export const figures = [
  { value: "19", label: "Faculties", note: "From medicine and law to design and film" },
  { value: "200+", label: "Programmes", note: "Diploma to doctoral" },
  { value: "15,000+", label: "Alumni", note: "Clinicians, engineers, lawyers, founders" },
  { value: "10,000+", label: "Research publications", note: "Across all 19 faculties" },
  { value: "170+", label: "Laboratories", note: "Teaching, clinical and research" },
  { value: "95,250+", label: "Library books", note: "In six libraries" },
];

/** Times Higher Education Impact Rankings 2026. */
export const impact = {
  overall: "601-800",
  sdgs: [
    { sdg: 3, name: "Good Health and Well-being", rank: "61st" },
    { sdg: 2, name: "Zero Hunger", rank: "98th" },
    { sdg: 5, name: "Gender Equality", rank: "401-600" },
    { sdg: 17, name: "Partnerships for the Goals", rank: "401-600" },
  ],
};

/** Faculties that have a v3 microsite (data/schools), by faculty slug. "cm" is the business school, "fashion" the design school. */
const microsites: Record<string, string> = { cm: "/cm", engineering: "/engineering", law: "/law", fashion: "/fashion", masscomm: "/masscomm", medical: "/medical", ims: "/ims", pharmacy: "/pharmacy", fnys: "/fnys", education: "/education", agri: "/agri", science: "/science", bhs: "/bhs", physiotherapy: "/physiotherapy", htm: "/htm", dental: "/dental", hsla: "/hsla", nursing: "/nursing", ahs: "/ahs" };
/** Faculties that have a v3 microsite (data/schools), by faculty slug. "cm" is the business school. */

/** Where a faculty's link goes: its v3 microsite if it has one, otherwise its page on the live site. */
export const facultyUrl = (slug: string) => microsites[slug] ?? live(`/${slug}/index.html`);

/** The section with a microsite's programmes, where it is not called "study". */
const studySections: Record<string, string> = { engineering: "programmes", masscomm: "programmes", ims: "bams", pharmacy: "programmes", fnys: "programme", nursing: "programmes", ahs: "programmes" };

/** A faculty's programmes: the Programmes section of its v3 microsite, otherwise its page on the live site. */
export const facultyProgrammesUrl = (slug: string) => (microsites[slug] ? `${microsites[slug]}#${studySections[slug] ?? "study"}` : facultyUrl(slug));

export type ClusterId = "health" | "science" | "business" | "arts";

/** Faculty families. Accent follows the design-system rule for each cluster. */
export const clusters: { id: ClusterId; label: string; accent: string }[] = [
  { id: "health", label: "Health & Medical Sciences", accent: "mint" },
  { id: "science", label: "Science, Technology & Agriculture", accent: "sky" },
  { id: "business", label: "Business, Law & Hospitality", accent: "gold" },
  { id: "arts", label: "Arts, Media, Design & Education", accent: "magenta" },
];

/** The nineteen faculties; slugs match the live URL structure. */
export const faculties: { slug: string; name: string; cluster: ClusterId }[] = [
  { slug: "medical", name: "Medicine & Health Sciences", cluster: "health" },
  { slug: "dental", name: "Dental Sciences", cluster: "health" },
  { slug: "ahs", name: "Allied Health Sciences", cluster: "health" },
  { slug: "nursing", name: "Nursing", cluster: "health" },
  { slug: "pharmacy", name: "Pharmacy", cluster: "health" },
  { slug: "physiotherapy", name: "Physiotherapy", cluster: "health" },
  { slug: "ims", name: "Indian Medical System (Ayurveda)", cluster: "health" },
  { slug: "fnys", name: "Naturopathy and Yogic Sciences", cluster: "health" },
  { slug: "bhs", name: "Behavioural Sciences", cluster: "health" },
  { slug: "science", name: "Basic and Applied Sciences", cluster: "science" },
  { slug: "agri", name: "Agricultural Sciences", cluster: "science" },
  { slug: "engineering", name: "Engineering and Technology", cluster: "science" },
  { slug: "cm", name: "Commerce & Management", cluster: "business" },
  { slug: "law", name: "Law", cluster: "business" },
  { slug: "htm", name: "Hotel & Tourism Management", cluster: "business" },
  { slug: "masscomm", name: "Emerging Media, Communication & Film Studies", cluster: "arts" },
  { slug: "fashion", name: "Design", cluster: "arts" },
  { slug: "hsla", name: "Humanities, Social Sciences & Liberal Arts", cluster: "arts" },
  { slug: "education", name: "Education", cluster: "arts" },
];

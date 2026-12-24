/**
 * University-wide navigation and contact details, used by every page's header
 * and footer. Links to pages that do not exist yet are listed as they will be
 * routed; check them against the URL inventory before launch.
 */
import type { LinkItem, NavGroup, NavItem } from "@sgtu/design-system/lib/types.ts";
import { clusters, schools } from "@/data/academics";
import { img } from "@/lib/media";

export const applyUrl =
  "https://admission.sgtuniversity.ac.in/?utm_source=Website&utm_medium=Website_Apply_Now&utm_campaign=Direct_Portal_Registration";

/** Pages not rebuilt yet point at the live site, so no link 404s. */
const live = (path: string) => `https://sgtuniversity.ac.in${path}`;

const academicGroups: NavGroup[] = clusters.map((c) => ({
  title: c.label,
  links: schools.filter((s) => s.cluster === c.id).map((s) => ({ label: s.name, href: `/${s.slug}` })),
}));

export const universityNav: NavItem[] = [
  {
    label: "About",
    groups: [
      {
        title: "The University",
        links: [
          { label: "About SGT University", href: live("/about/our-university") },
          { label: "Leadership", href: live("/about/organizational-structure") },
          { label: "Accreditation and rankings", href: live("/about/accreditations-ranking") },
          { label: "IQAC", href: "https://iqac1.sgtuniversity.ac.in/" },
        ],
      },
      {
        title: "Campus",
        links: [
          { label: "SGT Hospital", href: live("/hospital") },
          { label: "Contact and directions", href: live("/contact-us") },
        ],
      },
    ],
  },
  { label: "School/Faculty", href: "/academics", groups: academicGroups },
  {
    label: "Admissions",
    href: "/admissions",
    groups: [
      {
        title: "Apply",
        links: [
          { label: "Admissions 2026–27", href: "/admissions", description: "Routes, steps, eligibility and fees" },
          { label: "Find a programme", href: "/programmes", description: "Search by level and faculty" },
          { label: "Apply online", href: applyUrl, description: "Admission portal" },
        ],
      },
      {
        title: "Plan",
        links: [
          { label: "Am I eligible?", href: "/admissions#eligibility" },
          { label: "Fees and scholarships", href: "/admissions#scholarships" },
          { label: "Talk to a counsellor", href: "/admissions#enquire" },
          { label: "SGT Online", href: "https://sgtonline.in/", description: "Online degrees" },
        ],
      },
    ],
    featured: { title: "Admissions 2026–27 are open", text: "Scholarships of up to 100 % on merit.", href: "/admissions", image: img("/media/stills/convocation.jpg", "Graduates at convocation") },
  },
  {
    label: "Research",
    groups: [
      {
        links: [
          { label: "Research at SGT", href: "/research" },
          { label: "Centres of excellence", href: "/centres" },
        ],
      },
    ],
  },
  {
    label: "Campus life",
    groups: [
      {
        links: [
          { label: "Clubs and societies", href: "/clubs" },
          { label: "Student welfare", href: live("/life-at-sgt/student-welfare-centre") },
          { label: "News and events", href: "/news-and-events" },
        ],
      },
    ],
  },
  // Placements is hidden from the header for now (23 Nov 2026). Restore by uncommenting.
  // {
  //   label: "Placements",
  //   groups: [
  //     {
  //       links: [
  //         { label: "Corporate Resource Centre", href: live("/corporate-resource-center"), description: "Training, internships and placements" },
  //         { label: "Recruiters", href: "/#careers" },
  //       ],
  //     },
  //   ],
  // },
  { label: "International collaborations", href: live("/office-of-external-affairs") },
  { label: "News", href: "/news-and-events" },
];

export const audienceLinks: LinkItem[] = [
  { label: "Students", href: "/programmes" },
  { label: "Parents", href: "/admissions#fees" },
  { label: "International", href: live("/office-of-external-affairs") },
  { label: "Alumni", href: live("/alumni") },
  { label: "Faculty & staff", href: live("/careers") },
];

export const utilityLinks: LinkItem[] = [
  { label: "Careers", href: live("/careers") },
  { label: "IQAC", href: "https://iqac1.sgtuniversity.ac.in/", external: true },
  { label: "Contact", href: live("/contact-us") },
  { label: "1800 102 5661", href: "tel:18001025661" },
];

/** Every "Apply now" button opens the admissions page; the portal is linked from there. */
export const applyCta: LinkItem = { label: "Apply now", href: "/admissions" };

export const footerColumns: NavGroup[] = [
  {
    title: "Study",
    links: [
      { label: "Programmes", href: "/programmes" },
      { label: "FAQs", href: "/faqs" },
      { label: "Admissions", href: live("/admissions/admission-procedure") },
      { label: "Fees and scholarships", href: live("/admissions/admission-procedure") },
      { label: "SGT Online", href: "https://sgtonline.in/", external: true },
    ],
  },
  {
    title: "University",
    links: [
      { label: "About", href: live("/about/our-university") },
      { label: "Faculties", href: "/academics" },
      { label: "Centres of excellence", href: "/centres" },
      { label: "Research", href: "/research" },
    ],
  },
  {
    title: "Campus",
    links: [
      { label: "Campus life", href: live("/life-at-sgt/student-welfare-centre") },
      { label: "Clubs and societies", href: "/clubs" },
      { label: "SGT Hospital", href: live("/hospital") },
      { label: "News and events", href: "/news-and-events" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: live("/contact-us") },
      { label: "Careers", href: live("/careers") },
      { label: "Grievance redressal", href: live("/grievance") },
      { label: "Mandatory disclosures", href: live("/mandatory-disclosure") },
    ],
  },
];

export const contact = {
  address: ["Gurgaon–Badli Road, Chandu, Budhera", "Gurugram, Haryana 122505"],
  phone: { label: "1800 102 5661 (toll free)", href: "tel:18001025661" },
  email: { label: "info@sgtuniversity.org", href: "mailto:info@sgtuniversity.org" },
};

export const social: LinkItem[] = [
  { label: "Instagram", href: "https://www.instagram.com/sgtuniversity/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/school/sgt-university/" },
  { label: "YouTube", href: "https://www.youtube.com/@SGTUniversityGurgaonNCR" },
  { label: "Facebook", href: "https://www.facebook.com/sgtuniversitygurgaon" },
  { label: "X", href: "https://twitter.com/SGTUniversity" },
];

export const legalLinks: LinkItem[] = [
  { label: "Privacy", href: live("/privacy-policy") },
  { label: "Terms of use", href: live("/terms-and-conditions") },
  { label: "Accessibility", href: live("/") },
  { label: "Sitemap", href: "/sitemap-index.xml" },
];

import type { LinkItem, NavGroup, NavItem } from "@sgtu/design-system/lib/types.ts";
import { photos } from "../lib/photos";

export const demoNav: NavItem[] = [
  {
    label: "About",
    href: "#",
    groups: [
      { title: "The University", links: [{ label: "About SGT University", href: "#" }, { label: "Vision, mission and values", href: "#" }, { label: "Leadership", href: "#" }, { label: "Accreditation and rankings", href: "#" }] },
      { title: "Campus", links: [{ label: "Campus and facilities", href: "#" }, { label: "SGT Hospital", href: "#" }, { label: "How to reach us", href: "#" }] },
    ],
    featured: { title: "25 years of academic excellence", text: "From a dental college in 2002 to 19 faculties.", href: "#", image: photos.campusTower },
  },
  {
    label: "Academics",
    href: "#",
    groups: [
      { title: "Health and Medical Sciences", links: [{ label: "Medicine & Health Sciences", href: "#" }, { label: "Dental Sciences", href: "#" }, { label: "Nursing", href: "#" }] },
      { title: "Science and Technology", links: [{ label: "Engineering and Technology", href: "#" }, { label: "Basic and Applied Sciences", href: "#" }, { label: "Agricultural Sciences", href: "#" }] },
      { title: "Business and Law", links: [{ label: "Commerce & Management", href: "#" }, { label: "Law", href: "#" }] },
    ],
  },
  {
    label: "Admissions",
    href: "#",
    groups: [{ links: [{ label: "Find a programme", href: "#", description: "200+ programmes across 19 faculties" }, { label: "How to apply", href: "#" }, { label: "Fees and scholarships", href: "#" }] }],
  },
  { label: "Research", href: "#" },
  { label: "Campus life", href: "#" },
  { label: "News", href: "#" },
];

export const demoUtility: LinkItem[] = [{ label: "Careers", href: "#" }, { label: "Contact", href: "#" }, { label: "1800 102 5661", href: "#" }];
export const demoAudience: LinkItem[] = [{ label: "Students", href: "#" }, { label: "Parents", href: "#" }, { label: "Alumni", href: "#" }, { label: "Faculty & staff", href: "#" }];

export const demoSchoolNav: NavItem[] = [
  { label: "Overview", href: "#" },
  { label: "Programmes", href: "#" },
  { label: "Departments", href: "#", groups: [{ links: [{ label: "Computer Science", href: "#" }, { label: "Mechanical", href: "#" }, { label: "Civil", href: "#" }, { label: "Electronics", href: "#" }] }] },
  { label: "Faculty", href: "#" },
  { label: "Research", href: "#" },
  { label: "Contact", href: "#" },
];

export const demoFooterColumns: NavGroup[] = [
  { title: "Study", links: [{ label: "Programmes", href: "#" }, { label: "Admissions", href: "#" }, { label: "Fees", href: "#" }] },
  { title: "University", links: [{ label: "About", href: "#" }, { label: "Faculties", href: "#" }, { label: "Research", href: "#" }] },
  { title: "Help", links: [{ label: "Contact", href: "#" }, { label: "Careers", href: "#" }, { label: "Grievances", href: "#" }] },
];

export const demoContact = {
  address: ["Gurgaon–Badli Road, Chandu, Budhera", "Gurugram, Haryana 122505"],
  phone: { label: "1800 102 5661", href: "#" },
  email: { label: "info@sgtuniversity.org", href: "#" },
};

export const demoSocial: LinkItem[] = ["Instagram", "LinkedIn", "YouTube", "Facebook", "X"].map((label) => ({ label, href: "#" }));

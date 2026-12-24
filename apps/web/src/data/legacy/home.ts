import { img } from "@/lib/media";
import { links, site } from "./site";
import type { Stat } from "./types";

/** Headline figures, as published on sgtuniversity.ac.in (homepage counters). */
export const stats: Stat[] = [
  { value: 19, label: "Faculties and schools", note: "From medicine and law to design and film" },
  { value: 200, suffix: "+", label: "Programmes", note: "Diploma, undergraduate, postgraduate and doctoral" },
  { value: 15000, suffix: "+", label: "Alumni network", note: "Clinicians, engineers, lawyers, founders" },
  { value: 10000, suffix: "+", label: "Research and publications", note: "Across 19 faculties" },
  { value: 170, suffix: "+", label: "Laboratories", note: "Teaching, clinical and research labs" },
  { value: 95250, suffix: "+", label: "Books in six libraries", note: "Plus 8,000+ recorded e-lectures" },
];

/**
 * Opening screen, admissions first. Session label as the live site's
 * navigation shows it ("Admission 2026-27"); programme links point at the live
 * list-of-programmes anchors and admissions pages until those are rebuilt here.
 */
export const hero = {
  kicker: "Admissions 2026–27 · Gurugram · NAAC A+",
  line1: "Admissions",
  line2: "now",
  accent: "open.",
  lead: "Apply online for diploma, undergraduate, postgraduate and doctoral programmes across 19 faculties. For eligibility, fees and scholarships, the admissions team is a free call away.",
  primary: { label: "Apply now", href: site.applyUrl, external: true },
  secondary: { label: `Call ${site.tollFree}`, href: site.tollFreeHref, external: false },
  quickLinksLabel: "Find a programme",
  quickLinks: [
    { label: "Diploma", href: `${site.programmesUrl}#Diploma`, external: true },
    { label: "Undergraduate", href: `${site.programmesUrl}#UG`, external: true },
    { label: "Postgraduate", href: `${site.programmesUrl}#PG`, external: true },
    { label: "PhD", href: `${site.programmesUrl}#Doctorate`, external: true },
    { label: "MD / MS / MDS", href: `${site.url}/admissions/admit-for-md-ms-mds`, external: true },
    { label: "MBA", href: `${site.url}/cm/programmes/mba-general`, external: true },
  ],
};

/** Faculties section tagline, verbatim from the live homepage (19 Nov 2026). */
export const faculties = {
  title: "Multiple Disciplines, Infinite Possibilities",
  intro: "With 19 dynamic faculties, SGTU empowers students with endless opportunities.",
};

/** The three words on the crest. */
export const pillars = [
  {
    word: "Leadership",
    title: "Leaders are made by doing.",
    body: "Students run clubs, festivals and community programmes, march with the NCC and learn alongside senior clinicians, jurists and policy-makers. The Corporate Resource Centre grooms, counsels and places graduates with recruiters from Medanta to Deloitte.",
    link: { label: "Student life", href: "/life" },
    image: img("/media/stills/ncc-parade.jpg", "NCC cadets on parade at SGT University", "60% 40%"),
    theme: "theme-navy",
  },
  {
    word: "Innovation",
    title: "Built to make, test and launch.",
    body: "Centres of Excellence in artificial intelligence, deep technology and cosmology work beside a Medical Cobotics Centre built with IIT Delhi's I-Hub Foundation and an Atal Community Innovation Centre. The research office counts 670+ intellectual property filings, 26 granted patents and 100+ incubated start-ups.",
    link: { label: "Research at SGT", href: "/research" },
    image: img("/media/photos/engineering-rover.jpg", "A student-built rover on a sand test bed", "50% 50%"),
    theme: "theme-blue",
  },
  {
    word: "Ethics",
    title: "Measured by the good it does.",
    body: "In the Times Higher Education Impact Rankings 2026, SGT placed 61st in the world for Good Health and Well-being and 98th for Zero Hunger, and 601–800 overall: a record built in its hospital, its outreach programmes and its classrooms.",
    link: { label: "The Impact Rankings", href: links.impact },
    image: img("/media/photos/medical-patient-care.jpg", "Medical students attending to a patient on the ward", "50% 40%"),
    theme: "theme-ink",
  },
] as const;

export const impact = {
  overall: "601–800",
  year: 2026,
  sdgs: [
    { sdg: 3, name: "Good Health and Well-being", rank: "61st" },
    { sdg: 2, name: "Zero Hunger", rank: "98th" },
    { sdg: 5, name: "Gender Equality", rank: "401–600" },
    { sdg: 17, name: "Partnerships for the Goals", rank: "401–600" },
    { sdg: 4, name: "Quality Education", rank: "601–800" },
  ],
};

export const lifeMoments = [
  { image: img("/media/photos/fest-cheering.jpg", "Students cheering and taking a selfie at a campus fest", "50% 40%"), title: "Festival days", tag: "Culture" },
  { image: img("/media/stills/holi.jpg", "Students celebrating Holi with coloured powder", "50% 40%"), title: "Holi on campus", tag: "Festivals" },
  { image: img("/media/photos/design-runway.jpg", "Models on the runway at the student fashion show", "50% 30%"), title: "The student fashion show", tag: "Design" },
  { image: img("/media/stills/volleyball.jpg", "A volleyball spike at the net on the campus court", "45% 30%"), title: "Volleyball on the campus courts", tag: "Sport" },
  { image: img("/media/photos/ncc-boat.jpg", "NCC cadets in a boat", "50% 45%"), title: "The National Cadet Corps", tag: "Service" },
  { image: img("/media/photos/hostel-sunset.jpg", "Hostel blocks at sunset", "50% 45%"), title: "Hostels on campus", tag: "Living" },
  { image: img("/media/stills/convocation.jpg", "Graduates throw their caps at convocation", "50% 35%"), title: "Convocation", tag: "Milestones" },
];

export const recruiters = [
  { name: "Accenture", src: "/media/logos/recruiters/accenture.webp", w: 2560, h: 675 },
  { name: "Amazon", src: "/media/logos/recruiters/amazon.svg", w: 141, h: 43 },
  { name: "Deloitte", src: "/media/logos/recruiters/deloitte.webp", w: 361, h: 68 },
  { name: "Medanta", src: "/media/logos/recruiters/medanta.webp", w: 1875, h: 592 },
  { name: "TCS", src: "/media/logos/recruiters/tcs.webp", w: 1611, h: 446 },
  { name: "Wipro", src: "/media/logos/recruiters/wipro.svg", w: 117, h: 91 },
  { name: "IBM", src: "/media/logos/recruiters/ibm.webp", w: 263, h: 105 },
  { name: "DLF", src: "/media/logos/recruiters/dlf.webp", w: 1280, h: 457 },
  { name: "Tech Mahindra", src: "/media/logos/recruiters/techmahindra.webp", w: 185, h: 53 },
];

export const recruiterQuote = {
  quote:
    "Students are quite disciplined; their communication is well-prepared. The CRC department is very helpful during the time of placement drive.",
  source: "Recruiter feedback, Corporate Resource Centre",
};

/** Statutory bodies whose logos the current site shows under accreditation. */
export const approvals = [
  { name: "University Grants Commission", short: "UGC", src: "/media/logos/accreditation/ugc.svg" },
  { name: "National Medical Commission", short: "NMC", src: "/media/logos/accreditation/indian-medical-commission.svg" },
  { name: "Dental Council of India", short: "DCI", src: "/media/logos/accreditation/dental-council-of-india.svg" },
  { name: "Indian Nursing Council", short: "INC", src: "/media/logos/accreditation/indian-nursing-council.svg" },
  { name: "National Council for Teacher Education", short: "NCTE", src: "/media/logos/accreditation/ncte.svg" },
  { name: "Rehabilitation Council of India", short: "RCI", src: "/media/logos/accreditation/rci.svg" },
  { name: "National Accreditation Board for Hospitals", short: "NABH", src: "/media/logos/accreditation/nabh.svg" },
  { name: "Central Council of Indian Medicine", short: "CCIM", src: "/media/logos/accreditation/ccim.svg" },
  { name: "Government of Haryana", short: "Haryana", src: "/media/logos/accreditation/goverment-of-haryana.svg" },
];

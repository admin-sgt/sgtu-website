/**
 * Addresses of sgtuniversity.ac.in, in the sections of the schools, that are not pages of their own here: each leads to the page
 * that has its content. All other official addresses of these schools are the same here, letter for letter, so that links and search
 * results keep working. Not here because nothing here replaces them: the blogs, BITS-2026, and the attendance, circulars, results
 * and timetables of /ims. Compared with the official site on 30 December 2026.
 */
const all = (base: string, names: string[], to: string) => Object.fromEntries(names.map((n) => [`${base}/${n}`, to]));

export const redirects: Record<string, string> = {
  // The deans have a second page there, as teachers.
  "/fashion/professors/dr-sukhvir-singh": "/fashion/meet-the-dean",
  "/cm/professors/dr-birajit-mohanty": "/cm/meet-the-dean",
  "/ims/professors/dr-geeta-singal": "/ims/meet-the-dean",
  "/medical/professors/dr-satya-vrat-arya": "/medical/meet-the-dean",
  "/dental/professors/dr-sumit-singh-phukela": "/dental/meet-the-dean",

  // One event told on two pages there.
  "/dental/yoga-day-2026": "/dental/news-and-events/international-day-of-yoga-celebration-21st-june-2026",
  "/cm/news-and-events/basics-of-investing-and-riding-the-market-roller-coaster": "/cm/news-and-events/interactive-session-on-basics-of-investing-and-riding-the-market-rollercoaster",
  "/pharmacy/news-and-events/two-day-workshop-focused-on-revising-the-pharmacy-syllabus": "/pharmacy/news-and-events/two-days-workshop-on-revised-pharmacy-syllabus",
  "/pharmacy/news-and-events/universal-human-values": "/pharmacy/news-and-events/fdp-on-universal-human-values",
  ...Object.fromEntries(["field-trip-to-snake-park-national-zoological-park", "importance-of-preeksha-in-panchakarma-treament", "kridotsava", "practical-approach-of-kala-sharir", "shishyopanayan-sanskara", "trip-to-rang-manch-farms"].map((n) => [`/ims/outreach-campus/${n}`, `/ims/news-and-events/${n}`])),
  "/ims/outreach-campus": "/ims/hospital",
  "/ims/recognition": "/ims/ncism_credentials",

  // Parts of one page here.
  ...all("/dental", ["annexure1front", "annexure2front"], "/dental/mandatory-disclosure"),
  ...all("/medical/nmc-info", ["curriculum-timetable", "details-of-affiliated-university", "details-of-dean-principal-and-medical-superintendent", "list-of-admitted-students-details", "results-of-examinations", "mbbs-results/1st-professional", "mbbs-results/2nd-professional", "mbbs-results/3rd-professional", "md-ms-result/2022", "mph-result/batch-i", "mph-result/batch-ii"], "/medical/nmc"),

  // Dental cases shown there with the faces and names of patients: their departments instead.
  "/dental/departments/oral-&-maxillofacial-surgery-special-cases": "/dental/departments/oral-and-maxillofacial-surgery",
  "/dental/departments/orthodontics-and-dentofacial-orthopedics-special-cases": "/dental/departments/orthodontics-and-dentofacial-orthopedics",

  // Programmes that open there but are no longer in the schools' own lists.
  ...all("/cm/programmes", ["bba-in-hospital-administration", "executive-mba", "mba-digital-social-media-marketing", "mba-entrepreneurship-family-business", "mba-hr", "mba-in-dual-specialization", "mba-in-hospital-administration", "mba-in-pharmaceutical-management", "mba-international-business", "mba-logistics-supply-chain-management", "mba-marketing"], "/cm/programmes"),
  ...all("/ims/programmes", ["dravya-guna", "kaumarbhritya", "kayachikitsa", "kriya-shareera", "panchakarma", "prasuti-tantra-and-stree-roga", "roganidana", "shalakya-tantra", "shalya-tantra", "sharir-rachna", "swastha-vritta"].map((n) => `phd-in-ayurveda-${n}`), "/ims/programmes"),

  // The names these pages had here until 30 December 2026.
  "/design": "/fashion", "/business": "/cm", "/ayurveda": "/ims", "/medicine": "/medical", "/naturopathy": "/fnys",
};

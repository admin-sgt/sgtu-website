/**
 * Addresses of sgtuniversity.ac.in, in the sections of the six schools, that are not pages of their own here: each leads to the page
 * that has its content. All other official addresses of these schools are the same here, letter for letter, so that links and search
 * results keep working. Not here because nothing here replaces them: the blogs, BITS-2026, and the attendance, circulars, results
 * and timetables of /ims. Compared with the official site on 30 December 2026.
 */
const all = (base: string, names: string[], to: string) => Object.fromEntries(names.map((n) => [`${base}/${n}`, to]));

/** The School of Emerging Media, Communication & Film Studies. */
const masscomm: Record<string, string> = {
  // The English degrees now belong to the Faculty of Humanities, Social Sciences & Liberal Arts.
  "/masscomm/programmes/ba-hons-in-english": "/hsla",
  "/masscomm/programmes/master-in-english": "/hsla",
  "/masscomm/programmes/phd-in-english": "/hsla",
  "/masscomm/programmes/ba-in-english": "/hsla",
  // Addresses the official pages link to, but which do not open there.
  "/masscomm/programmes/ba-in-journalism-and-mass-communication-bjmc-bjmc": "/masscomm/programmes/ba-in-journalism-and-mass-communication-bjmc",
  "/masscomm/programmes/star-alumni": "/masscomm/star-alumni",
  "/masscomm/professors/mr-virendra-kumar": "/masscomm/professors/dr-virendra-kumar",
  "/masscomm/sgtu-about-masscommunication": "/masscomm/about",
  "/masscomm/department": "/masscomm/about",
  "/masscomm/news-and-events/SMCF-and-acic-celebrate-world-entrepreneurs-day-at-sgt-university": "/masscomm/news-and-events",
  "/masscomm/news-and-events/SMCF-hosts-alumni-talk": "/masscomm/news-and-events/fmmt-hosts-alumni-talk",
  "/masscomm/news-and-events/SMCF-hosts-5-day-workshop-with-renowned-editor-kalpana-sharma": "/masscomm/news-and-events/fmmt-hosts-5-day-workshop-with-renowned-editor-kalpana-sharma",
  "/masscomm/news-and-events/SMCF-hosts-workshop-on-radio-broadcasting-production": "/masscomm/news-and-events/fmmt-hosts-workshop-on-radio-broadcasting-production",
  "/masscomm/news-and-events/SMCF-students-explore-amrit-udyan-through-the-lens": "/masscomm/news-and-events/fmmt-students-explore-amrit-udyan-through-the-lens",
  "/masscomm/news-and-events/SMCF-students-experience-the-thrill-of-live-broadcasting-at-akashvani": "/masscomm/news-and-events/fmmt-students-experience-the-thrill-of-live-broadcasting-at-akashvani",
  "/masscomm/news-and-events/SMCF-students-of-sgt-university-participate-in-2nd-sustainable-agriculture-summit-and-awards-2025": "/masscomm/news-and-events/fmmt-students-of-sgt-university-participate-in-2nd-sustainable-agriculture-summit-and-awards-2025",
  "/masscomm/news-and-events/gsss-budhera-students-experience-real-world-journalism-at-the-SMCF": "/masscomm/news-and-events/gsss-budhera-students-experience-real-world-journalism-at-the-fmmt",
};

export const redirects: Record<string, string> = {
  ...masscomm,

  // The deans have a second page there, as teachers.
  "/fashion/professors/dr-sukhvir-singh": "/fashion/meet-the-dean",
  "/cm/professors/dr-birajit-mohanty": "/cm/meet-the-dean",
  "/ims/professors/dr-geeta-singal": "/ims/meet-the-dean",
  "/medical/professors/dr-satya-vrat-arya": "/medical/meet-the-dean",

  // One event told on two pages there.
  "/cm/news-and-events/basics-of-investing-and-riding-the-market-roller-coaster": "/cm/news-and-events/interactive-session-on-basics-of-investing-and-riding-the-market-rollercoaster",
  "/pharmacy/news-and-events/two-day-workshop-focused-on-revising-the-pharmacy-syllabus": "/pharmacy/news-and-events/two-days-workshop-on-revised-pharmacy-syllabus",
  "/pharmacy/news-and-events/universal-human-values": "/pharmacy/news-and-events/fdp-on-universal-human-values",
  ...Object.fromEntries(["field-trip-to-snake-park-national-zoological-park", "importance-of-preeksha-in-panchakarma-treament", "kridotsava", "practical-approach-of-kala-sharir", "shishyopanayan-sanskara", "trip-to-rang-manch-farms"].map((n) => [`/ims/outreach-campus/${n}`, `/ims/news-and-events/${n}`])),
  "/ims/outreach-campus": "/ims/hospital",
  "/ims/recognition": "/ims/ncism_credentials",

  // Parts of one page here.
  ...all("/medical/nmc-info", ["curriculum-timetable", "details-of-affiliated-university", "details-of-dean-principal-and-medical-superintendent", "list-of-admitted-students-details", "results-of-examinations", "mbbs-results/1st-professional", "mbbs-results/2nd-professional", "mbbs-results/3rd-professional", "md-ms-result/2022", "mph-result/batch-i", "mph-result/batch-ii"], "/medical/nmc"),

  // Programmes that open there but are no longer in the schools' own lists.
  ...all("/cm/programmes", ["bba-in-hospital-administration", "executive-mba", "mba-digital-social-media-marketing", "mba-entrepreneurship-family-business", "mba-hr", "mba-in-dual-specialization", "mba-in-hospital-administration", "mba-in-pharmaceutical-management", "mba-international-business", "mba-logistics-supply-chain-management", "mba-marketing"], "/cm/programmes"),
  ...all("/ims/programmes", ["dravya-guna", "kaumarbhritya", "kayachikitsa", "kriya-shareera", "panchakarma", "prasuti-tantra-and-stree-roga", "roganidana", "shalakya-tantra", "shalya-tantra", "sharir-rachna", "swastha-vritta"].map((n) => `phd-in-ayurveda-${n}`), "/ims/programmes"),

  // The names these pages had here until 30 December 2026.
  "/design": "/fashion", "/business": "/cm", "/ayurveda": "/ims", "/medicine": "/medical", "/naturopathy": "/fnys",
};

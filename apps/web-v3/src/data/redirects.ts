/**
 * Addresses of sgtuniversity.ac.in, in the sections of the schools, that are not pages of their own here: each leads to the page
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

  // Opens there, but the school took it off its own list.
  "/htm/programmes/bsc-in-hospitality-administration": "/htm/programmes",

  // The names these pages had here until 30 December 2026.
  "/design": "/fashion", "/business": "/cm", "/ayurveda": "/ims", "/medicine": "/medical", "/naturopathy": "/fnys",

  // Humanities: listed or linked by the official pages, but they do not open there.
  "/hsla/professors": "/hsla/about",
  "/hsla/professors/mr-tushar": "/hsla/about",
  "/hsla/professors/ms-bhawna-tomar": "/hsla/centre-for-foreign-languages",
  "/hsla/our-team": "/hsla/about",
  "/hsla/news-and-events": "/hsla/events",
  // School of Nursing. The dean has one page here; the official site has two.
  "/nursing/professors/dr-sunil-kumar-dular": "/nursing/meet-the-dean",
  "/nursing/professors": "/nursing/about",
  // Listed or linked by the official pages, but they do not open there.
  "/nursing/programmes/certificate-course-of-nurse-assistant-in-healthcare": "/nursing/programmes",
  "/nursing/department": "/nursing/departments",
  "/nursing/breastfeeding-week-celebration-2025": "/nursing/news-and-events/breastfeeding-week-celebration-2025",
  "/nursing/news-and-events/world": "/nursing/news-and-events",
  "/nursing/professors/mrs-sarika-yadav": "/nursing/professors/dr-sarika-yadav",
  "/nursing/professors/mrs-khushbu": "/nursing/professors/dr-khushbu",
  "/nursing/professors/mrs-deepa-mukherjee": "/nursing/about",
  "/nursing/professors/ms-anju-chahal": "/nursing/about",
  "/nursing/professors/ms-sushmita-sharma": "/nursing/about",
  "/nursing/professors/ms-mannu-vashist": "/nursing/about",
  "/nursing/professors/ms-deepika-negi": "/nursing/about",
  "/nursing/professors/ms-jyoti-binod": "/nursing/about",
  "/nursing/professors/ms-sheetal": "/nursing/about",
  "/nursing/professors/ms-srishti-bajaj": "/nursing/about",
  "/nursing/professors/ms-shweta-pal": "/nursing/about",
  // The blog is not copied: each post opens the page closest to its subject.
  "/nursing/blogs": "/nursing/news-and-events",
  "/nursing/blogs/best-career-option-for-pcb-students-in-india": "/nursing/programmes/bsc-in-nursing-basic",
  "/nursing/blogs/best-nursing-college-haryana-sgt-university-top-courses": "/nursing/programmes",
  "/nursing/blogs/best-private-nursing-college-in-gurgaon-admission-guide-2026": "/nursing/about",
  "/nursing/blogs/best-university-in-haryana-for-nursing": "/nursing/about",
  "/nursing/blogs/bsc-nursing-admission": "/nursing/programmes/bsc-in-nursing-basic",
  "/nursing/blogs/bsc-nursing-program-after-12th": "/nursing/programmes/bsc-in-nursing-basic",
  "/nursing/blogs/bsc-nursing-salary-in-india": "/nursing/placements",
  "/nursing/blogs/bsc-nursing-vs-gnm-which-course-is-better": "/nursing/programmes/bsc-in-nursing-basic",
  "/nursing/blogs/career-guidance-top-career-options-after-bsc-nursing": "/nursing/placements",
  "/nursing/blogs/choose-sgt-university-for-nursing": "/nursing/about",
  "/nursing/blogs/future-nursing-top-5-msc-nursing-specializations-career-opportunities": "/nursing/programmes/msc-nursing",
  "/nursing/blogs/higher-studies-after-bsc-nursing": "/nursing/programmes/msc-nursing",
  "/nursing/blogs/need-for-health-check-ups": "/nursing/community-posting",
  "/nursing/blogs/nursing-education-sgt-university": "/nursing/about",
  "/nursing/blogs/nursing-skill-enhancement-community-learning": "/nursing/community-posting",
  "/nursing/blogs/power-bracelet-womens-safety-synergy-2024": "/nursing/news-and-events",
  "/nursing/blogs/sgtuniversity-best-choice-nursing-studies": "/nursing/about",
  "/nursing/blogs/simulation-based-learning-resilient-healthcare-low-resource-settings": "/nursing/about",
  "/nursing/blogs/top-10-job-opportunities-for-msc-community-health-nursing": "/nursing/programmes/msc-nursing",
  "/nursing/blogs/top-10-nursing-colleges-haryana": "/nursing/about",
  "/nursing/blogs/top-goverment-jobs-for-bsc-nursing-graduates": "/nursing/placements",
  "/nursing/blogs/why-choose-phd-in-nursing-after-masters-research-career-benefits": "/nursing/programmes/phd-in-nursing",
  "/nursing/blogs/why-nursing-at-sgt-university-is-the-best-choice-for-healthcare-careers": "/nursing/about",
  "/nursing/blogs/why-should-i-choose-post-basic-nursing-career-advancement-guide": "/nursing/programmes/bsc-in-post-basic-nursing",
};

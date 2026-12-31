/**
 * The Office of International Relations and the eight partner universities on the home page's map.
 * From sgtuniversity.ac.in/office-of-external-affairs.html, read 31 Dec 2026.
 *
 * The page shows partners as logos under "International Collaborations" and does not say what kind of
 * agreement each one has, or what engineering students can do there. Only what it states is here; five
 * of the eight have a logo and nothing more.
 */
import type { ImageMetadata } from "astro";
import york from "@/media/engineering/international/york-visit.jpg";
import faculty from "@/media/engineering/international/faculty-exchange.jpg";
import group from "@/media/engineering/international/visiting-students.jpg";
import denver from "@/media/engineering/international/denver-meeting.jpg";

export type Photo = { src: ImageMetadata; alt: string };

export const office = {
  name: "Office of International Relations",
  intro: "The office builds the university’s partnerships with institutions abroad, and helps students and faculty to study, teach and do research there.",
  does: [
    "Signs memoranda of understanding with universities and institutions abroad",
    "Runs semester exchanges, short-term study, global immersion programmes, and summer and winter schools",
    "Arranges faculty exchanges, for research or for teaching",
    "Hosts visiting students and delegations on campus",
    "Holds seminars and workshops on study and careers abroad, including IELTS preparation",
  ],
  leaders: [{ name: "Dr. Reshu Sanan", role: "Dean" }, { name: "Dr. Sunanda", role: "Deputy Dean" }],
  photos: [
    { src: group, alt: "Visiting students in garlands with SGT University staff on an auditorium stage" },
    { src: faculty, alt: "Visitors and university staff hold up mementoes in front of the SGT University crest" },
    { src: denver, alt: "A meeting in an office with awards on the shelves" }, // "Meeting with the Pro-Vost of Denver University", 14 Oct 2025
  ] satisfies Photo[],
};

/** Student Exchange Programs and Faculty Exchange Programs, as described on the page. */
export const exchange = {
  students: {
    text: "You stay enrolled at SGT University while you attend classes, or take part in research, at a partner institution, typically for a semester or an academic year. Credits are transferred, so you do not lose academic progress.",
    cost: "Costs differ from course to course, and include accommodation, visa, flights and meals. Some partner universities waive the tuition fee.",
  },
  faculty: "Faculty can teach or do research abroad for one semester or a full academic year.",
};

/** What the page reports for engineering students. */
export const forEngineers: { title: string; when: string; place: string; text: string; photo?: Photo }[] = [
  { title: "Global Immersion Program, Bali", when: "29 March – 3 April 2026", place: "Udayana University, Indonesia",
    text: "A B.Tech. student took part in the short programme, with sessions on professional development and skills, and visits to industry." },
  { title: "Visit from the University of York", when: "18 November 2025", place: "SGT University",
    text: "Two delegates came to discuss semester exchanges, joint research, and 3+1+1 programmes that lead from undergraduate to postgraduate study. The School of Engineering & Technology was one of the two schools they focused on.",
    photo: { src: york, alt: "Delegates from the University of York with SGT University staff, holding a memento" } },
  { title: "Immersion programmes for B.Tech., M.Tech., BCA and MCA students", when: "9 October 2025", place: "SGT University",
    text: "Taksheela Institute of Education visited to discuss programmes in Berlin, Indonesia and Vietnam, among them two weeks at TU Berlin for B.Tech. and M.Tech. CSE and MCA students. These were proposals under discussion." },
];

/** In the order of World.astro. `stated` is everything the page says; `agreement` stays empty, as the page gives none. */
export type Partner = { name: string; place: string; agreement?: string; stated?: string; /** Whether what is stated concerns engineering. */ engineering?: boolean };
export const partners: Partner[] = [
  { name: "University of York", place: "United Kingdom", engineering: true, stated: "Delegates visited in November 2025 to discuss semester exchanges, joint research and 3+1+1 programmes, with engineering as one of two schools in focus." },
  { name: "University of Plymouth", place: "United Kingdom" },
  // Named "Regensburg University" on the page; the logo is OTH Regensburg's.
  { name: "OTH Regensburg", place: "Germany" },
  { name: "Vilnius Tech", place: "Lithuania" },
  { name: "Utah Tech University", place: "United States", engineering: false, stated: "Sixteen of its students spent two weeks at SGT University in May 2025, on an academic and cultural programme in traditional and modern healthcare." },
  { name: "Ajman University", place: "United Arab Emirates" },
  { name: "AIMST University", place: "Malaysia", engineering: false, stated: "Hosted a 15-day Global Immersion Program for SGT University’s physiotherapy students, from 19 April to 3 May 2025." },
  // "Queensland University" on the page.
  { name: "University of Queensland", place: "Australia" },
];

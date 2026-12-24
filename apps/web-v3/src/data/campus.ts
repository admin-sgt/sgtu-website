/**
 * Virtual tour: the campus blocks shown on the 3D map.
 *
 * INTERIM, for the prototype:
 *  - Positions and sizes are schematic, not surveyed. Replace them (or the
 *    whole scene) with the 3D artist's model; keep the block ids.
 *  - Block groupings and facility lists are drafted only from labs and places
 *    shown or named on sgtuniversity.ac.in. Each faculty should confirm its
 *    block name and list.
 *  - "view" is a still photo shown as a partial panorama (hfov = how many
 *    degrees it spans). When a real 360° photo arrives, set hfov to 360 and
 *    point photo at the equirectangular image (2:1).
 *
 * Units: metres-ish. x runs west (−) to east (+); z runs north (−) to the
 * main gate in the south (+).
 */
import { live } from "./site";

export type BlockKind = "Health" | "Academic" | "Research" | "Library" | "Hostel" | "Sports" | "Entrance";

export type Block = {
  id: string;
  name: string;
  kind: BlockKind;
  accent: "mint" | "sky" | "gold" | "magenta" | "blue" | "cyan" | "pesto";
  /** Footprint centre [x, z], size [width, depth], height. */
  at: [number, number];
  size: [number, number];
  height: number;
  /** Several buildings of the same block, e.g. hostels. */
  count?: number;
  shape?: "box" | "round" | "field" | "gate";
  summary: string;
  facilities: string[];
  view: { photo: string; alt: string; hfov: number };
  href?: string;
};

export const blocks: Block[] = [
  {
    id: "gate",
    name: "Main Gate",
    kind: "Entrance",
    accent: "blue",
    at: [0, 150],
    size: [44, 8],
    height: 10,
    shape: "gate",
    summary: "The way in from the Gurgaon-Badli Road, and where the university buses arrive.",
    facilities: ["Main entrance", "University bus stop"],
    view: { photo: "campus-aerial-gate", alt: "Aerial view of the campus gate", hfov: 110 },
    href: "https://maps.app.goo.gl/87184r231fRBWEc37",
  },
  {
    id: "hospital",
    name: "SGT Hospital",
    kind: "Health",
    accent: "mint",
    at: [85, 70],
    size: [70, 42],
    height: 34,
    summary: "The university's teaching hospital, where medical, dental, nursing and allied health students train with patients.",
    facilities: ["Radiology", "Surgery", "Clinical training for students"],
    view: { photo: "medical-radiology", alt: "Students in the radiology department", hfov: 100 },
    href: "https://www.sgthospital.org/",
  },
  {
    id: "medical",
    name: "Faculty of Medicine & Health Sciences",
    kind: "Health",
    accent: "mint",
    at: [85, -5],
    size: [62, 32],
    height: 26,
    summary: "MBBS and postgraduate medical programmes, next door to the teaching hospital.",
    facilities: ["Lecture theatres", "CPR and clinical skills simulation", "Anatomy and pre-clinical labs"],
    view: { photo: "cpr-simulation", alt: "Students practising CPR on a simulator", hfov: 100 },
    href: live("/medical"),
  },
  {
    id: "dental",
    name: "Faculty of Dental Sciences",
    kind: "Health",
    accent: "mint",
    at: [160, 35],
    size: [40, 30],
    height: 20,
    summary: "Where SGT began as a dental college; today BDS and MDS programmes with their own clinics.",
    facilities: ["Pre-clinical lab", "Dental clinics"],
    view: { photo: "dental-preclinical", alt: "A dental student at work in the pre-clinical lab", hfov: 100 },
    href: live("/dental"),
  },
  {
    id: "nursing-ahs",
    name: "Nursing & Allied Health Sciences",
    kind: "Health",
    accent: "mint",
    at: [160, -45],
    size: [40, 34],
    height: 22,
    summary: "Nursing and allied health programmes, taught in simulation labs before students reach the wards.",
    facilities: ["Operation theatre simulation", "Dialysis training", "Medical laboratory", "Nursing simulation centre"],
    view: { photo: "ahs-ot-simulation", alt: "Allied health students in an operation theatre simulation", hfov: 100 },
    href: live("/ahs"),
  },
  {
    id: "research",
    name: "Research & Innovation Block",
    kind: "Research",
    accent: "cyan",
    at: [40, -70],
    size: [40, 28],
    height: 22,
    summary: "Shared research facilities and Centres of Excellence used by every faculty.",
    facilities: ["Central Scientific Instrumentation Facility", "Medical Cobotics Centre (with IIT Delhi's I-Hub Foundation)", "Centre of Excellence in Deep Technology", "Book a lab or facility"],
    view: { photo: "research-characterisation", alt: "A researcher at a characterisation instrument", hfov: 100 },
    href: live("/research/introduction.html"),
  },
  {
    id: "library",
    name: "Central Library",
    kind: "Library",
    accent: "blue",
    at: [0, 10],
    size: [34, 34],
    height: 16,
    shape: "round",
    summary: "The main library at the centre of campus, one of six libraries across the university.",
    facilities: ["95,250+ books across six libraries", "Reading rooms"],
    view: { photo: "library-reading", alt: "A student reading in the library", hfov: 100 },
    href: live("/about/library.html"),
  },
  {
    id: "engineering",
    name: "Faculty of Engineering & Technology",
    kind: "Academic",
    accent: "sky",
    at: [-85, 55],
    size: [64, 32],
    height: 26,
    summary: "B.Tech, M.Tech and doctoral programmes, with labs for computing, electric vehicles and civil engineering.",
    facilities: ["Artificial intelligence lab", "Electric vehicle lab", "Concrete lab", "AI-Setu", "Computer labs"],
    view: { photo: "engineering-ev-lab", alt: "Engineering students building an electric go-kart", hfov: 100 },
    href: live("/engineering"),
  },
  {
    id: "sciences",
    name: "Sciences & Agriculture",
    kind: "Academic",
    accent: "sky",
    at: [-85, -20],
    size: [58, 30],
    height: 22,
    summary: "Basic and applied sciences and agricultural sciences, with field and lab work side by side.",
    facilities: ["Physics lab", "Mathematics lab", "Soil testing lab", "Plant biotechnology lab"],
    view: { photo: "science-physics", alt: "A student at a spectrometer in the physics lab", hfov: 100 },
    href: live("/science"),
  },
  {
    id: "pharmacy",
    name: "Pharmacy & Indian Medicine",
    kind: "Health",
    accent: "mint",
    at: [-20, -75],
    size: [40, 28],
    height: 18,
    summary: "SGT College of Pharmacy and the Ayurvedic programmes.",
    facilities: ["Pharmacy labs", "Ayurveda lab", "Acupuncture"],
    view: { photo: "pharmacy-microscopes", alt: "Pharmacy students at microscopes", hfov: 100 },
    href: live("/pharmacy"),
  },
  {
    id: "management-law",
    name: "Management, Commerce & Law",
    kind: "Academic",
    accent: "gold",
    at: [-165, 35],
    size: [44, 32],
    height: 20,
    summary: "Business, commerce and law programmes.",
    facilities: ["Lecture halls", "Computer lab"],
    view: { photo: "management-discussion", alt: "Management students in a group discussion", hfov: 100 },
    href: live("/cm"),
  },
  {
    id: "arts-media",
    name: "Media, Design & Hospitality",
    kind: "Academic",
    accent: "magenta",
    at: [-165, -45],
    size: [44, 34],
    height: 20,
    summary: "Film and media, fashion and design, and hotel and tourism programmes, taught in working studios and kitchens.",
    facilities: ["Media control room", "Editing suite", "Audio studio", "Garment lab", "Training kitchen"],
    view: { photo: "media-control-room", alt: "Students in the media control room", hfov: 100 },
    href: live("/masscomm"),
  },
  {
    id: "hostels-men",
    name: "Boys' Hostels",
    kind: "Hostel",
    accent: "pesto",
    at: [-120, -135],
    size: [26, 18],
    height: 22,
    count: 3,
    summary: "On-campus hostels for men. Staying in a hostel is optional.",
    facilities: ["Air-conditioned rooms", "Common areas for study and recreation", "Library, computer lab and internet"],
    view: { photo: "hostel-blocks", alt: "Hostel blocks on campus", hfov: 140 },
    href: live("/life-at-sgt/accommodation.html"),
  },
  {
    id: "hostels-women",
    name: "Girls' Hostels",
    kind: "Hostel",
    accent: "pesto",
    at: [120, -135],
    size: [26, 18],
    height: 22,
    count: 3,
    summary: "Separate, secure on-campus hostels for women. Staying in a hostel is optional.",
    facilities: ["Air-conditioned rooms", "Common areas for study and recreation", "Library, computer lab and internet"],
    view: { photo: "hostel-gate", alt: "The hostel entrance", hfov: 80 },
    href: live("/life-at-sgt/accommodation.html"),
  },
  {
    id: "sports",
    name: "Sports Complex & Grounds",
    kind: "Sports",
    accent: "gold",
    at: [0, -150],
    size: [90, 56],
    height: 0,
    shape: "field",
    summary: "Grounds and courts for football, basketball and volleyball, and open lawns for yoga.",
    facilities: ["Football ground", "Basketball court", "Volleyball court", "Yoga lawn"],
    view: { photo: "football", alt: "A football match on the campus ground", hfov: 110 },
    href: live("/life-at-sgt/student-welfare-centre.html"),
  },
];

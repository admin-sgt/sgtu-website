/** Everyone from outside the school named as leading a session in its events (articles.ts), latest first. */
import { words } from "@/lib/cms";
import { article } from "./articles";
type Expert = { name: string; who: string; gave: string; slug: string; abroad?: boolean };
const list: Expert[] = words("design/visiting-experts", "Visiting experts", [
  { name: "Mr. Praveen Tiwari", who: "Handloom expert", gave: "Handloom weaving", slug: "threads-of-innovation-reimagining-indias-handloom-heritage" },
  { name: "Mr. Subrata De", who: "Artist", gave: "Sketching for beginners", slug: "lines-to-life-beginners-sketching-journey" },
  { name: "Ms. Val Palmer", who: "Central Saint Martins, University of the Arts London", gave: "Design portfolio management", slug: "design-portfolio-management-val-palmer-ual", abroad: true },
  { name: "Mr. Tejas Shah", who: "Regional Representative, South Asia, Leeds Arts University, UK", gave: "Design portfolio management", slug: "expert-session-on-design-portfolio-management-by-leeds", abroad: true },
  { name: "Mr. Julferkar Ali Bhutto", who: "Fashion expert", gave: "Advanced draping", slug: "workshop-on-advanced-draping" },
  { name: "Ms. Shalini Tyagi", who: "Workshop leader", gave: "Hand pottery", slug: "workshop-on-hand-pottery" },
  { name: "Ms. Deeksha Bansal", who: "Photographer and social media marketer", gave: "Fashion and product photography", slug: "2-day-photography-workshop-at-sgt-university" },
  { name: "Ms. Kate Scully", who: "University of the Arts London", gave: "Portfolio design", slug: "workshop-on-portfolio-guidance", abroad: true },
  { name: "Ms. Margee Sharma", who: "Fashion stylist", gave: "Styling and personal grooming", slug: "fashion-styling-personal-grooming-webinar" },
  { name: "Mr. Amar Mithapalli", who: "Fashion choreographer and design educator", gave: "Fashion choreography", slug: "two-days-workshop-on-fashion-choreography" },
  { name: "Ms. Apurva Bhati", who: "Apparel designer, Delaware, USA", gave: "Lean startup and MVP", slug: "lean-startup-mvp-expert-talk", abroad: true },
  { name: "Mr. Prasoon Poddar", who: "Artist and design educator", gave: "Stencil printing", slug: "stencil-printing-workshop" },
  { name: "Ms. Ritu Singh", who: "Senior draping designer", gave: "Draping", slug: "draping-workshop-ritu-singh" },
  { name: "Ms. Komal Pahwa", who: "Guest speaker", gave: "Leather, its heritage and its uses today", slug: "leather-workshop-heritage-modern-applications" },
  { name: "Mr. C.M. Gupta", who: "Photographer", gave: "Five days of photography", slug: "5-day-photography-workshop" },
  { name: "Ms. Ella Davis", who: "University of the Arts London", gave: "Portfolio guidance", slug: "portfolio-guidance-session-by-ella-davis", abroad: true },
  { name: "Ms. Ildiko and Ms. Fruzsina Nagy", who: "Costume designers, Hungary", gave: "Costume design for stage and film", slug: "expert-session-on-costume-designing", abroad: true },
  { name: "Mr. Amit Gautam", who: "USHA International Ltd, Gurugram", gave: "Digital embroidery", slug: "workshop-on-recent-trends-in-digital-embroidery" },
  { name: "Ms. Leena Singh", who: "Founder of the label Ashima-Leena", gave: "A life in Indian fashion", slug: "expert-talk-by-ms-leena-singh" },
]);
export const experts = list.map((e) => ({ ...e, article: article(e.slug) }));

/**
 * Every event on sgtuniversity.ac.in/fashion/news-and-events, newest first: all 47, read 29 Dec 2026.
 * Titles are the live site's; only slips of typing and capitals are put right. The page shows them in turn, so a new
 * one needs only its line here and its photo in media/schools/design/events.
 *
 * Photos are the school's own, from each event's page. Where the live list shows a poster or a screenshot, this uses a
 * photograph from the same event: draping and pottery (Feb 2025), both photography workshops, Deeksharambh, lean startup
 * and Ritu Singh's workshop. The webinar has only its poster. Surajkund, Bharat Tex, the Craft Museum and lean startup
 * are trimmed of a camera app's stamp.
 */
import type { NewsItem } from "./types";
import { stories } from "@/lib/cms";
import { live } from "@/data/site";
import naturalDyeing from "@/media/schools/design/news-natural-dyeing.jpg";
import paridhanam from "@/media/schools/design/news-paridhanam-2026.jpg";
import handloom from "@/media/schools/design/news-handloom-day.jpg";
import sketching from "@/media/schools/design/news-sketching.jpg";
import valPalmer from "@/media/schools/design/events/design-portfolio-management-val-palmer-ual.jpg";
import boardMeeting from "@/media/schools/design/events/industry-advisory-board-meeting-school-of-design-sgt-university.jpg";
import gbtl from "@/media/schools/design/events/b-design-students-visit-gbtl-limited.jpg";
import designerWeek from "@/media/schools/design/events/bdesign-students-iidw.jpg";
import colorTherapy from "@/media/schools/design/events/color-therapy-on-canvas-relax-reflex-create.jpg";
import hrSession from "@/media/schools/design/events/session-on-human-resource-management-by-hr-team.webp";
import bodyLanguage from "@/media/schools/design/events/fod-and-l-d-team-host-insightful-session-on-communication-and-body-language.webp";
import wallArt from "@/media/schools/design/events/mou-signing-with-wall-art-pvt-ltd.webp";
import leeds from "@/media/schools/design/events/expert-session-on-design-portfolio-management-by-leeds.webp";
import nitra from "@/media/schools/design/events/fod-students-visit-nitra.webp";
import holi from "@/media/schools/design/events/holi-celebrations-through-block-printing.webp";
import draping from "@/media/schools/design/events/workshop-on-advanced-draping.webp";
import pottery from "@/media/schools/design/events/workshop-on-hand-pottery.webp";
import surajkund from "@/media/schools/design/events/visit-to-surajkund-mela-2025.webp";
import bharatTex from "@/media/schools/design/events/visit-to-bharat-tex-2025.webp";
import photography from "@/media/schools/design/events/2-day-photography-workshop-at-sgt-university.webp";
import kateScully from "@/media/schools/design/events/workshop-on-portfolio-guidance.webp";
import ipr from "@/media/schools/design/events/a-workshop-on-intellectual-property-rights-ipr.webp";
import styling from "@/media/schools/design/events/fashion-styling-personal-grooming-webinar.webp";
import craftMuseum from "@/media/schools/design/events/students-visit-national-craft-museum.webp";
import skills from "@/media/schools/design/events/skill-development-program-for-rural-women.webp";
import paridhanam24 from "@/media/schools/design/events/graduation-fashion-show-paridhanam-24.webp";
import choreography from "@/media/schools/design/events/two-days-workshop-on-fashion-choreography.webp";
import deeksharambh from "@/media/schools/design/events/deeksharambh-induction-program-faculty-of-design-2024.webp";
import leanStartup from "@/media/schools/design/events/lean-startup-mvp-expert-talk.webp";
import stencil from "@/media/schools/design/events/stencil-printing-workshop.webp";
import handloom24 from "@/media/schools/design/events/handloom-day-celebration-design-department-2024.webp";
import rituSingh from "@/media/schools/design/events/draping-workshop-ritu-singh.webp";
import leather from "@/media/schools/design/events/leather-workshop-heritage-modern-applications.webp";
import elements from "@/media/schools/design/events/workshop-elements-principles-design-fashion-interior.webp";
import photography24 from "@/media/schools/design/events/5-day-photography-workshop.webp";
import blockPrinting from "@/media/schools/design/events/block-printing-workshop-sgt-faculty-of-design.webp";
import dps from "@/media/schools/design/events/fod-hosts-creative-garment-upcycling-workshop-for-dps.webp";
import ellaDavis from "@/media/schools/design/events/portfolio-guidance-session-by-ella-davis.webp";
import costume from "@/media/schools/design/events/expert-session-on-costume-designing.webp";
import richaMill from "@/media/schools/design/events/visit-to-richa-processing-mill.webp";
import tradeFair from "@/media/schools/design/events/visit-to-india-international-trade-fair-2023.webp";
import saras from "@/media/schools/design/events/visit-to-saras-aajeevika-mela.webp";
import worldCostume from "@/media/schools/design/events/fashion-show-on-world-design-costume.webp";
import embroidery from "@/media/schools/design/events/workshop-on-recent-trends-in-digital-embroidery.webp";
import paridhanam23 from "@/media/schools/design/events/graduation-fashion-show-2023.webp";
import leenaSingh from "@/media/schools/design/events/expert-talk-by-ms-leena-singh.webp";
import needlePunch from "@/media/schools/design/events/workshop-on-needle-punch-embroidery.webp";

const page = (p: string) => live(`/fashion/news-and-events/${p}`);

const listed: NewsItem[] = [
  { title: "Colors of Nature: natural dyeing project wins Special Recommendation Award at Synergy 2026", date: "2026-11-20", tag: "Achievement", href: page("colors-of-nature-natural-dyeing-project-synergy-2026.html"), photo: { src: naturalDyeing, alt: "" } },
  { title: "Paridhanam 2026, annual fashion show: fashion beyond boundaries", date: "2026-09-28", tag: "Event", href: page("paridhanam-2026-annual-fashion-show.html"), photo: { src: paridhanam, alt: "" } },
  { title: "Threads of Innovation: reimagining India's handloom heritage", date: "2026-08-12", tag: "Event", href: page("threads-of-innovation-reimagining-indias-handloom-heritage.html"), photo: { src: handloom, alt: "" } },
  { title: "Lines to Life: a beginner's sketching journey", date: "2026-01-30", tag: "Event", href: page("lines-to-life-beginners-sketching-journey.html"), photo: { src: sketching, alt: "" } },
  { title: "Design portfolio management with Ms. Val Palmer from the University of the Arts London", date: "2026-01-22", tag: "Event", href: page("design-portfolio-management-val-palmer-ual.html"), photo: { src: valPalmer, alt: "" } },
  { title: "Industry Advisory Board meeting at School of Design, SGT University", date: "2025-10-11", tag: "Event", href: page("industry-advisory-board-meeting-school-of-design-sgt-university.html"), photo: { src: boardMeeting, alt: "" } },
  { title: "B.Design industrial visit to GBTL", date: "2025-10-07", tag: "Event", href: page("b-design-students-visit-gbtl-limited"), photo: { src: gbtl, alt: "" } },
  { title: "B.Design students shine at India International Designer Week (IIDW)", date: "2025-08-24", tag: "Event", href: page("bdesign-students-iidw.html"), photo: { src: designerWeek, alt: "" } },
  { title: "Color Therapy on Canvas: relax, reflex and create", date: "2025-06-03", tag: "Event", href: page("color-therapy-on-canvas-relax-reflex-create"), photo: { src: colorTherapy, alt: "" } },
  { title: "A session on human resource management by the HR team", date: "2025-03-28", tag: "Event", href: page("session-on-human-resource-management-by-hr-team.html"), photo: { src: hrSession, alt: "" } },
  { title: "School of Design and L&D team host insightful session on communication and body language", date: "2025-03-27", tag: "Event", href: page("fod-and-l-d-team-host-insightful-session-on-communication-and-body-language.html"), photo: { src: bodyLanguage, alt: "" } },
  { title: "MoU signing with Wall Art Pvt Ltd (industry collaboration)", date: "2025-03-20", tag: "News", href: page("mou-signing-with-wall-art-pvt-ltd.html"), photo: { src: wallArt, alt: "" } },
  { title: "Expert session on design portfolio management by Leeds Arts University, UK", date: "2025-03-20", tag: "Event", href: page("expert-session-on-design-portfolio-management-by-leeds.html"), photo: { src: leeds, alt: "" } },
  { title: "School of Design students visit NITRA, Ghaziabad, for industry exposure", date: "2025-03-19", tag: "Event", href: page("fod-students-visit-nitra.html"), photo: { src: nitra, alt: "" } },
  { title: "Holi celebrations through block printing", date: "2025-03-19", tag: "Event", href: page("holi-celebrations-through-block-printing.html"), photo: { src: holi, alt: "" } },
  { title: "Workshop on advanced draping", date: "2025-02-28", tag: "Event", href: page("workshop-on-advanced-draping.html"), photo: { src: draping, alt: "" } },
  { title: "Workshop on hand pottery", date: "2025-02-28", tag: "Event", href: page("workshop-on-hand-pottery.html"), photo: { src: pottery, alt: "" } },
  { title: "Visit to Surajkund Mela 2025: a cultural and educational experience", date: "2025-02-27", tag: "Event", href: page("visit-to-surajkund-mela-2025.html"), photo: { src: surajkund, alt: "" } },
  { title: "Visit to Bharat Tex 2025: a learning experience for students", date: "2025-02-27", tag: "Event", href: page("visit-to-bharat-tex-2025.html"), photo: { src: bharatTex, alt: "" } },
  { title: "Capturing Fashion Through the Lens: 2-day photography workshop at SGT University", date: "2025-02-21", tag: "Event", href: page("2-day-photography-workshop-at-sgt-university.html"), photo: { src: photography, alt: "" } },
  { title: "Workshop on portfolio guidance by Ms. Kate Scully from UAL London", date: "2024-11-23", tag: "Event", href: page("workshop-on-portfolio-guidance.html"), photo: { src: kateScully, alt: "" } },
  { title: "A workshop on intellectual property rights (IPR)", date: "2024-09-20", tag: "Event", href: page("a-workshop-on-intellectual-property-rights-ipr.html"), photo: { src: ipr, alt: "" } },
  { title: "Fashion styling and personal grooming webinar by expert Margee Sharma", date: "2024-09-18", tag: "Event", href: page("fashion-styling-personal-grooming-webinar.html"), photo: { src: styling, alt: "" } },
  { title: "School of Design students explore traditional crafts at National Craft Museum", date: "2024-09-15", tag: "Event", href: page("students-visit-national-craft-museum.html"), photo: { src: craftMuseum, alt: "" } },
  { title: "Skill development program for rural women, in collaboration with Samajik Vikas, SGT ka Prayas", date: "2024-09-07", tag: "Event", href: page("skill-development-program-for-rural-women.html"), photo: { src: skills, alt: "" } },
  { title: "Graduation fashion show: Paridhanam '24", date: "2024-09-01", tag: "Event", href: page("graduation-fashion-show-paridhanam-24.html"), photo: { src: paridhanam24, alt: "" } },
  { title: "Two-day workshop on fashion choreography", date: "2024-08-31", tag: "Event", href: page("two-days-workshop-on-fashion-choreography.html"), photo: { src: choreography, alt: "" } },
  { title: "Deeksharambh 2024: School of Design welcomes new batch with exciting induction program", date: "2024-08-29", tag: "Event", href: page("deeksharambh-induction-program-faculty-of-design-2024.html"), photo: { src: deeksharambh, alt: "" } },
  { title: "Lean startup and MVP: expert talk by apparel designer Apurva Bhati", date: "2024-08-29", tag: "Event", href: page("lean-startup-mvp-expert-talk.html"), photo: { src: leanStartup, alt: "" } },
  { title: "Workshop on paper stencil and printing", date: "2024-08-22", tag: "Event", href: page("stencil-printing-workshop.html"), photo: { src: stencil, alt: "" } },
  { title: "Handloom Day celebration 2024: embracing weaving artistry at SGT University's Design Department", date: "2024-08-17", tag: "Event", href: page("handloom-day-celebration-design-department-2024.html"), photo: { src: handloom24, alt: "" } },
  { title: "SGT University's School of Design hosts draping workshop with expert Ritu Singh", date: "2024-05-17", tag: "Event", href: page("draping-workshop-ritu-singh.html"), photo: { src: rituSingh, alt: "" } },
  { title: "Leather's heritage and modern applications: insights from School of Design workshop", date: "2024-05-02", tag: "Event", href: page("leather-workshop-heritage-modern-applications.html"), photo: { src: leather, alt: "" } },
  { title: "Workshop on elements and principles of design for fashion and interior design students", date: "2024-05-02", tag: "Event", href: page("workshop-elements-principles-design-fashion-interior.html"), photo: { src: elements, alt: "" } },
  { title: "5-day comprehensive photography workshop by C.M. Gupta at SGT University", date: "2024-04-06", tag: "Event", href: page("5-day-photography-workshop.html"), photo: { src: photography24, alt: "" } },
  { title: "SGT University celebrates creativity with block printing workshop by School of Design", date: "2024-03-21", tag: "Event", href: page("block-printing-workshop-sgt-faculty-of-design.html"), photo: { src: blockPrinting, alt: "" } },
  { title: "School of Design hosts creative garment upcycling workshop for DPS R.K. Puram students", date: "2024-02-09", tag: "Event", href: page("fod-hosts-creative-garment-upcycling-workshop-for-dps.html"), photo: { src: dps, alt: "" } },
  { title: "Portfolio guidance session by Ella Davis from UAL London inspires School of Design students", date: "2024-02-02", tag: "Event", href: page("portfolio-guidance-session-by-ella-davis.html"), photo: { src: ellaDavis, alt: "" } },
  { title: "Expert session on costume designing by Hungarian costume designers Ms. Ildiko and Ms. Fruzsina Nagy", date: "2024-01-15", tag: "Event", href: page("expert-session-on-costume-designing.html"), photo: { src: costume, alt: "" } },
  { title: "Visit to Richa Processing Mill", date: "2023-11-30", tag: "Event", href: page("visit-to-richa-processing-mill.html"), photo: { src: richaMill, alt: "" } },
  { title: "Visit to India International Trade Fair 2023", date: "2023-11-14", tag: "Event", href: page("visit-to-india-international-trade-fair-2023.html"), photo: { src: tradeFair, alt: "" } },
  { title: "Visit to Saras Aajeevika Mela", date: "2023-11-10", tag: "Event", href: page("visit-to-saras-aajeevika-mela.html"), photo: { src: saras, alt: "" } },
  { title: "Fashion show on 'World Design Costume'", date: "2023-11-03", tag: "Event", href: page("fashion-show-on-world-design-costume.html"), photo: { src: worldCostume, alt: "" } },
  { title: "Workshop on 'Recent Trends in Digital Embroidery'", date: "2023-10-26", tag: "Event", href: page("workshop-on-recent-trends-in-digital-embroidery.html"), photo: { src: embroidery, alt: "" } },
  { title: "Graduation fashion show 2023: Paridhanam", date: "2023-09-29", tag: "Event", href: page("graduation-fashion-show-2023-%E0%A4%AA%E0%A4%B0%E0%A4%BF%E0%A4%A7%E0%A4%BE%E0%A4%A8%E0%A4%AE.html"), photo: { src: paridhanam23, alt: "" } },
  { title: "Expert talk by Ms. Leena Singh: insights from a fashion design luminary", date: "2023-09-29", tag: "Event", href: page("expert-talk-by-ms-leena-singh.html"), photo: { src: leenaSingh, alt: "" } },
  { title: "Workshop on needle punch embroidery: crafting creativity with threads", date: "2023-08-22", tag: "Event", href: page("workshop-on-needle-punch-embroidery.html"), photo: { src: needlePunch, alt: "" } },
];
/** With the words and photos of the CMS, where it has them. */
export const events = stories("design", listed, (e) => e.href, (s, own) => ({ ...own, title: s.title, date: s.date, tag: s.tag ?? "Event", href: s.href, photo: s.photos[0] }));

/**
 * The six pages of the manuscript in the hero, two to a spread. A page is 750 by 1050 units; every box is x, y, width, height in
 * them. Folio.astro sets the pages in HTML and manuscript.ts paints the same pages on the leaves of the book, so a change here
 * changes both. The sentences are the faculty's own, from data/schools/ayurveda.ts.
 */
import { words } from "@/lib/cms";
import jars from "@/media/schools/ayurveda/departments/Dept-Samhita-Siddhanta.webp";
import heart from "@/media/schools/ayurveda/photos/ims-events2.webp";
import decoction from "@/media/schools/ayurveda/photos/PHD-Ayurveda-Shalya-Tantra.webp";
import mortar from "@/media/schools/ayurveda/photos/ims-heroImg.webp";
import advice from "@/media/schools/ayurveda/stories/event-1208.jpg";
import pressure from "@/media/schools/ayurveda/stories/blood-donation-charak2.webp";
import amla from "@/media/schools/ayurveda/plates/amla.webp";
import ashwagandha from "@/media/schools/ayurveda/plates/ashwagandha.webp";
import neem from "@/media/schools/ayurveda/plates/neem.webp";
import sections from "@/media/schools/ayurveda/plates/sections.webp";
import turmeric from "@/media/schools/ayurveda/plates/turmeric.webp";
import vasa from "@/media/schools/ayurveda/plates/vasabranch.webp";

import type { Page } from "./leaf-page";

export type Spread = { name: string; pages: [Page, Page] };

export const spreads: Spread[] = words<Spread[]>("ayurveda/home", "Home page: headings and labels", [
  { name: "Medicinal plants and foundations", pages: [
    { photo: { src: jars, alt: "Two students comparing jars of medicinal plant material", box: [22, 22, 706, 530], at: [0.35, 0.4] }, art: { src: ashwagandha, box: [440, 530, 270, 470], from: [0.77, 0.17] },
      title: { text: "Medicinal plants", box: [74, 592, 350, 110] }, text: { text: "The Department of Dravya Guna Vigyan teaches Ayurvedic pharmacology and materia medica.", box: [74, 712, 360, 200] }, name: { text: "Withania somnifera", at: [74, 920] } },
    { corner: "tr", photo: { src: heart, alt: "Three students studying a model of the heart", box: [22, 498, 706, 530], at: [0.5, 0.4] }, art: { src: sections, box: [470, 110, 222, 320], from: [0.75, 0.75] },
      title: { text: "Classical texts, modern science", box: [74, 96, 390, 110] }, text: { text: "The curriculum has an extensive focus on the Ayurvedic texts, diagnostic techniques and treatment interventions.", box: [74, 220, 390, 200] } },
  ] },
  { name: "Ayurvedic preparation", pages: [
    { photo: { src: decoction, alt: "Students stirring a decoction in a large iron pan with their teacher", box: [22, 22, 706, 530], at: [0.5, 0.5] }, art: { src: turmeric, box: [420, 550, 290, 400], from: [0.74, 0.25] },
      title: { text: "Prepared by hand", box: [74, 592, 340, 110] }, text: { text: "Students learn to prepare Ayurvedic medicines, following standard operating procedures.", box: [74, 712, 340, 200] }, name: { text: "Curcuma longa", at: [74, 920] } },
    { corner: "tl", photo: { src: mortar, alt: "A student at work with mortar and pestle", box: [22, 498, 706, 530], at: [0.4, 0.45] }, art: { src: amla, box: [230, 56, 460, 300], from: [0.33, 0.89] },
      text: { text: "The laboratory has instruments, charts, models and geologically identified specimens.", box: [74, 386, 600, 100] }, name: { text: "Phyllanthus emblica", at: [74, 340] } },
  ] },
  { name: "Clinical learning and the hospital", pages: [
    { photo: { src: advice, alt: "A doctor of the faculty advising a patient while students take notes", box: [22, 22, 706, 530], at: [0.42, 0.5] }, art: { src: vasa, box: [430, 530, 280, 460], from: [0.65, 0.07] },
      title: { text: "Clinical learning", box: [74, 592, 350, 110] }, text: { text: "Practical training takes place in the attached teaching hospital.", box: [74, 712, 340, 200] }, name: { text: "Justicia adhatoda", at: [74, 920] } },
    { corner: "tl", photo: { src: pressure, alt: "Students measuring blood pressure at a health camp of the faculty", box: [22, 498, 706, 530], at: [0.55, 0.95] }, art: { src: neem, box: [400, 60, 300, 300], from: [0.55, 0.67] },
      title: { text: "SGT Ayurveda Hospital", box: [74, 124, 330, 110] }, text: { text: "Outpatient services in 18 specialties and inpatient care round the clock.", box: [74, 386, 600, 100] }, name: { text: "Azadirachta indica", at: [74, 340] } },
  ] },
]);

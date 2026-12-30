import type { ImageMetadata } from "astro";
import { eng } from "./content";
import { live } from "@/data/site";
import hydrogen from "@/media/engineering/research/hydrogen-generation.jpg";
import wireless from "@/media/engineering/research/wireless-charging.jpg";
import electrolyser from "@/media/engineering/research/electrolyser-poster.jpg";
import msme from "@/media/engineering/research/msme-hackathon.jpg";
import excellence from "@/media/engineering/research/research-excellence.jpg";

/**
 * Research as published on sgtuniversity.ac.in, read 30 Dec 2026. Each photograph is the one the
 * university shows beside that item. Nothing here is inferred.
 */
export type Story = { title: string; text: string; dept: string; href: string; photo: ImageMetadata; alt: string };
const mech = eng("departments/mechanical-engineering.html"), ca = eng("departments/computer-applications.html");

/** Mechanical department page, Events & Achievements: "1st position in Natual Resources and sutanibility for Project
 *  Hydrogen Generation to Dr. Pushpinder Kumar, Mr. Asad Habeeb, and Students: Lavish Lakra, Reetesh, Tanish Choudhary". */
export const lead: Story = {
  title: "Hydrogen Generation", dept: "Mechanical Engineering", href: mech, photo: hydrogen,
  text: "First place in natural resources and sustainability, for a project by Dr. Pushpinder Kumar, Mr. Asad Habeeb and students Lavish Lakra, Reetesh and Tanish Choudhary.",
  alt: "Students receive a trophy on stage at a valedictory ceremony, with faculty beside them",
};

export const stories: Story[] = [
  // Same page: "1st Position in Future Tech and Innovation for Wireless Charging Station Project to Prof Dinesh Deshwal, and Students: Nikhil Kumar, Vishal and Ayush Kumar Jha in Synergy 2024".
  { title: "Wireless Charging Station", dept: "Mechanical Engineering", href: mech, photo: wireless, text: "First place in future tech and innovation at Synergy 2024.", alt: "The team with certificates and a trophy on the Synergy 2024 stage" },
  // Same page: "1st position in poster presentation “Fabrication of Electrolyser for Hydrogen Production” at Rukmini Devi Institute, New Delhi".
  { title: "Fabrication of an electrolyser for hydrogen production", dept: "Mechanical Engineering", href: mech, photo: electrolyser, text: "First place for the research poster, Rukmini Devi Institute, New Delhi.", alt: "People holding certificates at a poster presentation competition" },
  // Computer Applications department page, Events: "Secured a ₹15 lakh grant at MSME Idea Hackathon 5.0 for an innovative AI-based solution".
  { title: "₹15 lakh grant for an AI-based solution", dept: "Computer Applications", href: ca, photo: msme, text: "Secured at MSME Idea Hackathon 5.0.", alt: "Two people with a trophy and certificates beside three others on stage" },
  // Same page: "Recognized with the Research Excellence Award and 2nd Prize at Synergy for excellence in research, innovation, and patent contributions".
  { title: "Research Excellence Award", dept: "Computer Applications", href: ca, photo: excellence, text: "For research, innovation and patent contributions.", alt: "A Research Excellence Award cheque being presented on stage" },
];

/** University IPR Cell, "IPR Patents 2024" (research/docs/Patents-2024.xlsx): rows whose faculty includes FEAT
 *  (engineering), type Patent, status Published. */
export const patentsHref = live("/research/ipr");
export const patents: [string, string][] = [
  ["Smart crop field barricade system", "202411057500"],
  ["Modular water tank cleaning system", "202411046912"],
  ["Medicine dispensing device for visually impaired", "202411059129"], // with FIMS
  ["Automated teeth and gums cleaning device", "202411046910"], // with FDSC
  ["Medicated thread preparation device", "202411057499"], // with FIMS
];

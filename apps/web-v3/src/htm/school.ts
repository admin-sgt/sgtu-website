/** Facts about the School of Hotel & Tourism Management that its own page and its inner pages share. */
import { photo } from "./photos";

export const SCHOOL = "School of Hotel & Tourism Management", HOME = "/htm";

/* the school's: home page (2014, ten labs), its banner (package, stipend, patents) and the Ambrosia lab page (covers) */
export const figures = [
  { n: "2014", t: "Established" }, { n: "10", t: "Training labs" }, { n: "92", t: "Covers at Ambrosia, the training restaurant" },
  { n: "₹23+ lakh", t: "Highest annual package" }, { n: "₹2.5 lakh", t: "Highest monthly stipend" }, { n: "12", t: "Patents" },
];

/* Recruiters: the school's own "Our Recruiters" logos. */
export const recruiters = [
  // the best known first
  ["taj.webp", "Taj"], ["hyatt.webp", "Hyatt"], ["courtyard-by-marriott.webp", "Courtyard by Marriott"], ["itc-hotel-group.webp", "ITC Hotels"], ["the-leela-palaces.webp", "The Leela"], ["emirates-logo.webp", "Emirates"],
  ["westin-hotels.webp", "Westin"], ["holiday-inn.webp", "Holiday Inn"], ["trident.webp", "Trident"], ["four-points.webp", "Four Points by Sheraton"], ["andaz-hotel.webp", "Andaz"], ["vivanta.webp", "Vivanta"],
  ["park-inn.webp", "Park Inn by Radisson"], ["fortune.webp", "Fortune Hotels"], ["icf.webp", "Indian Culinary Forum"], ["laubergade.webp", "L'Aubergade"], ["france-hotel.webp", "Château de Chailly"],
].map(([file, name]) => ({ src: photo(`recruiters/${file}`), name }));

/* its vision and mission, from the school's home page */
export const vision = "Our vision is to be a centre of excellence in hospitality and tourism education, cultivating innovative, ethical and globally competitive professionals.";
export const mission = "To offer industry-driven education in hospitality, tourism, and culinary arts by integrating academic knowledge with hands-on experience. We strive to foster leadership, creativity, and cultural sensitivity while building strong industry linkages, encouraging research, and promoting sustainable and service-oriented values for professional and societal development.";

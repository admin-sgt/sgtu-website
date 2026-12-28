/**
 * What the school can show for itself: rankings, wins, graduates and the firms that hire
 * them. From the 2026 law brochure (sgtuniversity.ac.in/assets/brochures-2026/law-brochure.pdf),
 * read 28 Dec 2026, as published.
 */
import type { ImageMetadata } from "astro";
const photos = import.meta.glob<{ default: ImageMetadata }>(["./media/{wins,life,partners,visits}/*.jpg", "./media/alumni/*.webp", "./media/recruiters/*.{png,svg}"], { eager: true });
export const shot = (file: string) => photos[`./media/${file}`].default;

/** Law school rankings by GHRDC, the Global Human Resource Development Centre. */
export const ranks = [
  { place: "1", category: "Law schools in Haryana" },
  { place: "2", category: "Law schools in the North region" },
  { place: "2", category: "Law schools of eminence" },
];
export const figures = [
  { figure: "₹30 lakh+", text: "Highest annual alumni package" },
  { figure: "115+", text: "Research publications" },
  { figure: "35+", text: "Faculty members" },
  { figure: "1:20", text: "Teacher–student ratio" },
  { figure: "20+", text: "Online databases" },
  { figure: "100%", text: "Maximum merit scholarship" },
];

export const wins = [
  { result: "Winners", of: "B.L. Purohit Memorial National Moot, 2025", photo: shot("wins/purohit.jpg"), alt: "Three students in court dress with medals and a tall trophy" },
  { result: "Best memorial", of: "Lex Judicium National Moot, 2026", photo: shot("wins/lex-judicium.jpg"), alt: "Two students holding a trophy and a prize cheque for ₹30,000" },
  { result: "Runners-up", of: "DGIM National Moot, 2025", photo: shot("wins/dgim.jpg"), alt: "Students receiving a prize cheque and trophy on stage" },
  { result: "Runners-up and best memorial", of: "Bahra University National Moot, 2024", photo: shot("wins/bahra.jpg"), alt: "Three students with certificates and a trophy" },
];

export const graduates = [
  { post: "Assistant District Attorney", at: "Prosecution Department, Haryana", name: "Rama Kumari", degree: "LL.B. (Hons.)", photo: shot("alumni/rama.webp") },
  { post: "Professor", at: "Jindal Global University", name: "Digvijay", degree: "LL.M.", photo: shot("alumni/digvijay.webp") },
  { post: "Founder and Managing Partner", at: "Abhyant Legal LLP", name: "Harsh Shukla", degree: "B.A. LL.B. (Hons.)", photo: shot("alumni/shukla.webp") },
  { post: "Assistant Professor", at: "Indian Law Institute, New Delhi", name: "Dr. Parineet Kaur", degree: "LL.M.", photo: shot("alumni/kaur.webp") },
  { post: "Legal Head", at: "Nowara Realty", name: "Sagar Yadav", degree: "B.A. LL.B. (Hons.)", photo: shot("alumni/sagar.webp") },
  { post: "Associate", at: "UnitedLex", name: "Utkarsh", degree: "BBA LL.B. (Hons.)", photo: shot("alumni/utkarsh.webp") },
  { post: "Senior Executive, Legal", at: "India Glass Limited", name: "Harmandeep Kaur", degree: "BBA LL.B. (Hons.)", photo: shot("alumni/harmandeep.webp") },
  { post: "Senior Executive", at: "OXYZO", name: "Dikshant Bajaj", degree: "B.A. LL.B. (Hons.)", photo: shot("alumni/bajaj.webp") },
  { post: "Assistant Professor", at: "Trinity Institute of Professional Studies", name: "Jyoti Verma", degree: "LL.B. (Hons.)", photo: shot("alumni/verma.webp") },
];

/**
 * As listed in the brochure, with each firm's mark taken from its own website (L&L Partners,
 * Pangea3, Touchstone, Centrik and Lexpeeps from an archived copy). The brochure also lists "Atlas Legal
 * Partners", but under the logo of a family law practice in Istanbul, so it is left out until confirmed.
 */
export const recruiters: { name: string; logo: ImageMetadata; onDark?: boolean }[] = [
  { name: "Khaitan & Co", logo: shot("recruiters/khaitan.svg") },
  { name: "Desai & Diwanji", logo: shot("recruiters/desai-diwanji.svg") },
  { name: "Pangea3", logo: shot("recruiters/pangea3.png") },
  { name: "L&L Partners", logo: shot("recruiters/ll-partners.png") },
  { name: "Phoenix Legal", logo: shot("recruiters/phoenix.svg") },
  { name: "Touchstone Partners", logo: shot("recruiters/touchstone.png") },
  { name: "Khurana & Khurana", logo: shot("recruiters/khurana.png") },
  { name: "Centrik", logo: shot("recruiters/centrik.png") },
  { name: "Lawyered", logo: shot("recruiters/lawyered.png"), onDark: true },
  { name: "Lexpeeps", logo: shot("recruiters/lexpeeps.png") },
  { name: "LawVS", logo: shot("recruiters/lawvs.png") },
];

export const life = [
  { photo: shot("life/freshers.jpg"), caption: "Fresher’s party" },
  { photo: shot("life/parliament.jpg"), caption: "Youth Parliament" },
  { photo: shot("life/film.jpg"), caption: "Akshay Kumar on campus, April 2026" },
  { photo: shot("life/farewell.jpg"), caption: "Farewell 2026" },
  { photo: shot("life/synergy.jpg"), caption: "Synergy Gyanotsav 2026" },
  { photo: shot("life/holi.jpg"), caption: "Phoolon ki Holi" },
  { photo: shot("life/night.jpg"), caption: "Cultural night" },
  { photo: shot("life/gala.jpg"), caption: "Gala night" },
  { photo: shot("life/summit.jpg"), caption: "ODR Policy Summit 2024" },
];

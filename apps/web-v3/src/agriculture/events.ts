/**
 * What each news story shows besides its text: its kind, its drawing, and the facts and theme set large.
 * Every figure, place and date is stated in the story itself (stories.json). `on` is left out where the
 * story gives no date of its own; the page then shows when it was published. `heads` are our own
 * short headings for long stories that have none, keyed by the block they come before.
 */
export const kinds = [
  { id: "festival", label: "Festivals and melas", one: "Festival" },
  { id: "visit", label: "Field visits", one: "Field visit" },
  { id: "farmers", label: "With farmers", one: "With farmers" },
  { id: "research", label: "Awards and research", one: "Research" },
  { id: "campus", label: "Talks and careers", one: "On campus" },
] as const;
export type Kind = (typeof kinds)[number]["id"];
export type Drawing = "flower" | "wheat" | "mango" | "bee" | "sapling" | "drop" | "leaf" | "millet" | "carrot" | "graft" | "sprouts" | "apple";
export type Event = {
  kind: Kind; label?: string; draw: Drawing; on?: string; place?: string; /** Who it was held with. */ partner?: string;
  facts?: [figure: string, label: string][]; theme?: string; heads?: Record<number, string>;
  /** Where the faces are, when the photograph is cropped. */ focus?: string;
};

const garden = "University Garden, SGT University";
const iari = "IARI, Pusa, New Delhi";
export const events: Record<string, Event> = {
  "farmers-awareness-programme-balanced-fertilizer-organized-by-sgt-university": {
    kind: "farmers", draw: "wheat", place: "Mankrola village, Gurugram", facts: [["45", "farmers"], ["24", "of them women"]],
    heads: { 2: "The Dean’s advice", 4: "What the experts covered", 7: "What the farmers asked for" } },
  "international-engagement-visit-to-aardo": {
    kind: "research", label: "Partnership", draw: "graft", place: "African-Asian Rural Development Organization", facts: [["36", "member countries"]],
    heads: { 2: "The meeting" } },
  "basant-utsav-2026-at-sgt-university-celebrates-women-in-agriculture-with-national-and-international-participation": {
    kind: "festival", label: "Flower show", draw: "flower", on: "9 February 2026", facts: [["7+", "years of the show"]], theme: "Women in Agriculture",
    heads: { 1: "Women in agriculture", 2: "The guests", 5: "Competitions" } },
  "4th-farmers-convention": {
    kind: "research", label: "Award", draw: "wheat", on: "17 December 2025", place: "Constitution Club of India, New Delhi", facts: [["60", "students attended"]],
    heads: { 1: "On the panel" } },
  "educational-visit-icar-iari": { kind: "visit", draw: "leaf", on: "31 October 2025", place: "ICAR–IARI, New Delhi", facts: [["3", "divisions’ farms: fruit, vegetables, flowers"]] },
  "exposure-visit-to-basai-2025": {
    kind: "visit", draw: "leaf", on: "23 September 2025", place: "India Habitat Centre, New Delhi", facts: [["4", "sessions"]],
    heads: { 1: "The sessions", 3: "What students gained" } },
  "educational-visit-to-iari": { kind: "visit", draw: "leaf", on: "22 September 2025", place: iari },
  "exposure-visit-to-saras-aajeevika-mela-2025": { kind: "visit", draw: "sprouts", on: "19 September 2025", place: "Major Dhyan Chand National Stadium, New Delhi", facts: [["9 to 4", "the hours of the visit"]] },
  "mou-between-iari-and-sgt-university": {
    kind: "research", label: "Partnership", draw: "graft", place: iari, facts: [["4", "areas of work together"]],
    heads: { 1: "What it makes possible", 3: "Who made it happen" } },
  "mango-festival-2025": {
    kind: "festival", draw: "mango", place: "SGT University", facts: [["35+", "mango varieties"], ["200+", "school students"]],
    heads: { 1: "The guests", 4: "Contests", 5: "The mango exhibition", 6: "Message and prizes" } },
  "farmer-workshop-on-kitchen-gardening-organized-at-birhera-village": {
    kind: "farmers", draw: "carrot", on: "1 May 2025", place: "Birhera village", facts: [["25", "farmers"], ["30", "students"]], heads: { 9: "What they covered" } },
  "educational-visit-to-ccs-haryana-agricultural-university": { kind: "visit", draw: "leaf", on: "24 April 2025", place: "Bawal, Haryana", facts: [["5", "labs and units"]] },
  "agri-job-fair-2025": { kind: "campus", label: "Careers", draw: "sprouts", on: "24 and 25 March 2025", place: "A Block, SGT University", facts: [["9", "organisations interviewing"], ["68", "agriculture students"]] },
  "1st-prize-at-AIU-anveshan-24-25": {
    kind: "research", label: "Award", draw: "bee", on: "10 and 11 March 2025", place: "Chitkara University, Chandigarh", facts: [["1st", "prize, Agricultural Sciences"], ["₹75,000", "cash prize"]],
    heads: { 2: "Thank you" } },
  "basant-utsav-2025": {
    kind: "festival", label: "Flower show", draw: "flower", on: "24 February 2025", place: garden, facts: [["7th", "flower show"]],
    heads: { 2: "The inauguration", 3: "In the garden" } },
  "sgt-university-revolutionizes-agriculture-in-south-haryana": {
    kind: "research", draw: "apple", on: "25 January 2025", place: "Research and demonstration farm, Kaliawas", facts: [["4", "fruits: apple, pear, peach, plum"]],
    heads: { 1: "What it needs", 2: "What it could change" } },
  "celebrating-agricultural-education-day": { kind: "campus", draw: "sprouts", place: "SGT University", facts: [["2", "schools took part"]], heads: { 1: "The schools" } },
  "7th-industry-academia-annual-conclave": {
    kind: "campus", label: "Conclave", draw: "sprouts", place: "Hyatt Regency, New Delhi", facts: [["200+", "delegates"], ["50", "startups"], ["20", "panel discussions"]], theme: "Employment & Employability: Ascending the Curve",
    heads: { 2: "Startups and panels", 5: "The inaugural session", 6: "Awards and insights" } },
  "ek-ped-ma-ke-naam": { kind: "campus", label: "Plantation drive", draw: "sapling", on: "17 September 2024" },
  "educational-tour-to-iari": { kind: "visit", draw: "leaf", on: "9 September 2024", place: iari, focus: "50% 80%", theme: "The Future of Farming: Sowing the Seeds of Change" },
  "management-of-beneficial-insects": {
    kind: "campus", label: "Training", draw: "bee", place: "SGT University", facts: [["3", "days"], ["3", "subjects: silk, lac, bees"]] },
  "visit-report-institute-of-pesticide-formulation-technology": { kind: "visit", draw: "leaf", place: "IPFT, Gurugram" },
  "krishi-mela-2024": {
    kind: "visit", draw: "wheat", on: "18 March 2024", place: "CCS Haryana Agricultural University", theme: "Importance of Drones in Farming",
    heads: { 1: "Why they went", 3: "What they saw", 4: "Manures and drones" } },
  "basant-utsav-2024": {
    kind: "festival", label: "Flower show", draw: "flower", on: "19 February 2024", place: garden, facts: [["6th", "flower show"]],
    heads: { 2: "The chief guest", 3: "The flowers" } },
  "millet-mela-2023": {
    kind: "festival", draw: "millet", on: "18 and 19 December 2023", facts: [["13", "faculties and departments"], ["~150", "faculty members and students"]],
    heads: { 2: "The inauguration", 4: "At the stalls", 5: "Health check-ups and coverage" } },
  "kisan-mela-2023": { kind: "farmers", draw: "wheat", on: "5 December 2023", partner: "Department of Agriculture & Farmer’s Welfare, Haryana", heads: { 1: "On show" } },
  "opportunities-for-collaboration-in-agricultural-research": { kind: "research", label: "Seminar", draw: "graft", on: "21 to 23 September 2023", facts: [["3", "days"]], heads: { 1: "Who came" } },
  "basant-utsav-2023": { kind: "festival", label: "Flower show", draw: "flower", on: "20 February 2023", place: garden, facts: [["5th", "flower show"]] },
  "world-water-day-celebration": { kind: "campus", draw: "drop", on: "22 March 2023", focus: "50% 58%", facts: [["4", "competitions"], ["30", "participants"]], theme: "Accelerating Change to Solve the Water and Sanitation Crisis" },
};
export const blog: Event = { kind: "campus", label: "Blog", draw: "leaf" };

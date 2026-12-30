/**
 * SGT University Scholarship and Financial Aid Policy 2026-27, version 1.0, valid from 4 December 2025, as it applies to
 * this faculty. Read in full, 30 Dec 2026: sgtuniversity.ac.in/about/docs/scholarship-policy-2026-27-I.pdf (a scan, 11 pages).
 * It was the newest one published that day. When the next comes out, update this file and waiver.ts.
 *
 * The policy does not apply to BPT (its disclaimer, point 4), so BPT gets a fee plan instead of the slider.
 *
 * To confirm with admissions:
 *  - MPT: the postgraduate waivers are "only for non-medical PG courses". MPT is not on the list of excluded degrees;
 *  - PG Diploma: the policy speaks of a "one year PG Programme" and does not name the diploma;
 *  - the alumni waiver "can be combined with merit-based" ones, while the general rules allow one scholarship at a time.
 * The Ph.D. concessions are from the university's Ph.D. Regulations 2022, as in law/curriculum.ts.
 */
import { live } from "@/data/site";
import { path } from "../content";

export const scholarshipsHref = `${path}/scholarships`;
export const policyHref = live("/about/docs/scholarship-policy-2026-27-I.pdf");

/** `split`: the part of the waiver given in each year. */
type Covered = { kind: "covered"; fee: number; split: number[]; by: string; how: string; spread: string; check?: string; alumni?: boolean };
type Outside = { kind: "outside"; title: string; text: string[]; rows: { v: string; t: string; href?: string }[]; rowsTitle: string };
export type Aid = { slug: string; label: string; of?: string } & (Covered | Outside);

const degree = "Your aggregate marks in the qualifying degree";
const twoYears = "In a two-year programme half of the waiver comes off each year: a 100% waiver is 50% off year one and 50% off year two.";
const oneYear = "In a one-year programme the whole waiver comes off that year.";
const mpt = "The postgraduate waivers are for non-medical courses. MPT is not on the policy’s list of excluded degrees, but ask admissions to confirm yours before you rely on it.";

const base = `${path}/programmes/`;

export const aid: Aid[] = [
  { slug: "bpt-bachelor-of-physiotherapy", label: "BPT", kind: "outside", title: "Plan your BPT fee",
    text: ["Tuition is ₹2,40,000 a year, or ₹9,60,000 for the four academic years at the current fee. You pay it semester by semester, ₹1,20,000 at a time.", "The university’s scholarship waivers are currently for its other programmes, so budget for the full tuition. They can help with your next degree."],
    rowsTitle: "Where scholarships open up", rows: [
      { v: "Up to 100%", t: "B.Sc. Sports and Exercise Sciences, on your Class 12 marks", href: `${base}bsc-sports-science#scholarships` },
      { v: "Up to 100%", t: "MPT after your BPT, with a higher waiver for SGT graduates", href: `${base}mpt-master-of-physiotherapy#scholarships` },
    ] },
  { slug: "bsc-sports-science", label: "B.Sc.", kind: "covered", fee: 120000, split: [0.5, 0.25, 0.25], by: "Your best four Class 12 subjects, English included",
    how: "A CUET percentage counts too. Additional and optional subjects are left out of the best four, and the board must be a recognised one.",
    spread: "In a three-year degree the waiver is spread: a 100% waiver is 50% off year one, then 25% off each of the next two. The internship year is not counted here." },
  { slug: "mpt-master-of-physiotherapy", label: "MPT", of: "Orthopaedics, Sports, Neurology", kind: "covered", fee: 200000, split: [0.5, 0.5], by: degree, how: "For MPT the qualifying degree is usually the BPT.", spread: twoYears, check: mpt, alumni: true },
  { slug: "mpt-master-of-physiotherapy", label: "MPT", of: "Cardiopulmonary, Obs and Gynae, Community", kind: "covered", fee: 150000, split: [0.5, 0.5], by: degree, how: "For MPT the qualifying degree is usually the BPT.", spread: twoYears, check: mpt, alumni: true },
  { slug: "msc-in-strength-conditioning", label: "M.Sc.", kind: "covered", fee: 150000, split: [1], by: degree, how: "The policy goes by the aggregate, not your best subjects.", spread: oneYear, alumni: true },
  { slug: "pg-diploma-in-strength-conditioning", label: "PG Diploma", kind: "covered", fee: 120000, split: [1], by: degree, how: "The policy goes by the aggregate, not your best subjects.", spread: oneYear, check: "The policy covers one-year postgraduate programmes but does not name the PG Diploma. Ask admissions to confirm before you rely on it.", alumni: true },
  { slug: "phd-in-physiotherapy", label: "Ph.D.", kind: "outside", title: "The Ph.D. has concessions of its own",
    text: ["The scholarship policy is for undergraduate and postgraduate programmes. For the Ph.D., the university’s doctoral regulations set fee concessions instead.", "Tuition is ₹75,000 a semester. Ask admissions which concession is open to you this year."],
    rowsTitle: "Fee concessions", rows: [{ v: "50%", t: "Teaching and other staff of SGT University" }, { v: "25%", t: "Bachelor’s and master’s degrees both from SGT" }, { v: "20%", t: "Master’s degree from SGT" }] },
];

/** Waivers that do not depend on marks. */
export const others = [
  { v: "50%", who: "National-level achievers", t: "In sport, music, dance, theatre, fine arts or another co-curricular activity", when: "At admission", proof: "A certificate no more than two years old" },
  { v: "25%", who: "State-level achievers", t: "In the same fields", when: "At admission", proof: "A certificate no more than two years old" },
  { v: "35%", who: "Brothers and sisters", t: "Of two siblings, one can claim it", when: "Once, at admission", proof: "Proof that you are siblings" },
  { v: "35%", who: "Family of SGT staff", t: "Son, daughter, husband or wife of a university employee", when: "Every year, while the employee stays in service", proof: "" },
  { v: "5%", who: "Forces families", t: "Children and wards of serving or retired defence and paramilitary personnel", when: "Once, at admission", proof: "A service certificate or ID" },
  { v: "5%", who: "Girls and women", t: "Open to every female student", when: "Once, at admission", proof: "" },
  { v: "5%", who: "Students from three regions", t: "The North-Eastern states, the southern states and specified hilly regions", when: "Every year", proof: "" },
  { v: "100%", who: "Girdhari Lal Dogra Trust", t: "Students the trust nominates", when: "Spread over the programme", proof: "The trust’s nomination" },
];
export const certificates = "Certificates for sport and the arts are checked by the Scholarship Committee. The policy accepts those issued by the Ministry of Culture or recognised bodies such as the National School of Drama, the Indira Gandhi National Centre for the Arts, Sahitya Akademi, Lalit Kala Akademi, the Centre for Cultural Resources and Training and the Zonal Cultural Centres.";

/** For SGT graduates who come back for a postgraduate programme. First year only. */
export const alumni = [{ m: "90% and above", v: "100%" }, { m: "80 to 90%", v: "55%" }, { m: "70 to 80%", v: "30%" }, { m: "60 to 70%", v: "20%" }, { m: "Referred by an alumnus", v: "5%" }];

/** The waiver open from the second year. */
export const keep = ["75% or more overall, every subject passed at the first attempt", "At least 80% attendance, in theory and practicals", "No dues to the university, and a clean conduct record", "No scholarship from the government or another institution", "A Scholar Project, approved and supervised by the Dean or a faculty member", "An application to the Dean within one month of the results"];

export const rules = [
  { t: "One at a time", p: "If you qualify for several, you get the highest, not the sum." },
  { t: "Tuition only", p: "Hostel, transport, examination and registration charges stay with you." },
  { t: "First come, first served", p: "Seats with a waiver are limited. Pay the acceptance fee by the date in your offer letter." },
  { t: "Reviewed every semester", p: "No waiver renews itself. The Scholarship Committee decides each time." },
  { t: "Yours alone", p: "A waiver cannot be passed on, or moved to another programme or session." },
  { t: "Lost for misconduct", p: "Ragging, unfair means in an examination or breaking university rules ends it." },
];
export const standing = "From the university’s 2026–27 scholarship policy, the latest published. The university can change it without notice, and the Vice Chancellor’s decision is final. Ask admissions to confirm your amount.";

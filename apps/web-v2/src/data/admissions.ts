/**
 * Admissions content, from SGT University's own documents (read Nov 2026):
 *  - Admission procedure: sgtuniversity.ac.in/admissions/admission-procedure
 *  - Scholarship Policy 2026-2027, version 1.0, valid from 4 Dec 2025 (IQAC)
 *  - University FAQ: sgtuniversity.ac.in/faq
 * Dates are deliberately not given: the live procedure page still shows
 * 2023-24 PhD dates. Admissions should supply the 2026-27 calendar.
 */

export const sources = {
  procedure: "https://sgtuniversity.ac.in/admissions/admission-procedure",
  scholarshipPolicy: "https://sgtuniversity.ac.in/about/docs/scholarship-policy-2026-27-I.pdf",
  refundPolicy:
    "https://sgtuniversity.ac.in/assets/docs/Admission-Withdrawal-Cancellation-and-Fee-Refund-Policy-2023-24-for-New-Admissions-1-3-2.pdf",
  medicalPg: "https://sgtuniversity.ac.in/admissions/admit-for-md-ms-mds",
  phd: "https://sgtuniversity.ac.in/research/phd",
  faq: "https://sgtuniversity.ac.in/faq",
  accommodation: "https://sgtuniversity.ac.in/life-at-sgt/accommodation",
};

export const registrationFee = "₹1,500";

export const admissionBasis =
  "Admission is made strictly on the merit of the qualifying examination, or on the eligibility criteria set by the regulatory and statutory bodies, whichever applies. For technical courses, candidates who appeared in JEE Main 2026 are given preference.";

export const onlineSteps = [
  { title: "Register online", text: "Open the admission portal, choose your programme and specialisation, and generate your brochure number." },
  { title: "Complete the application", text: `Fill in your details and pay the registration fee of ${registrationFee}. You will receive a confirmation by SMS and email.` },
  { title: "Personal interview", text: "Attend a personal interview, held online on Zoom." },
  { title: "Provisional admission", text: "If you are eligible, confirm your provisional admission online." },
];

export const offlineSteps = [
  { title: "Visit the admission cell", text: "Enquire in person at the Admission Cell on campus. A counsellor is assigned to you." },
  { title: "Counselling and documents", text: "Your counsellor explains courses, eligibility and fees, and verifies your documents." },
  { title: "Application fee", text: `If you are eligible, pay the application fee of ${registrationFee}.` },
  { title: "Interview and offer", text: "Attend a personal interview on campus. If selected, you are offered provisional admission." },
];

export const documents = [
  "Class 10 and Class 12 mark sheets (original)",
  "Class 10 and Class 12 pass certificates (original)",
  "Graduation mark sheets and degree (original), for postgraduate programmes",
  "Passport-size photographs of the applicant, mother and father",
  "Copy of Aadhaar card",
  "Character certificate and migration certificate (original)",
  "Copy of Haryana domicile certificate, if applicable",
  "Caste certificate or gap certificate, if applicable",
];

export const provisionalNote =
  "You can apply before your Class 12 or graduation results are declared. Admission is then provisional, subject to submitting your mark sheets before the session starts.";

/** Scholarship Policy 2026-27. Percentages are of tuition fee. */
export const scholarships = {
  ug: {
    title: "Undergraduate (Class 12 or CUET marks)",
    columns: ["Marks in Class 12 / CUET", "Tuition fee waiver"],
    rows: [
      ["90% and above", "100%"],
      ["80% to 89.99%", "50%"],
      ["70% to 79.99%", "25%"],
    ],
    notes: [
      "The waiver is spread over the programme: 50%, 25%, 25% across a three-year degree; 50%, 20%, 15%, 15% across a four-year degree, provided you stay eligible.",
      "Marks are the best four subjects, with English compulsory. Lateral-entry students are assessed on the aggregate of their qualifying programme.",
      "Not applicable to MBBS, BDS, BAMS, B.Sc. Nursing, B.Pharm, BPT, B.Sc. Clinical Psychology and B.Tech CSE (AIFT and SPE).",
      "Limited seats, awarded first come, first served.",
    ],
  },
  ugSchools: {
    title: "Undergraduate: Hotel Management, Design, Mass Communication, Education, Agricultural Sciences, Basic and Applied Sciences",
    columns: ["Marks in Class 12 / CUET", "Tuition fee waiver"],
    rows: [
      ["90% and above", "100%"],
      ["75% to 89.99%", "50%"],
      ["60% to 74.99%", "25%"],
    ],
    notes: ["Based on the aggregate marks of the qualifying programme, spread over the years as above."],
  },
  pg: {
    title: "Postgraduate (marks in the qualifying degree)",
    columns: ["Marks in qualifying degree", "Tuition fee waiver"],
    rows: [
      ["90% and above", "100%"],
      ["80% to 89.99%", "50%"],
      ["70% to 79.99%", "25%"],
    ],
    notes: [
      "For two-year programmes the waiver is split equally between the two years; for one-year programmes it applies in full in the first year.",
      "Non-medical postgraduate programmes only. Not applicable to MD, MS, MDS, M.A. Clinical Psychology, M.Phil. Clinical Psychology, the Professional Diploma in Clinical Psychology, M.Sc. Agriculture (Agronomy) and M.Tech.",
    ],
  },
  business: {
    title: "Business school (CAT or MAT percentile)",
    columns: ["Entrance exam percentile", "Tuition fee waiver"],
    rows: [
      ["95 and above", "50%"],
      ["90 to 94.99", "30%"],
      ["80 to 89.99", "20%"],
      ["70 to 79.99", "10%"],
    ],
    notes: ["Split equally between Year 1 and Year 2."],
  },
  alumni: {
    title: "SGT University alumni (first year of a postgraduate programme)",
    columns: ["Marks in SGT degree", "Tuition fee waiver"],
    rows: [
      ["90% and above", "100%"],
      ["80% to 90%", "50% + 5%"],
      ["70% to 80%", "25% + 5%"],
      ["60% to 70%", "20%"],
      ["Alumni reference", "5%"],
    ],
    notes: [],
  },
  special: {
    title: "Sports, culture and special categories",
    columns: ["Category", "Tuition fee waiver"],
    rows: [
      ["National-level achievement in sport, music, dance, theatre or fine arts", "50%, at admission"],
      ["State-level achievement", "25%, at admission"],
      ["Siblings (one of two can avail)", "35%, at admission"],
      ["Wards of serving or retired defence and paramilitary personnel", "5%, at admission"],
      ["Girl child", "5%, at admission"],
    ],
    notes: ["Achievement certificates must be issued by the Ministry of Culture or a recognised body, verified, and not older than two years."],
  },
  continuing: {
    title: "Meritorious students (second year onwards)",
    text: "A 25% tuition fee concession each following year for students with at least 75% aggregate, all subjects cleared at the first attempt, 80% attendance, no pending dues, good conduct, no other scholarship and an approved Scholar Project. Apply to your Dean within one month of results.",
  },
  rules: [
    "Scholarships apply to tuition fee only. Hostel, transport, examination and registration charges are paid in full.",
    "You can hold one scholarship or concession per academic year. If you qualify for more than one, you receive the one with the highest benefit.",
    "Scholarships are reviewed each semester or year and can be withdrawn for disciplinary misconduct or unfair means.",
  ],
};

/** Haryana Private Universities Act, 2006, sections 35 and 36. */
export const haryana = {
  reservation:
    "25% of seats are reserved for students of Haryana, of which 10% are for students belonging to the Scheduled Castes of Haryana (section 35).",
  concession: [
    ["One-fifth of the reserved seats", "Full fee concession"],
    ["Two-fifths of the reserved seats", "50% fee concession"],
    ["Remaining two-fifths", "25% fee concession"],
  ],
  basis: "Fee concession for Haryana-domicile students is on a merit-cum-means basis (section 36).",
};

export const hostelFees = [
  ["Twin sharing", "₹2,00,000"],
  ["Three sharing", "₹1,80,000"],
  ["Four sharing", "₹1,40,000"],
];
export const hostelNote = "Paid yearly; mess charges are included. Separate hostels for men and women on campus.";

export const feePayment =
  "Pay through the student ERP portal (net banking, debit or credit card, UPI or wallet) or by demand draft in favour of Shree Guru Gobind Singh Tricentenary University, payable at Gurugram. Cheques and direct NEFT or RTGS transfers are not accepted.";

export const research = {
  phd: "PhD admission is by the University's entrance examination and interview, held in two cycles a year and notified on the website. The test has 70 multiple-choice questions: half on the subject, half on research methodology.",
  medicalPg: "MD, MS and MDS seats are filled through NEET-PG and NEET-MDS counselling. Counselling schedules and notices are published on the medical PG admissions page.",
};

export const admissionFaq = [
  { q: "Can I apply before my results are declared?", a: provisionalNote },
  { q: "Can I take direct, walk-in admission?", a: "Yes. Walk-in and on-the-spot admissions are accepted, especially near the end of the admission season. Apply on the website first; a counsellor will contact you and arrange a campus visit." },
  { q: "What is the registration fee?", a: `${registrationFee}, paid with the online or offline application.` },
  { q: "Is staying in the hostel compulsory?", a: "No. Hostels are optional, with separate, secure hostels for men and women on campus." },
  { q: "Can I pay the fee in instalments?", a: "No. Fees cannot be paid in instalments, and hostel fees are paid yearly." },
  { q: "What if I withdraw after taking admission?", a: "Refunds follow the University's Admission Withdrawal, Cancellation and Fee Refund Policy. Refunds are processed within six months of submitting the prescribed form, No Dues and your ID card." },
];

/** 2026 faculty brochures published on sgtuniversity.ac.in/assets/brochures-2026/. */
const B = "https://sgtuniversity.ac.in/assets/brochures-2026/";
export const brochures: Record<string, string> = {
  medical: `${B}fmhs.pdf`,
  dental: `${B}Dental_Brochure-2026.pdf`,
  ahs: `${B}ahs.pdf`,
  nursing: `${B}nur.pdf`,
  pharmacy: `${B}pharmacy.pdf`,
  physiotherapy: `${B}physio.pdf`,
  ims: `${B}ims.pdf`,
  fnys: `${B}fnys.pdf`,
  science: `${B}science.pdf`,
  agri: `${B}agri-I.pdf`,
  engineering: `${B}eng-brochure-i.pdf`,
  cm: `${B}cm-ii.pdf`,
  masscomm: `${B}fmmt.pdf`,
  fashion: `${B}design.pdf`,
  hsla: `${B}hsla.pdf`,
  bhs: `${B}bhs-I.pdf`,
};

/** Admission office (University FAQ). */
export const office = {
  hours: "Monday to Saturday, 8:30 am to 4:30 pm",
  email: "admissions@sgtuniversity.org",
  loans: "The admissions team helps you apply for an education loan and connects you with the bank.",
};

/** Built only from SGT's stated official channels: the admission portal, the ERP portal and demand drafts. */
export const fraudNotice =
  "Apply only through the official admission portal, admission.sgtuniversity.ac.in, and pay fees only through the student ERP portal or by demand draft in favour of the University. If anyone asks you to pay elsewhere, contact the admissions office before paying.";

export const moreFaq = [
  { q: "When is the admission office open?", a: "Monday to Saturday, 8:30 am to 4:30 pm. Email admissions@sgtuniversity.org or call 1800 102 5661 (toll free)." },
  { q: "Does SGT University help with education loans?", a: office.loans },
  { q: "What happens if I miss the fee deadline?", a: "The procedure follows the fee notice issued from time to time, shown on the ERP portal and on the notice boards of each faculty." },
  { q: "What facilities do hostel residents get?", a: "Air-conditioned rooms, common areas for study and recreation, library, computer labs and internet, and access to the 24-hour SGT Hospital, counselling and mental-health support." },
  { q: "Is there transport for day scholars?", a: "Yes. University buses run for day scholars; routes, schedules and charges are published on the transportation page." },
  { q: "How does PhD admission work?", a: "Through the University's entrance examination and interview, held in two cycles each year and notified on the website. The test has 70 multiple-choice questions, half on the subject and half on research methodology." },
];

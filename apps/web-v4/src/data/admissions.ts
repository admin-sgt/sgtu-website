/**
 * Admissions page content (2026-27). Taken from sgtuniversity.ac.in, read
 * 6 Dec 2026: /admissions/admission-procedure, /admissions/admit-for-mbbs-bams-bds,
 * /admissions/admit-for-md-ms-mds, /admissions/cuet-counseling-guidelines,
 * /list-of-programmes and /faq. Nothing here is invented.
 *
 * TO CONFIRM WITH ADMISSIONS before launch (marked INTERIM below):
 *  - Scholarship tiers: the 2026-27 scholarship policy PDF could not be read
 *    (over 10 MB), so only "up to 100%" and the scholarship types are given.
 *  - Hostel fees: the FAQ gives no academic year for them.
 *  - Dates: no 2026-27 application deadlines are published yet.
 *  - Several live pages still say 2023 or 2024; facts were taken only where
 *    they are not tied to an old year.
 */
import { live, site } from "./site";

export const feeStructuresUrl = live("/list-of-programmes");
export const scholarshipPolicyUrl = live("/about/docs/scholarship-policy-2026-27-I.pdf");
export const applicationFee = "₹1,500";

export const quickFacts = [
  { value: "200+", label: "Programmes, diploma to doctoral" },
  { value: "Up to 100%", label: "Merit scholarships" },
  { value: applicationFee, label: "Application fee" },
  { value: "25%", label: "Seats reserved for Haryana students" },
];

/* ── Routes in, by level ──────────────────────────────────────────── */
export type Route = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: string[];
  links: { label: string; href: string }[];
};

export const routes: Route[] = [
  {
    id: "ug",
    label: "Undergraduate",
    title: "Bachelor's degrees",
    text: "Admission is on the merit of your Class 12 (10+2) results from a recognised board, or the eligibility set by the regulator for your course.",
    points: [
      "Technical courses give preference to JEE Main 2026 candidates.",
      "CUET scores can earn a scholarship.",
      "Waiting for your Class 12 results? You can still apply and get a provisional offer.",
    ],
    links: [
      { label: "All undergraduate programmes", href: "/study?level=ug#programmes" },
      { label: "CUET counselling", href: live("/admissions/cuet-counseling-guidelines") },
    ],
  },
  {
    id: "pg",
    label: "Postgraduate",
    title: "Master's degrees",
    text: "Admission is on the merit of a relevant bachelor's degree from a recognised university, or the eligibility set by the regulator for your course.",
    points: [
      "Final-year students can apply before their results and get a provisional offer.",
      "Bring your degree and mark sheets to counselling to confirm your seat.",
    ],
    links: [{ label: "All postgraduate programmes", href: "/study?level=pg#programmes" }],
  },
  {
    id: "medical",
    label: "Medical & dental",
    title: "MBBS, BDS, BAMS and MD / MS / MDS",
    text: "Seats are filled through NEET (UG) and NEET PG counselling. Candidates are called in order of merit, and must bring original documents and the prescribed fee to counselling.",
    points: [
      "Without original documents and the fee at counselling, the seat goes to the next candidate on the waiting list.",
      "Counselling schedules and round notices are published on the pages below.",
    ],
    links: [
      { label: "MBBS, BDS and BAMS counselling", href: live("/admissions/admit-for-mbbs-bams-bds") },
      { label: "MD, MS and MDS counselling", href: live("/admissions/admit-for-md-ms-mds") },
    ],
  },
  {
    id: "phd",
    label: "PhD & diplomas",
    title: "Doctoral and clinical psychology programmes",
    text: "PhD, M.Phil (Clinical Psychology) and the Professional Diploma in Clinical Psychology admit through the university's own entrance test and an interview. PhD entrance runs in two cycles each session.",
    points: [
      "PhD and M.Phil: 70 multiple-choice questions, half on your subject and half on research methodology (UGC syllabus).",
      "Professional Diploma in Clinical Psychology: written, practical, group discussion and interview rounds (RCI syllabus).",
      "Admission is on the merit of the entrance test and interview.",
    ],
    links: [{ label: "PhD programmes", href: "/study?level=phd#programmes" }],
  },
];

/* ── How to apply ──────────────────────────────────────────────────── */
export const onlineSteps = [
  { title: "Register", text: "Choose your programme on the admissions portal. You get a brochure number." },
  { title: "Apply", text: `Fill in the application form and pay the ${applicationFee} application fee. A confirmation comes by SMS and email.` },
  { title: "Interview", text: "Meet the faculty in a short personal interview, online over Zoom." },
  { title: "Get your offer", text: "If you are eligible, you receive a provisional admission offer." },
  { title: "Confirm your seat", text: "Submit your original documents and pay the fee through the ERP portal." },
];

export const walkInSteps = [
  { title: "Visit the Admission Cell", text: "Come to campus and a counsellor is assigned to you." },
  { title: "Talk it through", text: "Your counsellor explains courses, eligibility and fees, and checks your documents." },
  { title: "Apply", text: `Pay the ${applicationFee} application fee.` },
  { title: "Interview", text: "Your personal interview is held on campus." },
  { title: "Get your offer", text: "If you are selected, you receive a provisional admission offer." },
];

/* ── Scholarships and fees ─────────────────────────────────────────── */
// INTERIM: tiers and cut-offs are in the 2026-27 policy, which could not be read.
export const scholarships = [
  { title: "Merit scholarships", text: "Up to 100% for high-achieving students.", tone: "cyan" },
  { title: "CUET scholarships", text: "Based on your CUET score.", tone: "sky" },
  { title: "Sports scholarships", text: "For students who compete at a high level.", tone: "mint" },
  { title: "Merit-cum-means", text: "Applies to first-year tuition. Applications open in July.", tone: "gold" },
];

// Haryana Private Universities Act, 2006, sections 35 and 36.
export const haryana = {
  reserved: "25% of seats are reserved for students domiciled in Haryana, with 10% of that quota for Haryana SC students.",
  concessions: [
    { share: "1 in 5", value: "100%", label: "full fee concession" },
    { share: "2 in 5", value: "50%", label: "fee concession" },
    { share: "2 in 5", value: "25%", label: "fee concession" },
  ],
  note: "Concessions go to Haryana-domiciled students on a merit-cum-means basis.",
};

const fee = (file: string) => live(`/assets/docs/fees/${file}.pdf`);
export const feeStructures = [
  { label: "Agricultural Sciences", href: fee("agricultural-science") },
  { label: "Allied Health Sciences", href: fee("allied-health-science") },
  { label: "Behavioural Sciences", href: fee("behavioural-science") },
  { label: "Commerce & Management", href: fee("commerce-and-management-2025") },
  { label: "Dental Sciences", href: fee("dental-science") },
  { label: "Education", href: fee("faculty-of-education") },
  { label: "Engineering & Technology", href: fee("engineering") },
  { label: "Fashion & Design", href: fee("fashion-design") },
  { label: "Hotel & Tourism Management", href: fee("hotel-and-tourism-management") },
  { label: "Indian Medicine System", href: fee("indian-medical-system") },
  { label: "Law", href: fee("law") },
  { label: "Mass Communication", href: fee("mass-communication") },
  { label: "Medicine & Health Sciences", href: fee("medicine-and-health-sciences") },
  { label: "Naturopathy", href: fee("naturopathy") },
  { label: "Nursing", href: fee("nursing") },
  { label: "Pharmacy", href: fee("pharmacy") },
  { label: "Physiotherapy", href: fee("physiotherapy") },
  { label: "Sciences", href: fee("faculty-of-science") },
];

export const payment = {
  yes: ["Online through the ERP portal: net banking, cards, UPI or wallets", "Demand draft to “Shree Guru Gobind Singh Tricentenary University”, payable at Gurugram"],
  no: ["Cheque, NEFT or RTGS", "Instalments"],
};

/* ── Documents ─────────────────────────────────────────────────────── */
export const documents = [
  "Class 10 mark sheet and pass certificate (original)",
  "Class 12 mark sheet and pass certificate (original)",
  "Graduation mark sheets and degree (original), for postgraduate courses",
  "Passport-size photographs of yourself, your mother and your father",
  "A copy of your Aadhaar card",
  "Character certificate and migration certificate (original)",
  "Haryana domicile certificate (copy), if you are applying under the Haryana quota",
  "Caste certificate or gap certificate, if it applies to you",
];

/* ── Hostels and transport ─────────────────────────────────────────── */
// From the live site's accommodation page and its bus routes table (Dec 2026:
// 56 routes, 48 of them air-conditioned).
export type StayHighlight = { icon: string; title: string; text: string; hue: string };
export const hostelHighlights: StayHighlight[] = [
  { icon: "clock", title: "Guarded 24/7", text: "Security round the clock", hue: "cyan" },
  { icon: "users", title: "Men's and women's", text: "Separate hostels, on campus", hue: "magenta" },
  { icon: "sparkles", title: "Furnished rooms", text: "Air-conditioning if you want it", hue: "gold" },
  { icon: "heart", title: "Meals in the mess", text: "Hygienic and balanced, for every diet", hue: "mint" },
];
export const transportHighlights: StayHighlight[] = [
  { icon: "bus", title: "56 routes", text: "Across Delhi, Gurugram and Haryana", hue: "cyan" },
  { icon: "check-circle", title: "Mostly AC", text: "48 of the 56 routes", hue: "mint" },
  { icon: "map-pin", title: "18 km", text: "From IGI Airport", hue: "magenta" },
  { icon: "calendar", title: "Pass online", text: "For six months or a year", hue: "gold" },
];
export const accommodationUrl = live("/life-at-sgt/accommodation");
export const transportUrl = live("/life-at-sgt/transportation");

/* ── FAQs ──────────────────────────────────────────────────────────── */
export const faqs = [
  { q: "Can I apply before my final results are out?", a: "Yes. You get a provisional offer, and you submit your mark sheets before the session starts." },
  { q: "Do you take walk-in admissions?", a: "Yes, especially near the end of enrolment. Apply on the portal first and a counsellor will contact you, or visit the Admission Cell." },
  { q: "How much is the application fee?", a: `${applicationFee}, paid when you submit the application form.` },
  { q: "How do I pay my fees?", a: "Online through the ERP portal (net banking, cards, UPI or wallets), or by demand draft payable at Gurugram. Cheques, NEFT and RTGS are not accepted." },
  { q: "Can I pay in instalments?", a: "No. Tuition and hostel fees are paid in full." },
  { q: "Does SGT University offer scholarships?", a: "Yes: merit scholarships of up to 100%, CUET-based and sports scholarships, and merit-cum-means scholarships on first-year tuition." },
  { q: "Is staying in the hostel compulsory?", a: "No. Separate hostels for men and women are available on campus, with air-conditioned rooms, and mess charges included in the fee." },
  { q: "Is there transport for day scholars?", a: "Yes. After admission, choose your pickup point and route in the ERP portal, and the transport office issues a bus pass for six months or a year." },
  { q: "When is the admission office open?", a: "Monday to Saturday, 8:30 am to 4:30 pm." },
  { q: "How is the security deposit refunded?", a: "Submit the No Dues form when you leave, and the deposit is refunded within six months." },
];

/* ── Contact ───────────────────────────────────────────────────────── */
export const contact = {
  phone: site.tollFree,
  phoneHref: site.tollFreeHref,
  whatsapp: site.whatsapp,
  hours: "Monday to Saturday, 8:30 am to 4:30 pm",
  address: site.address,
  mapUrl: live("/assets/docs/SGT-University-Map.pdf"),
};

/* ── Where graduates go ────────────────────────────────────────────── */
// From "Proud alumni" on the live alumni page (Dec 2026), one per area. Photos
// are linked from the live site.
export const alumni = [
  { name: "Harsh Kumar Singh", photo: live("/assets/images/alumni/placed/harsh-kumar-singh.png"), role: "Advocate", org: "Supreme Court of India", school: "Faculty of Law", batch: "2017-22", hue: "gold" },
  { name: "Aditya Verma", photo: live("/assets/images/alumni/placed/aditya-verma.png"), role: "Product Manager", org: "ICICI Bank", school: "School of Engineering and Technology", batch: "2017-21", hue: "cyan" },
  { name: "Ajay", photo: live("/assets/images/alumni/placed/ajay.png"), role: "Research Assistant", org: "AIIMS, New Delhi", school: "School of Allied Health Sciences", batch: "2016-19", hue: "mint" },
  { name: "Sparsh Bhatti", photo: live("/assets/images/alumni/placed/sparsh-bhatti.png"), role: "Chef de partie", org: "Auberge du Bon Laboureur, France", school: "School of Hotel and Tourism Management", batch: "2018-21", hue: "sweet" },
  { name: "Shivani Garg", photo: live("/assets/images/alumni/placed/shivani-garg.png"), role: "Medical Research Associate", org: "Mankind Pharma", school: "SGT College of Pharmacy", batch: "2021-23", hue: "purple" },
  { name: "Akshay Mattas", photo: live("/assets/images/alumni/placed/akshay-mattas.png"), role: "Assistant Manager", org: "Genpact", school: "School of Commerce and Management", batch: "2015-17", hue: "sky" },
  { name: "Abhishek Kumar", photo: live("/assets/images/alumni/placed/abhishek-kumar.png"), role: "Senior Sports Physiotherapist", org: "Boxing Federation of India", school: "School of Physiotherapy", batch: "2014-18", hue: "magenta" },
  { name: "Sarfaroshi Momin", photo: live("/assets/images/alumni/placed/sarfaroshi-momin.png"), role: "News reader", org: "All India Radio", school: "School of Emerging Media, Communication and Film Studies", batch: "2017-20", hue: "blue" },
];
export const alumniCount = "15,000+";
export const placementsUrl = live("/corporate-resource-center.html");
export const trainingCentreUrl = live("/stdc/index.html");
export const alumniUrl = live("/alumni.html");

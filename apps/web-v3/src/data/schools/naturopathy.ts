/**
 * School of Naturopathy & Yogic Sciences, /fnys. Everything here is taken from the School's own pages on sgtuniversity.ac.in/fnys
 * (home, about, programme, hospital, yoga centre, news, dean) and its PDFs, read on 29 December 2026. Nothing is added. The news stories
 * are in naturopathy-stories.json, word for word.
 *
 * What the official pages leave open, for the School to settle:
 * - Fees and marks. The programme page says ₹1,75,000 a year and 50%; the fee sheet for 2024-25 says ₹1 lakh and 60%. The page uses the programme page.
 * - The brochure's official address (brochures-2026/fnys.pdf) gives a 404. The hero links to the syllabus until there is one.
 * - The about page counts "1234 students, 26 programmes, 54 lab equipments". The School has one programme, so these look like filler and are not shown.
 * - The hospital is open "on weekdays" on its page and "Monday to Saturday" in its brochure. The page uses the web page.
 * - The Dean has "over 27 years of experience" on one page and "25 Years" on another. The page keeps the biography as it is written.
 * - Fresher Party 2024 is dated 5 September in the list and 4 December in the story; the party was on 3 December. The page uses the story.
 * - Recruiters' logos, and lines that call the four alumni "campus recruiters" of Google, Myntra, Apple and Jio, are switched off in the
 *   official page's code. Neither is shown.
 */
import { cmsSchools, directory, keptName, portraits, stories as cmsStories, words } from "@/lib/cms";
import { live, site } from "@/data/site";
import type { Block, Logo, Photo } from "./types";
import saved from "./naturopathy-stories.json";

/** The School's own pages (pages/fnys/…). */
const page = (p: string) => `/fnys/${p}`;
export const pages = {
  home: "/fnys", programmes: page("programmes"), bnys: page("programmes/bnys-bachelor-in-naturopathy-and-yogic-Sciences"), team: page("about"), dean: page("meet-the-dean"), hospital: page("naturopathy-yogic-science-hospital"),
  yoga: page("yoga-center"), research: page("research"), news: page("news-and-events"),
};
/** Copies of the School's PDFs, kept with the site. */
const pdf = (name: string) => `/media/naturopathy/${name}.pdf`;

const ownSeo = {
  title: "School of Naturopathy & Yogic Sciences, BNYS College in Gurugram",
  description: "Study BNYS at SGT University, Gurugram: 4.5 years and a one-year internship, clinical training at the SGT Naturopathy and Yoga Hospital, and Asia's first college to be an educational member of the World Naturopathic Federation.",
};

const ownHero = {
  title: "School of Naturopathy & Yogic Sciences",
  text: "Naturopathy and yoga, studied together with the medical sciences and practised with patients at the SGT Naturopathy & Yoga Hospital.",
  recognised: [
    { name: ["World Naturopathic", "Federation"], file: "partners/world-naturopathic-federation.png", area: 3600, tallest: 60 },
    { name: ["University Grants", "Commission"], file: "accreditations/gyan-vigyan-vimuktey.webp", area: 1900, tallest: 50 },
  ],
};

/** The university's healthcare recruiters, as on /medical, largest company first. When the School has a list of its own, it takes this one's place. */
const ownEmployers = {
  title: "Healthcare employers who recruit at SGT University",
  list: [
    { name: "Cipla", file: "cipla.webp" },
    { name: "Glenmark", file: "glenmark.webp" },
    { name: "Max Healthcare", file: "max-healthcare.svg" },
    { name: "Medanta The Medicity", file: "medanta-the-medicity.svg" },
    { name: "CK Birla Hospital", file: "ck-birla-hospital.webp" },
    { name: "Aakash Healthcare", file: "aakash-healthcare.webp" },
    { name: "Ozone Pharmaceuticals", file: "ozone-pharmaceuticals.webp" },
  ],
};

const ownAbout = {
  title: "About the School",
  lead: "Naturopathy & Yoga is a medical system that nurtures the body to prevent and cure diseases by taking the body, mind & soul as a whole.",
  more: [
    "The system of medicine describes an individual’s well-being at physical, mental, social, and spiritual levels.",
    "Naturopathic Medicine and Yogic Science is a unique healthcare profession that emphasizes prevention, treatment, and optimal health through the use of therapeutic methods and substances that encourage individuals’ inherent self-healing process. Naturopathic medicine includes traditional, scientific, and empirical methods.",
    "The School is a constituent of Shree Guru Gobind Singh Tricentenary University. It offers an undergraduate programme in Naturopathy & Yogic Sciences and provides clinical training to the students at the established SGT Naturopathy & Yoga Hospital.",
  ],
  photo: { file: "photos/hospital-5.webp", alt: "Students in white coats on the steps of the SGT Naturopathy and Yoga Hospital", at: "56% 50%" },
  firsts: [
    { claim: "Asia’s first", text: "college to be an educational member of the World Naturopathic Federation" },
    { claim: "First in India", text: "tie-up with the Central Council for Research in Yoga & Naturopathy (CCRYN)" },
  ],
  facts: [
    { value: "2019", label: "School established" },
    { value: "4.5 + 1", label: "years: academic study, then a compulsory internship" },
  ],
  factsPhoto: { file: "photos/hospital-3.webp", alt: "Acupuncture needles are placed along a patient’s back", at: "76% 50%" },
  /** `x`: which part of the photograph is in view while its panel is narrow, from 0 (left) to 1 (right). */
  highlights: [
    { title: "Practical Education", text: "Hands-on learning using well-equipped laboratories", photo: { file: "photos/nyc-landing.webp", alt: "An acupuncture needle is placed at a patient’s shoulder", at: "40% 40%", x: 0.27 } },
    { title: "Expert Connect", text: "Special lectures by industry leads and academicians", photo: { file: "stories/event-2808.jpg", alt: "Students of the School listen to an expert talk in the lecture theatre", at: "40% 50%", x: 0.4 } },
    { title: "Holistic Learning", text: "Exposure to industries, conferences, and workshops", photo: { file: "photos/nys7.webp", alt: "Students and teachers at the conference Advances in Integrative Medicine in New Delhi", at: "50% 84%", x: 0.47 } },
    { title: "AYUSH Approved", text: "Unique curriculum combining modern basic medical subjects & drugless therapies", photo: { file: "photos/img-01.jpg", alt: "A student in a white coat talks with a visiting student at a classroom table", at: "40% 60%", x: 0.24 } },
  ],
};

export type Story = { id: string; short: string; title: string; date?: string; when?: string; href: string; photos: string[]; text: string[]; note?: string };
/** A story's address is that of its official page, letter for letter. */
const slug = (href: string) => href.split("/").pop()!.replace(/\.html$/, "");
/** A line of a list starts with "• ". */
const stories: Story[] = cmsStories("naturopathy", saved as (Story & { date: string })[], (s) => s.href, (s, own) => ({
  ...own, id: own?.id ?? s.slug, short: s.short ?? s.title, title: s.title, date: s.date, href: s.href, photos: s.files(own?.photos ?? []), text: s.parts.flatMap((p) => p.li?.map((l) => `• ${l}`) ?? [p.h ?? p.p!]),
}));
export const news = stories.map((s) => ({ ...s, href: `${pages.news}/${slug(s.href)}` }));

const yoga = (...n: number[]) => n.map((i) => `yoga/${i}.webp`);
/** The Yoga Center's photographs, under the headings they have there. */
export const albums: Story[] = words("naturopathy/albums", "Albums", [
  { id: "yoga-2022-23", short: "International Day of Yoga", title: "International Day of Yoga 2022-23 at Cultural Ground, C-Block, SGTU", when: "2022-23", href: `${pages.yoga}#yoga-2022-23`, photos: yoga(18, 19, 20), text: [] },
  { id: "yoga-2021-22", short: "International Day of Yoga", title: "International Day of Yoga 2021-22 at Cultural ground, C-Block, SGT university", when: "2021-22", href: `${pages.yoga}#yoga-2021-22`, photos: [...yoga(4, 5, 6), "photos/yogacenter.webp"], text: [] },
  { id: "suryanamaskara", short: "75 Lakhs Suryanamaskara", title: "75 Lakhs Suryanamaskara under the aegis of Haryana Yog Ayog", href: `${pages.yoga}#suryanamaskara`, photos: yoga(17), text: [] },
  { id: "kho-kho", short: "Yoga for Kho-Kho players", title: "Yoga training session for National level Kho-Kho players by FNYS", href: `${pages.yoga}#kho-kho`, photos: yoga(1, 2, 3), text: [] },
  { id: "community-ground", short: "Community yoga classes", title: "Community yoga classes: 06:30 am- 07:15 am, Cultural ground, C-Block, SGTU", href: `${pages.yoga}#community-ground`, photos: yoga(7, 8, 9, 10, 11, 12), text: [] },
  { id: "community-hospital", short: "Community yoga classes", title: "Community yoga classes: 06:30 am- 07:15 am, SGT Naturopathy & Yoga Hospital", href: `${pages.yoga}#community-hospital`, photos: yoga(13, 14, 15, 16), text: [] },
  { id: "at-the-school", short: "Events at the School", title: "Events", href: `${pages.news}#at-the-school`, photos: ["photos/nys1.webp", "photos/nys2.webp", "photos/nys3.webp", "photos/nys8.webp"], text: ["The Faculty offers holistic workshops and immersive training in traditional healing practices—empowering students with skills rooted in naturopathy and yogic science."] },
]);

/** The two places the School teaches in. Each has a page of its own. */
export const places: (Story & { services?: string[]; pdf?: { label: string; href: string } })[] = words("naturopathy/places", "Hospital and Yoga Center", [
  {
    id: "yoga-center", short: "Yoga Center", title: "Yoga Center", href: pages.yoga,
    photos: ["yoga/yogacenterbanner.webp", ...yoga(5, 20, 4, 18, 19, 17, 16, 15, 13, 14, 12, 8, 7, 9, 10, 11, 2, 3)],
    text: [
      "Yoga is an ancient culture and Indian heritage when adopted as a way of life is claimed to bestow the practitioner with ideal physical, mental, intellectual, and spiritual health. It has potential for both preventions of diseases and promotion of health.",
      "The holistic approach of yoga brings harmony in all walks of life and also influences our day-to-day living.",
      "It brings suitable changes in the behavioural pattern and attitude thereby helps to improve the inter-personal relationship at home and also in the society. Therapeutic benefits of yoga have also been revealed by many scientific researches carried out across the globe. Today, Yoga has become popular because of its strengths in prevention and management of many lifestyles related disorders including physiological and psychosomatic disorders.",
    ],
  },
  {
    id: "wellness-center", short: "Wellness Center", title: "Naturopathy and Yoga Wellness Center", href: pages.hospital,
    photos: ["photos/hospital-5.webp", "photos/hospital-home.webp", "photos/hospital-1.webp", "photos/065a2731.jpg", "photos/065a2724.jpg", "photos/065a2720.jpg", "photos/hospital-4.webp", "photos/hospital-3.webp", "photos/yogic-science-about.webp", "photos/about-faculty.webp", "photos/nyc-landing.webp"],
    text: [
      "Welcome to the SGT Naturopathy and Yoga Wellness Center, a haven of holistic healing and well-being nestled in the heart of tranquillity. Here, we embark on a journey to rediscover the innate harmony between mind, body, and spirit, drawing inspiration from the ancient wisdom of Naturopathy and Yoga.",
      "We recognize the importance of embracing complementary approaches that address the root causes of ailments rather than merely treating the symptoms. At SGT Naturopathy and Yoga Hospital, we believe in fostering a sense of unity with nature and nurturing the body’s ability to heal itself. Our team of dedicated practitioners, including naturopathic and yoga physician, and therapists, provide with personalized treatment plans tailored to each individual’s unique needs.",
      "Through the art of Naturopathy, we harness the therapeutic potential of natural remedies, to restore harmony within the body and promote its innate healing abilities. Our aim is to encourage patients to take an active role in their well-being, empowering them with knowledge and skills to lead a life of vitality and longevity.",
      "Surrounded by lush greenery and a serene ambiance, our hospital serves as a sanctuary of rejuvenation, where healing begins the moment, you step through our doors. We embrace a patient-centric approach, nurturing a warm and compassionate environment where you feel supported and cared for every step of the way.",
    ],
    note: "Consultation on weekdays between 9:00 AM to 4:00 PM",
    services: ["Hydrotherapy (Jala Chikitsa)", "Massage Therapy", "Packs and Fomentation", "Chromotherapy", "Magnetotherapy", "Naturopathic Diet Treatments", "Acupuncture and Acupressure", "Yoga Therapy"],
    pdf: { label: "Wellness Center brochure", href: pdf("wellness-center-brochure") },
  },
]);

/** The row of photographs: which picture of which story, what is to be seen, and where to look. Posters, stamped pictures and further yoga classes are under “All news and events”. */
const ownRow: { story: string; file: string; alt: string; at?: string }[] = [
  { story: "camp-heartsong", file: "stories/heartsong.webp", alt: "Students in white coats with doctors and residents at a health camp", at: "50% 45%" },
  { story: "nutrition-week-2025", file: "stories/event-0109.jpg", alt: "Speakers and teachers with a plant at the opening of Nutrition Week", at: "50% 40%" },
  { story: "day-of-yoga-2025", file: "stories/event-yoga.jpg", alt: "Students and a teacher on stage with their arms raised overhead, on the International Day of Yoga", at: "50% 60%" },
  { story: "field-visit-2025", file: "stories/field-visit.webp", alt: "BNYS students with a banner in front of the naturopathy hospital in Jhajjar" },
  { story: "utah-tech-exchange", file: "stories/utah-img-1.jpg", alt: "Students from Utah Tech University on stage with students and teachers of the School" },
  { story: "aim-2025", file: "stories/aim.webp", alt: "Students and teachers in front of AIIMS, New Delhi", at: "50% 80%" },
  { story: "yoga-2021-22", file: "yoga/4.webp", alt: "Rows of participants in triangle pose on mats on the university lawn" },
  { story: "vital-body-medicine", file: "stories/vital-body1.webp", alt: "A speaker with a microphone during the workshop on vital body medicine" },
  { story: "biostatistics-workshop", file: "stories/ayush1.webp", alt: "The speaker of the biostatistics workshop is given a plant" },
  { story: "suryanamaskara", file: "yoga/17.webp", alt: "Hundreds of students on green mats in front of the university buildings" },
  { story: "yoga-connect-2025", file: "stories/events-1806.jpg", alt: "Students and teachers of the School at the Yoga Connect conference in New Delhi" },
  { story: "workshop-science-of-yoga", file: "stories/picture6.jpg", alt: "Students with certificates and their teachers after the workshop" },
];

export const programme = words("naturopathy/programmes/fnys-bnys-bachelor-in-naturopathy-and-yogic-sciences", "BNYS", {
  title: "Bachelor of Naturopathy & Yogic Sciences",
  short: "BNYS",
  lead: "Naturopathy and the yogic sciences, studied together with biomedical subjects, for those who want to treat health disorders naturally and without surgery.",
  overview:
    "The BNYS or Bachelor of Naturopathy and Yogic Science (BNYS Course) being offered at SGT University is quite an elaborate course that draws on a 5.5-year undergraduate program (which includes a one-year internship) that integrates cultural ethnomedicine techniques with biomedical ones. This comprehensive course is aimed at providing employment-focused naturopathy and yoga training in order to build effective naturopaths and yoga professionals who can handle health disorders naturally without any surgery. It is worth highlighting that the BNYS program offered at SGT University incorporates principles of naturopathy, which entails the process of setting up stimuli that will enable the body to heal itself, and Yogic Sciences, which prepare the body, mind, and spirit for physical, mental, and spiritual balance.",
  /** What one needs to know first, as short as it can be said. */
  facts: [
    { term: "Eligibility", value: "50% in 10+2", note: "Physics, Chemistry and Biology together, with English" },
    { term: "Fees", value: "₹1,75,000", note: "a year (₹87,500 a semester)" },
    { term: "Duration", value: "4.5 + 1 years", note: "Full-time study, then internship" },
  ],
  /** The syllabus of 2026, in full. `years` is how long each part is. The photograph stands on the internship’s pile. */
  course: [
    { name: "First year", length: "12 months", years: 1, list: ["Anatomy", "Physiology", "Biochemistry", "Philosophy of Naturopathy", "Principles of Yoga"] },
    { name: "Second year", length: "12 months", years: 1, list: ["Pathology", "Microbiology", "Community Medicine", "Yoga Philosophy", "Basic Pharmacology", "Forensic Medicine & Toxicology", "Color therapy and magneto biology"] },
    { name: "Third year", length: "12 months", years: 1, list: ["Manipulative Therapies", "Acupuncture & Acupressure", "Yoga and its applications", "Nutrition and Medicinal Herbs", "Diagnostic Methods-I (Naturopathy)", "Diagnostic Methods-II (conventional)", "Psychology & Basic Psychiatry"] },
    { name: "Final year", length: "18 months", years: 1.5, list: ["Obstetrics and Gynecology", "Yoga therapy", "Hydrotherapy and Mud therapy", "Fasting therapy & Dietetics", "Physical Medicine and Rehabilitation", "First Aid and Emergency Medicine", "Clinical Naturopathy", "Research Methodology and Recent Advances"] },
    { name: "Internship", length: "1 year", years: 1, list: ["Hospitals", "Wellness centres", "Naturopathy clinics"], photo: "stories/heartsong.webp", alt: "Students in white coats with doctors and residents at a health camp", at: "40% 50%" },
  ],
  outcomes: [
    "Apply naturopathic and yogic principles for prevention, treatment, and holistic patient care.",
    "Design and implement individualized, evidence-based treatment plans.",
    "Conduct and contribute to research in naturopathy, yoga, and integrative health.",
    "Promote community health through awareness, outreach, and lifestyle interventions.",
    "Uphold professional ethics and adapt to emerging trends in healthcare.",
  ],
  careers: [
    "Grade ‘A’ Physician", "Naturopathic Physicians / Consultants", "Medical Research/ Scientist", "Doctor in MEDI-SPAs", "Academician in Naturopathic Medical Institutions",
    "Yoga Consultant / Stress Management Consultant / Corporate / Wellness Consultant", "Acupuncture Physician", "Medical Officer / Yoga Physician", "Hospital Administrator / Entrepreneur", "Health Club Advisor / Life Coach", "Govt. jobs at PHC, District hospital, AIIMS",
  ],
  research: "Basic research and research methodology are taught in the first three years, on the second and fourth Saturday of each month. They carry no examination.",
  links: {
    syllabus: pdf("bnys-syllabus-2026"),
    scheme: pdf("bnys-exam-scheme"),
    page: pages.bnys,
    scholarships: live("/about/docs/scholarship-policy-2026-27-I.pdf"),
    procedure: live("/admissions/admission-procedure.html"),
  },
});

/** Everything the School's programmes page lists. Its Ph.D. tab is there but empty, so no doctoral programme is named here. */
export const courses = words("naturopathy/programmes/fnys-bnys-bachelor-in-naturopathy-and-yogic-sciences", "BNYS", [
  { short: programme.short, title: programme.title, level: "Bachelor’s degree", duration: "4.5 years", then: "and a one-year internship", mode: "Full time", where: "In person", href: pages.bnys },
]);

/**
 * What naturopathy works with. The subjects and their years are the syllabus's (`course` above), the baths and the "elements of nature" are the
 * Wellness Center brochure's. The home page shows them as things on a ledge (components/naturopathy/remedies.mjs). `file` is for the programme's own page: water, earth, light and leaf are made for it (nature.mjs), the last two are photographs.
 */
const ownNature = {
  title: "What naturopathy works with",
  lead: "Naturopathy treats through the elements of nature, without man-made drugs. BNYS students study them all.",
  items: [
    { name: "Water", treatment: "Hydrotherapy", text: "Steam, spinal, hip, hand and foot baths, the spinal spray and full immersion. A subject of the final year.", file: "nature/water.webp" },
    { name: "Earth", treatment: "Mud therapy", text: "Studied together with hydrotherapy in the final year.", file: "nature/earth.webp" },
    { name: "Light", treatment: "Colour therapy", text: "Chromotherapy, studied with magneto biology in the second year.", file: "nature/light.webp" },
    { name: "Food", treatment: "Diet and fasting", text: "Nutrition and medicinal herbs in the third year, fasting therapy and dietetics in the final year.", file: "nature/leaf.webp" },
    { name: "Touch", treatment: "Manipulative therapies", text: "With acupuncture and acupressure, subjects of the third year.", file: "photos/yogic-science-about.webp", alt: "A therapist supports a patient’s neck during manipulative therapy", at: "50% 40%" },
    { name: "Breath", treatment: "Yoga therapy", text: "Yoga used as treatment, a subject of the final year.", file: "yoga/yogacenterbanner.webp", alt: "Students sit in meditation in rows on the university lawn", at: "60% 60%" },
  ] as { name: string; treatment: string; text: string; file: string; alt?: string; at?: string }[],
};

const ownLearning = {
  title: "From the classroom to the clinic",
  stages: [
    { title: "The classroom", text: "Medical subjects such as anatomy and physiology stand beside the philosophy of naturopathy and the principles of yoga from the first year. Experts from outside come in to lecture.", photo: "stories/event-2808.jpg", alt: "Students of the School listen to an expert talk in the lecture theatre", at: "40% 50%" },
    { title: "Practical training", text: "Hands-on learning in well-equipped laboratories. Acupuncture, manipulative therapies and diagnostic methods are subjects of the third year.", photo: "photos/yogic-science-about.webp", alt: "A therapist supports a patient’s neck during manipulative therapy", at: "42% 50%" },
    { title: "The Yoga Center", text: "Practice in the yoga hall and on the Cultural Ground, with community classes from 6:30 to 7:15 in the morning.", photo: "photos/nys4.webp", alt: "A class stretches on mats in the yoga hall", at: "50% 62%", href: pages.yoga, link: "Inside the Yoga Center" },
    { title: "The Wellness Center", text: "Clinical training takes place at the SGT Naturopathy and Yoga Wellness Center. Patients are seen on weekdays from 9 am to 4 pm.", photo: "photos/065a2724.jpg", alt: "Students in white coats and visitors in the garden of the Wellness Center", at: "50% 60%", href: pages.hospital, link: "Inside the Wellness Center" },
    { title: "Treatments", text: "Hydrotherapy, packs and fomentation, massage, chromotherapy, magnetotherapy, diet treatments, acupuncture and acupressure, and yoga therapy.", photo: "photos/065a2720.jpg", alt: "Visiting students in a bamboo treatment room of the Wellness Center", at: "50% 40%" },
    { title: "The internship", text: "A full year in hospitals, wellness centres and naturopathy clinics. Interns also go out to people: in March 2025 they ran a health camp at Navjyoti in Gurugram.", photo: "photos/nys6.webp", alt: "BNYS interns take a visitor’s history at a health camp in Gurugram", at: "50% 41%", href: news.find((s) => s.id === "health-camp-navjyoti")!.href, link: "About the health camp" },
  ] as { title: string; text: string; photo: string; alt: string; at: string; href?: string; link?: string }[],
};

const ownPartners = {
  title: "Partners and memberships",
  certificate: { label: "Certificate (PDF)", href: pdf("wnf-membership-certificate") },
  wnf: { name: "World Naturopathic Federation", text: "The School is an educational member in good standing since 2023, and Asia’s first college to become one." },
  ccryn: { name: "Central Council for Research in Yoga & Naturopathy", text: "CCRYN is a council of the Ministry of Ayush, Government of India. The School’s tie-up with it is the first in India." },
  utah: { name: "Utah Tech University, USA", text: "International exchange programme, opened on 5 May 2025. Students from Utah joined daily yoga sessions for 15 days and visited the hospital.", photo: { file: "photos/nys5.webp", alt: "Students from Utah Tech University, welcomed with garlands on the stage", at: "50% 55%" as string | undefined }, href: news.find((s) => s.id === "utah-tech-exchange")!.href },
};

const ownDean = {
  title: "The Dean",
  file: "photos/dean.webp",
  name: "Dr. Sangeeth Somanadhapai",
  role: "Dean, School of Naturopathy & Yogic Sciences",
  excerpt: "Yoga and Naturopathy educate the public about the benefits of yoga and natural remedies for various ailments, as well as the role that lifestyle changes can play in both prevention and treatment.",
  message: "The state of modern-day enormous ills’ resistance, fitness, and health is getting worse every day. Yoga and Naturopathy educate the public about the benefits of yoga and natural remedies for various ailments, as well as the role that lifestyle changes can play in both prevention and treatment. I’m hoping that the programs and courses provided by the School of naturopathy and yogic sciences at SGT University will be well received and prove to be more effective in getting the message out to the general public.",
  biography: [
    "Dr. Sangeeth Somanadhapai, Professor and Dean, School of Naturopathy and Yogic Sciences at SGT University, Gurugram, holds a Bachelor’s degree in Naturopathy and Yogic Sciences with two Gold Medals from Mangalore University, India. He further pursued post-graduate specializations in Applied Yoga, Acupuncture, and Clinical Research.",
    "As a clinical naturopath and yoga physician, Dr. Somanadhapai has specialized in Workplace Wellness Medicine, Stress Management, and Applied Yoga Therapy. He has distinguished himself in the fields of Naturopathy and Yoga as a clinician, academician, and corporate trainer, with over 27 years of experience across various roles. He has presented more than 15 papers at national conferences and 10 at international conferences. Some of his recent publications on COVID-19 have been featured in the Global Literature Resource of the WHO, Geneva.",
    "As an academician, he played a pivotal role in establishing Delhi NCR’s first Naturopathy college—Maharishi Aurobindo Subharti College of Naturopathy & Yogic Sciences (Meerut). He was also actively involved in the conceptualization of a uniform syllabus for the BNYS curriculum in collaboration with the Ministry of Health and Family Welfare and the Ministry of AYUSH, Government of India, from 2010 to 2019. He has represented the Ministry of AYUSH at various national seminars and workshops in states like Sikkim and Manipur.",
    "Dr. Somanadhapai is an active member of the Technical Advisory Panel and a resource person for both the National Institute of Naturopathy, Pune, and the Central Council for Research in Yoga and Naturopathy, under the Ministry of AYUSH, Government of India.",
    "Internationally, he has extensive experience as a Workplace Wellness Trainer, having conducted programs in countries such as Australia, Malaysia, New Zealand, Nigeria, Nepal, Seychelles, Sri Lanka, Singapore, Thailand, and the United Arab Emirates. As an industry expert, he has led numerous wellness projects including Cholayil Sanjeevanam (Chennai), Health Oasis Retreats (Koh Samui, Thailand), Baningnam Health Retreat (Bangkok, Thailand), B-Natural Spa (Lagos, Nigeria), and Ayurtherapy Wellness Center (Kuala Lumpur, Malaysia), among others.",
    "Dr. Somanadhapai holds memberships in several prestigious organizations including:",
    "• The British Council for Complementary Therapies (TBCCT)", "• The Association of Ayurvedic Professionals of North America (AAPNA)", "• Guardian Ecclesiastical Medical Association (GEMA)", "• Board of Indian Medicine, Tamil Nadu", "• KAUP Board, Karnataka", "• Central Registry, Central Council for Research in Yoga & Naturopathy, Ministry of AYUSH, Government of India",
    "In 2021, he was appointed Adjunct Professor at Dr. Nyarkotey University College of Holistic Medicine and Technology, Republic of Ghana—a naturopathic medical college affiliated with the Traditional Medicine Practice Council, Ministry of Health, Government of Ghana. He also serves on the board of the School of Holistic Medicine, Lincoln College University, Malaysia, and the Faculty of Holistic Medicine, Universidad Empresarial, Costa Rica. He represents both institutions as an Educational Member of the World Naturopathic Federation, with both universities being the first in their respective continents (Asia and Africa) to join the Federation.",
    "In recognition of his contributions, Dr. Somanadhapai received the National Award for Best Educationalist of the Year from the Koshambi Foundation, India, in 2022.",
  ],
  href: pages.dean,
};

/** The twelve people on the official About page, in its order. The slug is both the profile's address and the portrait's file. */
const teacher = (name: string, role: string, slug: string, ext = "jpg", at?: string) => ({ name, role, file: `faculty/${slug}.${ext}`, slug, href: page(`professors/${slug}`), at });
const listed = [
  teacher("Dr. Sangeeth Somanadhapai", "Professor & Dean", "dr-sangeeth-somanadhapai", "webp"),
  teacher("Dr. Alok", "Assistant Professor", "dr-alok"),
  teacher("Dr. Moirangthem Joychand Singh", "Assistant Professor", "dr-moirangthem-joychand-singh", "png"),
  teacher("Dr. Sachin Ahlawat", "Assistant Professor", "dr-sachin-ahlawat", "webp"),
  teacher("Dr. Ritesh C", "Assistant Professor", "dr-ritesh-c"),
  teacher("Dr. Yumnam Thajamanbi Chanu", "Assistant Professor", "dr-yumnam-thajamanbi-chanu"),
  teacher("Dr. Shweta Malik", "Assistant Professor", "dr-shweta-malik"),
  teacher("Dr. Rita Thapa", "Lecturer", "dr-rita-thapa"),
  teacher("Dr. Palak Khargonkar", "Lecturer", "dr-palak-khargonkar", "jpg", "50% 30%"),
  teacher("Dr. Himanshu Sahu", "Lecturer", "dr-himanshu-sahu", "webp"),
  teacher("Dr. Avnika Arren", "Lecturer", "dr-avnika-arren"),
  teacher("Miss Arti", "Yoga Therapist", "miss-arti", "webp"),
];
const faces = portraits("naturopathy", listed.map((p) => p.file)), edited = directory("naturopathy");
const ownFaculty = {
  title: "Faculty",
  /** With the teachers of the CMS, where it has them. */
  people: edited.length ? edited.map((p) => ({ name: p.name, role: p.role, file: faces.get(p.id)!, slug: p.id, href: page(`professors/${p.id}`), at: listed.find((l) => l.slug === p.id)?.at })) : listed,
  href: pages.team,
};

/**
 * The School's list of publications (research.pdf), with its links; plain typing errors are put right. The address it gives for the article on Jala
 * Neti is only the journal's, so that one has no link.
 */
export type Paper = { year: string; date: string; title: string; authors: string[]; journal: string; href?: string };
export const research: { href: string; page: string; papers: Paper[]; chapters: Paper[]; book: { title: string; author: string; year: string; publisher: string; isbn: string } } = words("naturopathy/research", "Research: publications", {
  href: pdf("research"),
  page: pages.research,
  papers: [
    { year: "2023", date: "31 March 2023", title: "Case Report: The Effect of IMBOOST Herbal Mixture on Diabetic Foot Ulcer", authors: ["Dr. Sangeeth Somanadhapai"], journal: "ADRRI Journal", href: "https://journals.adrri.org/index.php/adrrij/article/view/993" },
    { year: "2023", date: "28 February 2023", title: "Prevalence of Research Culture in BNYS Education in India", authors: ["Dr. Tokika Yepthomi", "Dr. Sangeeth Somanadhapai", "Dr. Alok"], journal: "Scholars Journal of Applied Medical Sciences", href: "https://www.saspublishers.com/article/13542/download/" },
    { year: "2023", date: "13 February 2023", title: "Can Acupuncture be an Adjunct Therapy for Bell’s palsy Post COVID-19? Acupuncture for Bell’s Palsy: A Review", authors: ["Dr. Tokika Yepthomi", "Dr. Sangeeth Somanadhapai"], journal: "Journal of Complementary and Alternative Medical Research", href: "https://www.researchgate.net/publication/362051301" },
    { year: "2022", date: "9 December 2022", title: "A Commentary on Consumers’ Perspectives on IMBOOST Herbal Mixture in the Ghanaian Market", authors: ["Dr. Sangeeth Somanadhapai"], journal: "Journal of Complementary and Alternative Medical Research", href: "http://openeprints.uk/id/eprint/720/1/405-Article%20Text-687-1-10-20221209.pdf" },
    { year: "2022", date: "21 November 2022", title: "Efficacy of Environics Color Slides in Detecting the Color Deficiency and Healing", authors: ["Dr. Sangeeth Somanadhapai"], journal: "Journal of Complementary and Alternative Medical Research", href: "https://journaljocamr.com/index.php/JOCAMR/article/view/397" },
    { year: "2022", date: "9 September 2022", title: "Use of Saline Nasal Irrigation (Jala Neti) in SARS-COV-2 Infection and its Complications Like Mucormycosis Needs to be Given a Serious Consideration", authors: ["Dr. Rajiv Rastogi"], journal: "Indian Journal of Otolaryngology and Head & Neck Surgery" },
    { year: "2022", date: "29 August 2022", title: "The Unholy Consortium between COVID-19 and Mucormycosis and Identification of Some Potential Antifungal Herbs: A Review", authors: ["Dr. Tokika Yepthomi"], journal: "Journal of Advances in Medicine and Medical Research", href: "https://www.journaljammr.com/index.php/JAMMR/article/view/4610" },
    { year: "2022", date: "17 March 2022", title: "Relevance of Complementary and Alternative Medical Interventions in Prevention of Mucormycosis in Post-Covid-19 Patients", authors: ["Dr. Sangeeth Somanadhapai"], journal: "Scholars Journal of Applied Medical Sciences", href: "https://saspublishers.com/media/articles/SJAMS_103_302-310.pdf" },
    { year: "2021", date: "30 November 2021", title: "Impact of Yoga on the Work-Life Balance of Working Women During COVID-19 Pandemic", authors: ["Dr. Elizabeth Oinam"], journal: "Frontiers in Psychology", href: "https://www.frontiersin.org/articles/10.3389/fpsyg.2021.785009/full" },
    { year: "2021", date: "13 August 2021", title: "Perspectives of yoga and naturopathy intervention in psychological rehabilitation of sports person during COVID-19 pandemic", authors: ["Dr. Sangeeth Somanadhapai"], journal: "Turkish Journal of Physiotherapy and Rehabilitation", href: "https://www.semanticscholar.org/paper/19d50cbf666d416c110e98e5ea3c2b47adef38f3" },
    { year: "2021", date: "14 May 2021", title: "Music Therapy, As an Adjunct Therapy to Conventional Treatment Modalities in the Management of Fear Factor and Anxiety in Covid-19", authors: ["Dr. Sangeeth Somanadhapai"], journal: "Scholars Journal of Applied Medical Sciences", href: "https://saspublishers.com/article/3656/download/" },
  ],
  chapters: [
    { year: "2023", date: "13 February 2023", title: "Can Acupuncture be an Adjunct Therapy for Bell’s palsy Post COVID-19? Acupuncture for Bell’s Palsy: A Review", authors: ["Dr. Tokika Yepthomi", "Dr. Rajiv Rastogi", "Dr. Alok", "Dr. Kanchan", "Dr. Anuja"], journal: "Perspective of Recent Advances in Medical Research, Vol. 9", href: "https://stm.bookpi.org/PRAMR-V9/article/view/9597" },
    { year: "2022", date: "July to September 2022", title: "Health Care Education in India needs a complete makeover", authors: ["Dr. Rajiv Rastogi"], journal: "Annals of Ayurvedic Medicine, Vol. 11, Issue 1", href: "https://dx.doi.org/10.5455/AAM.70615" },
  ],
  book: { title: "Prakratik Chikitsha evam Yog", author: "Dr. Rajiv Rastogi", year: "2022", publisher: "Selective & Scientific Books, New Delhi", isbn: "9789392787157" },
});

const ownAlumni = {
  title: "Hear from our alumni",
  voices: [
    { name: "Bindu", file: "alumni/bindu.jpg", at: "50% 60%", text: "My SGTU experience so far has been excellent and satisfying. The faculty is very supportive and helpful regarding studies. The highly qualified teachers enable us to learn many things beyond just academics. The college encourages extracurriculars and societies, giving students ample opportunities to showcase talents and interests." },
    { name: "Kanishka", file: "alumni/kanishka.jpg", at: "50% 40%", text: "As an SGT College student, I know the knowledgeable and supportive faculty go the extra mile to ensure students receive the best education; their efforts made us excel. SGT College also provides numerous personal and professional growth opportunities, making it an ideal choice to advance one’s career." },
    { name: "Parshant Sharma", file: "alumni/parshant-sharma.jpg", at: "48% 50%", text: "I’m having a great experience at SGT University, a community exposing me to traditional and modern medical systems with high support from experienced teachers for academics and skill testing/enhancement. I also got the chance to attend a national conference and learn many things. I’m highly grateful to be here and for the efforts made so we can grow and develop better skills." },
    { name: "Sapna Somawat", file: "alumni/sapna-somawat.jpg", at: "48% 60%", text: "The best thing about college life is the new daily experiences. SGT University prepared me for different aspects of life through interesting activities and programs. The time at SGT University perfectly blends joy and learning. I interacted with different cultures and grew as an individual. I understood how to converse with others and judge behavior, gaining essential life skills." },
  ],
};

const ownFaq = {
  title: "Questions about BNYS",
  items: [
    { q: "What is the BNYS program at SGT University all about?", a: "The BNYS program is a 4.5-year program with a 1 Year internship that trains students in naturopathy and yogic sciences, integrating traditional healing methods with modern biomedical practices." },
    { q: "Who should consider pursuing the BNYS course?", a: "This course is ideal for students passionate about natural healing, holistic wellness, yoga, and alternative therapies who wish to build a career in healthcare without relying on invasive or chemical-based treatments." },
    { q: "Is BNYS recognized by government bodies?", a: "Yes, BNYS is recognized by AYUSH (Ministry of Ayurveda, Yoga & Naturopathy, Unani, Siddha and Homoeopathy), ensuring the degree holds value for practice and further studies in India and abroad." },
    { q: "What are the eligibility criteria for the BNYS program at SGT University?", a: "Students must have completed 10+2 with 50% marks in Physics, Chemistry and Biology taken together with English as one of the subjects." },
    { q: "Does the BNYS program include internship opportunities?", a: "Yes, the program includes a compulsory one-year internship, providing real-world experience in hospitals, wellness centers, and naturopathy clinics." },
  ],
};

const ownAccreditations = {
  title: "Accreditations",
  list: [
    { name: "World Naturopathic Federation, educational member", file: "accreditations/world-naturopathic-federation.webp", href: pdf("wnf-membership-certificate") },
    { name: "University Grants Commission", file: "accreditations/gyan-vigyan-vimuktey.webp" },
    { name: "Association of Indian Universities", file: "accreditations/aiu.webp" },
    { name: "Government of Haryana", file: "accreditations/govt-of-haryana.webp" },
    { name: "IIRF University Ranking", file: "accreditations/iirf.webp" },
    { name: "QS I-GAUGE, Diamond", file: "accreditations/qs-i-gauge.webp" },
    { name: "ISO certification", file: "accreditations/iso.webp" },
  ],
  href: live("/about/accreditations-ranking.html"),
};

const ownContact = { title: "Talk to the School", text: "We’re here to help you shape the future.", email: "admissions@sgtuniversity.org", place: "SGT University, Budhera, Gurugram" };

const ownLife = { title: "News, events and student life" }, ownProgrammes = { title: "Programmes" };

/* ---------- the home page as the CMS has it: the School "naturopathy", as for the other schools ---------- */

const school = cmsSchools.find((s) => s.slug === "naturopathy");
const block = <K extends Block["kind"]>(kind: K, id: string) => school?.sections.find((s): s is Extract<Block, { kind: K }> => s.kind === kind && s.id === id);
/** Whether the home page has this section: an editor may hide or delete one. */
export const shown = (id: string) => !school || school.sections.some((s) => s.id === id && !s.hidden);

type Shown = { file: string; alt: string; at?: string };
const everyOwn: { file: string; at?: string }[] = [ownAbout.photo, ownAbout.factsPhoto, ownPartners.utah.photo];
/** A picture by its file name, looked at where the file says, as long as it is the same one. */
const pic = (p: Photo, own: { file: string; at?: string }[]): Shown => { const file = keptName(p.src, "naturopathy"); return { file, alt: p.alt, at: own.find((o) => o.file === file)?.at }; };
/** The things of a list that have a picture; the page has no place for one without. */
const withPhoto = <T extends { title: string; photo?: Photo }>(list: T[]) => list.filter((x): x is T & { photo: Photo } => { if (!x.photo) console.warn(`[cms] "${x.title}" (naturopathy) is left out: no photo`); return Boolean(x.photo); });
const logoFile = (l: Logo | undefined) => (l ? keptName(l as Photo["src"], "naturopathy") : undefined);

export const seo = school?.seo ?? ownSeo;
export const contact = { ...ownContact, ...(school && { title: school.contact.title, text: school.contact.text, email: school.contact.email ?? ownContact.email, place: school.contact.place }) };

/** The two marks have their place; a name that an editor changed is broken in the middle. */
const inTwo = (name: string) => { const w = name.split(" "), half = Math.ceil(w.length / 2); return [w.slice(0, half).join(" "), w.slice(half).join(" ")]; };
export const hero = {
  ...ownHero, apply: site.applyUrl, syllabus: programme.links.syllabus,
  ...(school && {
    title: school.hero.title, text: school.hero.text,
    recognised: (school.hero.badges ?? []).slice(0, 2).map((name, i) => ownHero.recognised.find((r) => r.name.join(" ") === name) ?? { ...ownHero.recognised[i], name: inTwo(name) }),
  }),
};

const who = block("partners", "employers");
/** `file`: as in media/schools/medicine/companies, or an editor's own. */
export const employers = who ? {
  title: who.title, list: who.groups.flatMap((g) => g.items).flatMap((e) => (e.logo ? [{ name: e.name, file: keptName(e.logo as Photo["src"], "medicine/companies") }] : [])),
} : ownEmployers;

const intro = block("intro", "about"), strengths = block("cards", "strengths"), firsts = block("cards", "firsts");
export const about = {
  ...ownAbout,
  ...(intro && { title: intro.title, lead: intro.text ?? "", more: intro.paragraphs, facts: intro.stats.map(({ value, label }) => ({ value, label })), photo: intro.photo ? pic(intro.photo, everyOwn) : ownAbout.photo }),
  ...(strengths && { highlights: shown("strengths") ? withPhoto(strengths.items).map((h) => { const photo = pic(h.photo, ownAbout.highlights.map((o) => o.photo)); return { title: h.title, text: h.text, photo: { ...photo, x: ownAbout.highlights.find((o) => o.photo.file === photo.file)?.photo.x ?? 0.5 } }; }) : [] }),
  ...(firsts && { firsts: shown("firsts") ? firsts.items.map((f) => ({ claim: f.title, text: f.text })) : [], factsPhoto: firsts.items[0]?.photo ? pic(firsts.items[0].photo, everyOwn) : ownAbout.factsPhoto }),
};

const pictures = block("cards", "life"), tales = [...news, ...albums];
export const life = pictures ? { title: pictures.title } : ownLife;
export type Scene = Shown & { title: string; href: string; /** What opens, unless the link leads elsewhere. */ story?: Story };
export const row: Scene[] = pictures
  ? withPhoto(pictures.items).flatMap((c) => {
    const story = tales.find((s) => s.href === c.href);
    if (!c.href || (!story && c.href.startsWith(`${pages.news}/`))) { console.warn(`[cms] "${c.title}" (naturopathy, life) is left out: its story is not there`); return []; }
    return [{ ...pic(c.photo, ownRow), title: c.title, href: c.href, story }];
  })
  : ownRow.map(({ story: id, ...r }) => { const story = tales.find((s) => s.id === id); if (!story) throw new Error(`No story ${id}`); return { ...r, title: story.short, href: story.href, story }; });

export const programmes = { title: block("programmes", "programme")?.title ?? ownProgrammes.title };

const ledge = block("cards", "treatments");
export const nature = ledge ? { title: ledge.title, lead: ledge.text ?? "", items: withPhoto(ledge.items).map((n) => ({ name: n.title, treatment: n.meta ?? "", text: n.text, ...pic(n.photo, ownNature.items) })) } : ownNature;

const way = block("chapters", "learning");
export const learning = way ? {
  title: way.title,
  stages: withPhoto(way.items).map((s) => { const { file: photo, ...p } = pic(s.photo, ownLearning.stages.map((o) => ({ file: o.photo, at: o.at }))); return { title: s.title, text: s.text, photo, ...p, href: s.link?.href, link: s.link?.label }; }),
} : ownLearning;

/** Three relations, each with a form of its own, in this order. */
const ties = block("cards", "partners");
export const partners = ties ? {
  title: ties.title, certificate: ties.links?.[0] ?? ownPartners.certificate,
  wnf: { name: ties.items[0]?.title ?? "", text: ties.items[0]?.text ?? "" },
  ccryn: { name: ties.items[1]?.title ?? "", text: ties.items[1]?.text ?? "" },
  utah: { name: ties.items[2]?.title ?? "", text: ties.items[2]?.text ?? "", href: ties.items[2]?.href ?? ownPartners.utah.href, photo: ties.items[2]?.photo ? pic(ties.items[2].photo, everyOwn) : ownPartners.utah.photo },
} : ownPartners;

const lead = block("leader", "dean");
export const dean = lead ? {
  ...ownDean, title: lead.title, name: lead.name, role: lead.role, excerpt: lead.quote, message: lead.text ?? "", biography: lead.paragraphs ?? [], file: lead.photo ? pic(lead.photo, []).file : ownDean.file,
} : ownDean;

const teachers = block("people", "faculty");
export const faculty = { ...ownFaculty, title: teachers?.title ?? ownFaculty.title };

const voices = block("cards", "alumni");
export const alumni = voices ? { title: voices.title, voices: withPhoto(voices.items).map((v) => ({ name: v.title, text: v.text, ...pic(v.photo, ownAlumni.voices) })) } : ownAlumni;

const asked = block("faq", "faq");
export const faq = asked ? { title: asked.title, items: asked.items } : ownFaq;

const marks = block("partners", "accreditations");
export const accreditations: { title: string; list: { name: string; file: string; href?: string }[]; href: string } = marks ? {
  title: marks.title, href: marks.links?.[0]?.href ?? ownAccreditations.href,
  list: marks.groups.flatMap((g) => g.items).flatMap((m) => { const file = logoFile(m.logo); return file ? [{ name: m.name, file, href: ownAccreditations.list.some((o) => o.file === file && "href" in o) ? partners.certificate.href : undefined }] : []; }),
} : ownAccreditations;

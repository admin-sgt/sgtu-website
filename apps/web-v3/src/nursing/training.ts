/** Where students train: the parent-hospital, affiliated-hospital and community-posting pages of sgtuniversity.ac.in/nursing (read 31 Dec 2026). Photographs the home page has too are content.ts's. */
import civil2 from "@/media/nursing/inner/mou-civil.webp";
import homeVisit from "@/media/nursing/inner/home-visit.webp";
import ward2 from "@/media/nursing/inner/parent2.webp";
import ward3 from "@/media/nursing/inner/parent3.webp";
import ward4 from "@/media/nursing/inner/parent4.webp";
import { gates, photo } from "./content";

/* The official page says "more than 878 beds"; other pages of the school say 810+ and 870+. The total is left out until the school confirms it. */
export const hospital = {
  text: ["SGT Medical College, Hospital and Research Institute, the University’s parent hospital, is a multi-specialty teaching and research hospital. It serves as the primary clinical training center for nursing students, providing continuous and structured hands-on learning opportunities.", "Students gain enriched clinical experience through extensive exposure to a wide spectrum of medical and surgical cases."],
  tasks: [
    { title: "Patient assessment", src: ward2, alt: "Two student nurses taking notes beside a woman in a wheelchair" },
    { title: "Bedside care", src: ward3, alt: "Student nurses with a mother holding her newborn on the ward" },
    { title: "Monitoring", src: ward4, alt: "Student nurses caring for a patient on oxygen" },
  ],
  after: "Under the guidance of experienced clinicians and nursing professionals, learners actively participate in patient assessment, bedside care, monitoring, and multidisciplinary healthcare delivery, enabling them to translate theoretical knowledge into safe and competent clinical practice.",
};

const at = (sign: string) => { const g = gates.find((x) => x.sign === sign)!; return { src: g.photo, alt: g.alt }; };
export const civilPhoto = { src: civil2, alt: "Nursing students under the gate of Civil Hospital, Sector 10, Gurugram" };
export const affiliated: { id: string; name: string; text: string[]; photo?: { src: ImageMetadata; alt: string } }[] = [
  { id: "medanta", name: "Medanta – The Medicity, Gurugram", photo: at("Medanta – The Medicity"), text: ["The MoU between the School of Nursing and Medanta Hospital provides our GNM, B.Sc., Post Basic B.Sc. and M.Sc. Nursing students with valuable clinical exposure at a renowned multi-speciality medical institute.", "The collaboration also facilitates the exchange of knowledge and expertise between the two institutions, so that students benefit from the insights and guidance of highly skilled healthcare practitioners."] },
  { id: "fortis", name: "Fortis Memorial Research Institute, Gurugram", photo: at("Fortis Memorial"), text: ["This MoU enhances the competency of our GNM, B.Sc., Post Basic B.Sc. and M.Sc. Nursing students through clinical exposure at a prominent corporate hospital.", "It was signed by Dr. Joginder Yadav, Registrar, SGT University, and Dr. Gurvinder Kaur, Facility Director, Fortis Hospital. Dr. Sunil Kumar Dular, Dean of the Faculty of Nursing, and Capt. Sandhya Shankar, Chief of Nursing at Fortis Healthcare, spearheaded the partnership."] },
  { id: "max", name: "Max Hospital, Gurugram", photo: at("Max Hospital"), text: ["The MoU with Max Hospital provides students with hands-on training in a dynamic, patient-centered healthcare environment.", "The partnership aims to strengthen clinical competencies and bridge the gap between theory and practice. Students learn from seasoned medical professionals and advanced clinical practices."] },
  { id: "civil", name: "Civil Hospital, Gurugram", photo: at("Civil Hospital"), text: ["A public sector hospital under the Government of Haryana, Department of Health.", "Its vision: “To be recognized as a premier hospital in the district providing comprehensive, affordable and equitable healthcare services to all in an ethical and safe manner.”"] },
  { id: "cloudnine", name: "Cloudnine Hospitals, Gurugram", photo: at("Cloudnine"), text: ["Known for its excellence in maternal and child healthcare, Cloudnine offers a dynamic environment for hands-on experience in specialized care.", "Under the guidance of its healthcare professionals, students gain valuable insights into obstetric, gynecological, and neonatal care."] },
  { id: "vidyasagar", name: "Dr. Vidyasagar Institute of Mental Health, Amritsar", photo: at("Vidyasagar Institute"), text: ["One of North India’s leading centers for psychiatric care and rehabilitation.", "Students get to understand the complexities of mental health disorders in a real-world setting, engage in multidisciplinary care, and develop the therapeutic communication skills essential for psychiatric nursing."] },
  { id: "tulasi", name: "Tulasi Healthcare, Sector 64, Gurugram", text: ["The MoU, signed on 25 February 2022, enriches the students’ experience in mental health nursing: the care and management of psychiatric patients with diverse conditions.", "Tulasi Healthcare is a widely renowned group of psychiatric nursing homes and rehabilitation centres in Delhi and Gurgaon, providing specialized treatment for substance abuse disorders and mental illnesses."] },
];

export const community = {
  intro: "Students are regularly posted in urban and rural health settings, where they take part in real public health work under faculty supervision.",
  gains: ["Health assessment", "Home visits", "Maternal and child health services", "Immunization programs", "School health services", "Health education", "Community awareness campaigns"],
  after: "These field experiences bridge classroom learning with community practice, while developing communication skills, leadership abilities, and a strong sense of professional responsibility toward society.",
  centres: ["CHC Farukhnagar", "PHC Garhi", "PHC Farukhnagar", "PHC Daultabad", "PHC Wazirabad", "PHC Gurgaon village"],
  stops: [
    { title: "Home visits, door to door", src: homeVisit, alt: "A student nurse writing notes as she talks with a woman at her home", text: "Through door-to-door surveys, students learn the health needs of village people. They carry out physical assessments, antenatal, intranatal and postnatal care, and under-five and geriatric assessments, and counsel families on hygiene, nutrition, and family planning." },
    { title: "Village health camps", src: photo("village-health-camp.jpg"), alt: "Nursing students checking villagers at a health camp under a tree", text: "After surveying a village, students organize a health camp with various departments of the health sector. They offer personalized counselling and health education." },
    { title: "Sub Divisional Civil Hospital, Farrukh Nagar", src: photo("chc-farukhnagar.jpg"), alt: "Nursing students at a registration desk with villagers and staff", text: "A First Referral Unit between the district and block (CHC) levels, delivering healthcare to all age groups in its region. It gives GNM, B.Sc., Post Basic B.Sc., and M.Sc. Nursing students hands-on community experience." },
  ],
  checks: ["Blood pressure monitoring", "Haemoglobin (Hb) estimation", "Random blood sugar testing", "Anthropometric measurements", "Screening for communicable and non-communicable diseases"],
};

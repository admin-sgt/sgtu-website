import { img } from "@/lib/media";
import type { Cluster, School } from "./types";

export const clusters: { id: Cluster; label: string }[] = [
  { id: "health", label: "Health & Medical Sciences" },
  { id: "science", label: "Science, Technology & Agriculture" },
  { id: "business", label: "Business, Law & Hospitality" },
  { id: "arts", label: "Arts, Media, Design & Education" },
];

const thumb = (file: string, alt: string) => img(`/media/schools/${file}`, alt, "50% 35%");

/**
 * The nineteen faculties. Names and blurbs are taken verbatim from the
 * "Multiple Disciplines, Infinite Possibilities" section of the current
 * homepage; slugs match the current URL structure (/{school}/...).
 */
export const schools: School[] = [
  {
    slug: "medical",
    name: "Medicine & Health Sciences",
    shortName: "Medicine",
    cluster: "health",
    blurb:
      "Job-oriented courses, overseen by highly qualified and specialised senior medical faculty, who also serve affordable care to the marginalized in one of the largest multispecialty hospitals.",
    thumb: thumb("medicine-health-sciences.webp", "Medical students with stethoscopes"),
    hero: img("/media/photos/medical-patient-care.jpg", "Medical students attending to a patient on the ward", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/medicine-and-health-sciences.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/medical",
  },
  {
    slug: "dental",
    name: "Dental Sciences",
    shortName: "Dental",
    cluster: "health",
    blurb:
      "A vital academic department that is crucial in advancing knowledge and understanding of dental sciences, training competent dental professionals, and providing high-quality dental care to the community.",
    thumb: thumb("dental-science.webp", "A dental student at a clinical microscope"),
    hero: img("/media/photos/dental-preclinical.jpg", "A dental student at work in the pre-clinical lab", "55% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/dental-science.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/dental",
  },
  {
    slug: "ahs",
    name: "Allied Health Sciences",
    shortName: "Allied Health",
    cluster: "health",
    blurb:
      "Providing multidisciplinary quality education, clinical exposure, and research support with top universities, thereby bridging the demand for Allied Health Care professionals nationally and internationally.",
    thumb: thumb("allied-health-sciences.webp", "Allied health sciences students"),
    hero: img("/media/photos/ahs-ot-simulation.jpg", "Allied health students in an operation theatre simulation", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/allied-health-science.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/ahs",
  },
  {
    slug: "nursing",
    name: "Nursing",
    shortName: "Nursing",
    cluster: "health",
    blurb:
      "Learn about the latest, evidence-based practices from Haryana's best nursing school. Work with our passionate and learned faculty in our community and child-health nursing labs, and the one-of-a-kind NRSC.",
    thumb: thumb("nursing.webp", "A nursing student in scrubs"),
    hero: img("/media/photos/nursing-nrsc.jpg", "Nursing students watching a simulation demonstration", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/nursing.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/nursing",
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    shortName: "Pharmacy",
    cluster: "health",
    blurb:
      "Among the best pharmacy schools in the country, it grants undergraduate and graduate pharmacy degrees that are recognized by the Pharmacy Council of India, in addition to doctoral degrees in philosophy, pharmacy, and medicine.",
    thumb: thumb("pharmacy.webp", "A pharmacy student at a microscope"),
    hero: img("/media/photos/pharmacy-microscopes.jpg", "Pharmacy students at microscopes", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/pharmacy.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/pharmacy",
  },
  {
    slug: "physiotherapy",
    name: "Physiotherapy",
    shortName: "Physiotherapy",
    cluster: "health",
    blurb:
      "A physiotherapy course at SGT guarantees regular interaction with leading experts and extensive research opportunities. Rehab services are a thriving market, and we can help you make your mark in it.",
    thumb: thumb("physiotherapy.webp", "Physiotherapy students in a clinic"),
    hero: thumb("physiotherapy.webp", "Physiotherapy students in a clinic"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/physiotherapy.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/physiotherapy",
  },
  {
    slug: "ims",
    name: "Indian Medical System (Ayurveda)",
    shortName: "Ayurveda",
    cluster: "health",
    blurb:
      "If you believe in the powers of Ayurveda, there is no better place for you to learn. Get access to an exclusive herbal garden facility along with an in-house research hospital for exploration and discovery.",
    thumb: thumb("ayurveda.webp", "Ayurveda students preparing herbal medicine"),
    hero: img("/media/photos/ayurveda-student.jpg", "An Ayurveda student with a mortar and pestle", "50% 35%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/indian-medical-system.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/ims",
  },
  {
    slug: "fnys",
    name: "Naturopathy and Yogic Sciences",
    shortName: "Naturopathy & Yoga",
    cluster: "health",
    blurb:
      "Comprehensive training in indigenous practices, with a special emphasis on their applications in healing. Our 75-acre campus serves as the perfect backdrop for learning about the power of nature.",
    thumb: thumb("naturopathy-yogic-sciences.webp", "A naturopathy student smiling"),
    hero: img("/media/photos/yoga-hall.jpg", "A yoga session in the yoga hall", "50% 55%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/naturopathy.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/fnys",
  },
  {
    slug: "science",
    name: "Basic and Applied Sciences",
    shortName: "Sciences",
    cluster: "science",
    blurb:
      "Nurturing and delivering sincere and responsible professionals with excellent technical skills and profound human values that are capable of making noteworthy contributions to various scientific sectors.",
    thumb: thumb("science.webp", "A science student pouring a liquid in the lab"),
    hero: img("/media/photos/science-physics.jpg", "A student at a spectrometer in the physics lab", "45% 45%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/faculty-of-science.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/science",
  },
  {
    slug: "agri",
    name: "Agricultural Sciences",
    shortName: "Agriculture",
    cluster: "science",
    blurb:
      "Providing competitive human capital for a changing sector with courses that are in line with national regulations and standards, the Faculty of Agriculture Sciences (FASC) is a preferred destination.",
    thumb: thumb("agricultural.webp", "Agriculture students in the field"),
    hero: img("/media/photos/agri-soil-lab.jpg", "A researcher pouring a solution in the soil testing lab", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/agricultural-science.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/agri",
  },
  {
    slug: "engineering",
    name: "Engineering and Technology",
    shortName: "Engineering",
    cluster: "science",
    blurb:
      "Innovate, create, and make. All in one place. All for a better tomorrow. Developing skilled and qualified engineers in disruptive technologies. Our various Centres of Excellence will only add to your learning.",
    thumb: thumb("engineering-technology.webp", "An engineering student at a workstation"),
    hero: img("/media/photos/engineering-ev-lab.jpg", "Engineering students building an electric go-kart", "50% 50%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/engineering.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/engineering",
  },
  {
    slug: "cm",
    name: "Commerce & Management",
    shortName: "Management",
    cluster: "business",
    blurb:
      "Fostering and developing skilled and socially responsible managers that can support global business practices supported by Indian knowledge (Gyan), wisdom (Buddhi), and consciousness (Vivek).",
    thumb: thumb("commerce-management.webp", "A management student taking notes"),
    hero: img("/media/photos/management-discussion.jpg", "Management students in discussion with a mentor", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/commerce-and-management-2025.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/cm",
  },
  {
    slug: "law",
    name: "Law",
    shortName: "Law",
    cluster: "business",
    blurb:
      "Join a career that requires your absolute best, with an institute that will teach you how. SGT provides a professional legal education that prepares you for transnational practice and the challenges of globalization.",
    thumb: thumb("law-main-v1.jpg", "A law student in a moot court"),
    hero: img("/media/photos/law-students-steps.jpg", "Law students talking on the campus steps", "50% 45%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/law.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/law",
  },
  {
    slug: "htm",
    name: "Hotel & Tourism Management",
    shortName: "Hospitality",
    cluster: "business",
    blurb:
      "Providing hospitality education that is linked to market needs and trends. FHTM has ties with national and international organisations and provides knowledge input from the most renowned experts in the field.",
    thumb: thumb("hotel-tourism.webp", "A hospitality student in uniform"),
    hero: img("/media/photos/htm-plating.jpg", "Culinary students plating food in the training kitchen", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/hotel-and-tourism-management.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/htm",
  },
  {
    slug: "masscomm",
    name: "Emerging Media, Communication & Film Studies",
    shortName: "Media & Film",
    cluster: "arts",
    blurb:
      "An education in filmmaking, television, and radio production, and digital and print journalism, with leading experts, pedagogies, and one of the largest film and television shooting floors in North India.",
    thumb: thumb("mass-media.webp", "Media students at an editing desk"),
    hero: img("/media/photos/media-control-room.jpg", "Students in the broadcast control room", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/mass-communication.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/masscomm",
  },
  {
    slug: "fashion",
    name: "Design",
    shortName: "Design",
    cluster: "arts",
    blurb:
      "Make your grand entry into the glamour industry with a design degree from SGT. Experience the entire design cycle, from the initial concept to the finished item, while also working with our in-house brand.",
    thumb: thumb("fashion-design.webp", "A design student at work"),
    hero: img("/media/photos/design-runway.jpg", "Models on the runway at the student fashion show", "50% 35%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/fashion-design.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/fashion",
  },
  {
    slug: "hsla",
    name: "Humanities, Social Sciences & Liberal Arts",
    shortName: "Liberal Arts",
    cluster: "arts",
    blurb:
      "Where creativity meets critical thinking—explore diverse perspectives, gain interdisciplinary skills, and prepare for impactful careers in media, education, research, and public policy.",
    thumb: thumb("hsla.jpg", "Liberal arts students in discussion"),
    hero: img("/media/photos/library-reading.jpg", "Students reading together in the library", "50% 45%"),
    programmes: [],
    legacyUrl: "https://sgtuniversity.ac.in/hsla",
  },
  {
    slug: "bhs",
    name: "Behavioural Sciences",
    shortName: "Psychology",
    cluster: "arts",
    blurb:
      "Meeting the growing need for mental health services in the community, society, and country by providing young graduates with advanced clinical training in psychology and counselling.",
    thumb: thumb("behavioural-sciences.webp", "A psychology student in class"),
    hero: img("/media/photos/library-portrait-wide.jpg", "A student in the library", "50% 35%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/behavioural-science.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/bhs",
  },
  {
    slug: "education",
    name: "Education",
    shortName: "Education",
    cluster: "arts",
    blurb:
      "Learn to be a moulder of great minds from the best in education. Teachers are prepared to affect change in their classrooms as well as in local and international communities through a mix of theory and practice.",
    thumb: thumb("education.webp", "An education student presenting"),
    hero: img("/media/photos/education-classroom.jpg", "A student raises her hand in class", "50% 40%"),
    programmes: [],
    feesPdf: "https://sgtuniversity.ac.in/assets/docs/fees/faculty-of-education.pdf",
    legacyUrl: "https://sgtuniversity.ac.in/education",
  },
];

export function getSchool(slug: string) {
  return schools.find((s) => s.slug === slug);
}

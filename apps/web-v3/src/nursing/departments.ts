/** The departments, each from its own page on sgtuniversity.ac.in/nursing/departments (read 31 Dec 2026). Names, first photographs and heads are content.ts's. */
import community1 from "@/media/nursing/inner/community1.webp";
import child1 from "@/media/nursing/inner/child-health1.webp";
import mental2 from "@/media/nursing/inner/mental-health-2.webp";
import msn from "@/media/nursing/inner/msn.webp";
import obg1 from "@/media/nursing/inner/obg1.webp";
import obsGynae from "@/media/nursing/inner/obs-gynae.webp";
import { departments as home, discPhoto, ns, photo } from "./content";
import { programmePages } from "./programmes";
import { team } from "./team";

type More = { about: string; aims: string[]; photos: { src: ImageMetadata; alt: string }[]; /** its speciality in the M.Sc. */ msc: string };
const more: Record<string, More> = {
  "medical-surgical-nursing": {
    msc: "Medical-Surgical Nursing",
    about: "The Department of Medical Surgical Nursing believes in running classroom knowledge and clinical practice in tandem, with scientific principles in all nursing procedures to promote quality patient care. We strongly believe in augmenting the practical experience with the best use of the skills lab, the simulation lab and clinical exposure through evidence-based practice.",
    aims: ["To provide efficient nursing care to the patient and family in the acute, sub-acute and chronic phases of illness through the nursing process", "To bring the principles of rehabilitation into each stage of illness", "To keep abreast with the latest advancements in medical-surgical nursing", "To promote evidence-based nursing practice through research in medical-surgical nursing"],
    photos: [{ src: msn, alt: "A student practising airway care on a manikin while four classmates watch" }, { src: photo("sim-bed-students.jpg"), alt: "Nursing students on both sides of a hospital bed" }],
  },
  "community-health-nursing": {
    msc: "Community Health Nursing",
    about: "Promotive, preventive, curative, rehabilitative care and the maintenance of health are, in our opinion, dynamic processes that support the wellbeing of people, families, and communities. We support teachers and students in continuing education events, for their professional and personal growth. To accomplish national health goals, we work together with both governmental and non-governmental groups.",
    aims: ["To render comprehensive promotive, preventive, curative and rehabilitative services that meet the health care needs of individuals and families", "To conduct public health research and community welfare programmes", "To provide basic, essential primary health care services", "To provide screening services to detect HIV/AIDS, tuberculosis, cancer cervix, hypertension and diabetes mellitus", "To give health education to all age groups on various health matters", "To conduct periodical surveys of the magnitude of health problems, and to plan, execute and evaluate health care programmes"],
    photos: [{ src: community1, alt: "Teachers and local people under a tree at a stress management awareness event" }, { src: photo("news-swasthya-sakhi.jpg"), alt: "A guest receiving a memento at the Swasthya Sakhi workshop in Pataudi" }],
  },
  "pediatric-child-health-nursing": {
    msc: "Child Health (Paediatric) Nursing",
    about: "The faculty of the Department of Child Health Nursing prepare students to build expertise and in-depth understanding in paediatric nursing. The department’s goal is to train students in children’s growth and development, and in the differences in care between children and adults. A well-equipped air-conditioned laboratory with models, mannequins, instruments, and audio-visual aids, the simulation lab and LMS modules support the teaching.",
    aims: ["To enhance understanding of the growth and development of children, child psychology and modern trends and concepts in child care", "To make appropriate judgments and decisions in the care of children and their families", "To take part in the preventive and curative aspects of nursing care for minor and major childhood diseases and disorders", "To prepare postgraduates as nurse managers, clinicians and researchers, and undergraduates to work in neonatal intensive care, paediatric intensive care and general paediatrics"],
    photos: [{ src: child1, alt: "A teacher and two students weighing a baby manikin" }, { src: photo("dept-child-health-2.jpg"), alt: "Students practising care on a baby manikin with their teacher" }],
  },
  "obstetric-and-gynecological-nursing": {
    msc: "Obstetric and Gynaecological Nursing",
    about: "The Department of Obstetrics and Gynaecological Nursing prepares nursing students to render competency-based quality care in various obstetric and gynaecological settings, as per the legal and ethical aspects. It gives them the specialised knowledge, skill and attitudes to excel in expanded and extended nursing roles, and focuses on evidence-based, women-centric care.",
    aims: ["To provide competency-based quality education in Obstetrics and Gynaecological Nursing", "To prepare competent health professionals for comprehensive, evidence-based maternal and child care", "To use innovative methods like simulation-based education, so that students practice skills and procedures in a realistic, immersive, and risk-free environment", "To conduct and facilitate research for improving maternal and child health"],
    photos: [{ src: obg1, alt: "Students assisting at a simulated delivery" }, { src: obsGynae, alt: "Students in theatre gowns practising a delivery on a manikin" }],
  },
  "psychiatric-mental-health-nursing": {
    msc: "Mental Health (Psychiatric) Nursing",
    about: "The department bases its approach to treating psychiatric patients on the ideas of mental hygiene, and reflects regularly on changes in mental care, because it is important for a comprehensive nursing approach. It holds that understanding the biological foundation of mental disease is crucial, and follows the World Health Organization’s definition of mental health.",
    aims: ["To explain the basic principles and concepts of psychiatric nursing", "To explain mental health services to the hospital and the community", "To keep abreast with the latest advancement in psychiatric nursing through workshops and conferences", "To conduct research studies in psychiatric nursing", "To apply the legal and ethical principles in psychiatric nursing"],
    photos: [{ src: photo("dept-mental-health.jpg"), alt: "Teachers and students with posters at a mental health event" }, { src: mental2, alt: "Students photographing a poster wall in the department" }],
  },
};
const msc = programmePages.find((p) => p.id === "msc")!;
export const departmentPages = home.map((d) => {
  const href = ns(d.page), slug = href.split("/").pop()!, m = more[slug];
  return { ...d, ...m, href, slug, disc: discPhoto(d.disc), teachers: team.filter((t) => t.department === slug), programme: { ...msc, speciality: m.msc, fee: msc.fees!.find(([n]) => n === m.msc)![1] } };
});
export type DepartmentPage = (typeof departmentPages)[number];

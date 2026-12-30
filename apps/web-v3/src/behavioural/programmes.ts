/**
 * The faculty’s 12 programmes: names, durations and links from the site’s shared list
 * (data/programmes.ts); the rest from each programme’s own page under
 * sgtuniversity.ac.in/bhs/programmes, read 29 Dec 2026.
 */
import { programmes as all } from "@/data/programmes";
import { live } from "@/data/site";

type Detail = { about: string; eligibility: string; fee: string; careers: string[] };
const graduate = "A psychology degree, or any other equivalent graduate degree, with at least 55%.";
const detail: Record<string, Detail> = {
  "bsc-hons-cognitive-science": { about: "How we reason, learn, see, remember and solve problems, studied through psychology, neuroscience, computer science and artificial intelligence.", eligibility: "10+2 with 60% in aggregate, in physics, chemistry and mathematics, biology or psychology, with English.", fee: "₹1,75,000", careers: ["UX researcher", "Data scientist", "AI specialist", "Neuropsychologist"] },
  "bsc-in-clinical-psychology": { about: "Developmental, cognitive, social and personality psychology, with clinical assessment, criminal and forensic psychology and behavioural medicine.", eligibility: "10+2 with 50% in aggregate, with English as one of the subjects.", fee: "₹1,70,000", careers: ["Counselling psychologist", "School psychologist", "Behavioural therapist", "Research associate"] },
  "bsc-hons-in-clinical-psychology": { about: "A professional degree in assessment, diagnosis and therapeutic intervention, with supervised clinical exposure. Twenty students are admitted each year.", eligibility: "10+2 with 50% in aggregate, science stream.", fee: "₹4,00,000", careers: ["Rehabilitation specialist", "Mental health counsellor", "Community mental health worker", "Research assistant"] },
  "ba-hons-in-psychology": { about: "Sensation and attention, motivation and emotion, memory and thinking, social and abnormal psychology, and psychological testing.", eligibility: "10+2 with 60% in aggregate, with English as one of the subjects.", fee: "₹1,50,000", careers: ["Human resources specialist", "School psychologist", "Psychometrician", "Social worker"] },
  "msc-in-psychology-clinical": { about: "Assessment, diagnosis and case formulation, therapies such as CBT and DBT, supervised clinical internships and a research dissertation.", eligibility: graduate, fee: "₹1,75,000", careers: ["Psychotherapist", "Mental health counsellor", "Forensic psychologist", "Research analyst"] },
  "msc-in-psychology-counseling": { about: "Person-centred, Gestalt and cognitive-behavioural counselling for children, adults, couples and families, with supervised practice and role play.", eligibility: graduate, fee: "₹1,75,000", careers: ["School and college counsellor", "Family counsellor", "Career counsellor", "Corporate wellness consultant"] },
  "msc-in-cognitive-science": { about: "Cognitive neuroscience, philosophy of mind and social cognition, with programming, signal processing, an internship and a dissertation.", eligibility: "At least 60% in psychology, cognitive science, neuroscience, zoology, physics, computer or data science, a relevant B.Tech., or MBBS.", fee: "₹1,75,000", careers: ["Cognitive science researcher", "UX researcher", "Data scientist", "Educational technologist"] },
  "ma-in-applied-psychology": { about: "Psychology at work and in society: psychometric assessment, HR analytics and employee well-being, taught through case studies and simulations.", eligibility: "A bachelor’s degree in any stream.", fee: "₹1,00,000", careers: ["Human resource manager", "Organisational consultant", "Training manager", "Social policy analyst"] },
  "ma-in-clinical-psychology-rci": { about: "Rigorous clinical training through IPD and OPD rotations, case conferences, supervision and community outreach, to national standards.", eligibility: "A bachelor’s degree in psychology with 55% in aggregate, or 50% for SC and ST candidates.", fee: "₹6,50,000", careers: ["RCI-licensed clinical psychologist", "Neuropsychologist", "Rehabilitation psychologist", "Academic"] },
  "phd-in-clinical-counseling-psychology": { about: "Original, supervised research in cognitive, social, developmental, organisational or clinical psychology, with coursework to UGC norms.", eligibility: "A master’s degree in psychology or clinical psychology with at least 55%.", fee: "₹1,50,000", careers: ["Researcher", "Professor", "Clinical psychologist", "Health psychologist"] },
  "diploma-in-clinical-psychology": { about: "Psychopathology, assessment and therapeutic technique in one year. Graduates are eligible to register with the RCI as Clinical Psychologist (Associate).", eligibility: "An M.A. or M.Sc. in psychology with 55% in aggregate, or 50% for SC and ST candidates.", fee: "₹4,00,000", careers: ["Clinical psychologist (Associate)", "Rehabilitation psychologist", "Behavioural therapist", "Psychometrician"] },
  "pg-diploma-in-psychotherapy-and-counselling": { about: "CBT, DBT, psychodynamic and humanistic therapy, with supervised sessions, case discussion and training in teletherapy.", eligibility: "An M.A. or M.Sc. in psychology.", fee: "₹30,000", careers: ["Psychotherapist", "Counsellor", "Corporate mental health adviser"] },
};

export type Programme = Detail & { id: string; level: "ug" | "pg" | "phd" | "short"; degree: string; subject: string; full: string; duration: string; rci: boolean; href: string };
export const programmes: Programme[] = all
  .filter((p) => p.school === "bhs")
  .map((p) => {
    const id = p.id.replace("bhs-", "");
    if (!detail[id]) throw new Error(`Behavioural Sciences: no details for the programme "${id}"`);
    return { id, level: p.level as Programme["level"], degree: p.degree, subject: p.subject.replace("Counseling", "Counselling"), full: p.name, duration: p.duration, rci: !!p.tags?.includes("RCI recognised"), href: live(p.href), ...detail[id] };
  });

export const levels = [
  { id: "ug", label: "Bachelor’s" },
  { id: "pg", label: "Master’s" },
  { id: "phd", label: "Doctoral" },
  { id: "short", label: "Diplomas" },
] as const;

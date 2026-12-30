/** What each department page adds to its entry in content.ts, from sgtuniversity.ac.in/physiotherapy/departments. */
import { departments } from "../content";
import { people, type Person } from "../people";
type Shot = { id: string; alt: string; say: string };
type Ward = { slug: string; field: Person["fields"][number]; line: string; intro: string[]; sees: string[]; learn: { h: string; p: string }[]; aims: string[]; kit: string[]; shots: Shot[]; track: string; still: string };
const wards: Record<string, Ward> = {
  orthopaedics: {
    slug: "orthopaedics", field: "Orthopaedics", line: "Bone, joint and muscle", track: "₹2,00,000 a year", still: "The shoulder blade and rotator cuff",
    intro: ["A fracture heals in weeks. Getting back the strength, range and confidence around it takes longer, and that is the work taught here: preventing, assessing and rehabilitating conditions of the musculoskeletal system, at every age.", "Training takes place in musculoskeletal rehabilitation laboratories and outpatient clinics, guided by the faculty."],
    sees: ["Fractures", "Ligament injuries", "Joint replacement recovery", "Spinal dysfunction", "Tendinopathy", "Sports injuries", "Age-related joint disorders"],
    learn: [{ h: "Simulated first", p: "Standardised patient scenarios, virtual anatomy, joint mobilisation models and injury simulation train clinical decisions before the clinic." }, { h: "Argued together", p: "Flipped classrooms, problem-based and case-based learning, and sessions where students teach one another." }, { h: "Measured in motion", p: "Virtual case walkthroughs, video feedback and motion analysis for applied biomechanics." }],
    aims: ["Competency-driven teaching aligned with national and international standards", "Clinical reasoning built on simulation tools and manual therapy models", "Clinical postings, community drives and sports injury camps", "Research in chronic pain, ergonomics, orthotics and functional restoration"],
    kit: ["Manual therapy equipment", "Biomechanics software", "Strength assessment", "Virtual anatomy tools", "Joint mobilisation models"],
    shots: [{ id: "spine-model", alt: "Four students in white coats compare a model of the spine with the back of a volunteer lying face down", say: "Reading a back against a model of the spine" }, { id: "elbow", alt: "Students gather round a patient simulator while one supports its arm on a pillow", say: "Supporting the arm through its range" }, { id: "lecture", alt: "A speaker presents from a laptop at a lectern", say: "A presentation in the lecture hall" }],
  },
  neurology: {
    slug: "neurology", field: "Neurology", line: "Brain, spinal cord and nerves", track: "₹2,00,000 a year", still: "The brain and spinal column",
    intro: ["After a stroke or a spinal injury the nervous system can learn again, given the right practice. The department teaches that practice, and uses it to help people regain independence.", "Every plan is built around the patient: neuroplasticity, functional recovery and a return to daily life."],
    sees: ["Stroke", "Spinal cord injury", "Parkinson’s disease", "Multiple sclerosis", "Traumatic brain injury", "Cerebral palsy", "Peripheral neuropathy"],
    learn: [{ h: "Motor relearning", p: "Repeating a real task, broken down and built up again, until the movement returns." }, { h: "Sensory integration", p: "Bringing sight, touch and the sense of position back into use together." }, { h: "Balance training", p: "Standing, shifting and recovering, on steady and unsteady ground." }],
    aims: ["Hands-on teaching in neurological assessment and clinical reasoning", "Individual rehabilitation in hospital and in the community", "Work alongside neurologists, occupational therapists and speech-language pathologists", "Research, conferences, clinical audits and workshops"],
    kit: ["Virtual reality balance training", "Non-invasive brain stimulation, demonstrated in class", "Hand-function boards and pegs"],
    shots: [{ id: "vr-balance", alt: "A student in a VR headset balances on a blue rocker board beside a supervisor", say: "Balance on a rocker board, in virtual reality" }, { id: "paediatric", alt: "A child plays with coloured pieces while students in white coats and a faculty member watch and help", say: "Play as therapy, with a young visitor" }, { id: "tdcs", alt: "A speaker demonstrates a brain stimulation cap on a seated volunteer on stage", say: "Brain stimulation demonstrated on a volunteer" }],
  },
  cardiopulmonary: {
    slug: "cardio-pulmonary", field: "Cardiopulmonary", line: "Heart and lungs", track: "₹1,50,000 a year", still: "The heart, airways and diaphragm",
    intro: ["Physiotherapy begins before a patient can stand. In intensive care it clears the airways, supports the breath and starts movement early; later it rebuilds the capacity to walk, climb and work.", "The department teaches and treats across inpatient, outpatient and critical care settings."],
    sees: ["COPD", "Asthma", "Bronchiectasis", "Post-COVID complications", "Interstitial lung disease", "Coronary artery disease", "Heart failure", "Post-surgical recovery"],
    learn: [{ h: "Clear", p: "Airway clearance and postural drainage, to free the lungs of secretions." }, { h: "Breathe", p: "Breathing exercises that improve ventilation." }, { h: "Move", p: "Early mobilisation in intensive care, then aerobic conditioning to restore exercise tolerance." }],
    aims: ["Structured coursework, clinical postings and practical exposure", "Evidence-based rehabilitation in every hospital setting", "Interdisciplinary care of the whole patient", "Research, paper presentations, workshops and continuing education"],
    kit: ["Intensive care simulation", "Patient simulators", "Shoulder wheel", "Swiss ball"],
    shots: [{ id: "ward", alt: "Students stand around a simulated intensive care bed while one mobilises the patient simulator’s leg", say: "Early mobilisation, rehearsed at the bedside" }, { id: "ward-2", alt: "Students listen to a supervisor beside a simulated intensive care bed", say: "A supervisor takes the group through the case" }, { id: "exercise-room", alt: "A student stands in the equipment room in front of a shoulder wheel and a purple Swiss ball", say: "In the exercise room" }],
  },
  sports: {
    slug: "sports", field: "Sports", line: "Performance and return to play", track: "₹2,00,000 a year", still: "A body in full stride",
    intro: ["A match does not stop for a textbook. Students learn to assess an injury at field-side, decide whether play can go on, and bring the athlete back safely.", "The department works with sports academies, schools and professional teams, from grassroots to elite."],
    sees: ["Acute injuries", "Overuse injuries", "Chronic injuries", "Movement screening", "Taping and massage", "Return to play"],
    learn: [{ h: "On the field", p: "Injury surveillance, field-side assessment and return-to-play decisions, in real time." }, { h: "By hand", p: "Athletic taping, sports massage, IASTM and cupping." }, { h: "On the instruments", p: "Motion capture, EMG feedback and GPS tracking, to read how an athlete moves." }],
    aims: ["Internships, sports camps and event-based injury management", "Research in injury epidemiology, load monitoring and prediction", "Work with coaches, sports psychologists, orthopaedicians and nutritionists", "Readiness for high-performance centres, teams, clinics and the fitness industry"],
    kit: ["Motion analysis systems", "EMG feedback", "GPS tracking", "Cryotherapy and thermotherapy", "IASTM and cupping", "Proprioceptive and neuromuscular retraining"],
    shots: [{ id: "ringside", alt: "Two physiotherapy students attend to a kickboxer beside a competition mat", say: "Beside the mat at a WAKO India tournament" }, { id: "tournament", alt: "Students in sports kit stand on stage at an international kickboxing tournament", say: "The student team on duty" }, { id: "tournament-team", alt: "Students and officials stand together with certificates and gifts at the tournament", say: "After the last bout" }],
  },
  obstetrics: {
    slug: "obstetrics-and-gynaecology", field: "Women’s health", line: "Women’s health across the lifespan", track: "₹1,50,000 a year", still: "The female pelvis and pelvic floor",
    intro: ["Pregnancy, birth and recovery change how a body carries itself. The department prepares students to help through each stage, and with the conditions women are often told to live with.", "Clinical training is given with the Department of Obstetrics and Gynaecology at SGT Hospital: antenatal and postnatal wards, labour rooms and outpatient clinics."],
    sees: ["Prenatal discomfort", "Labour-related strain", "Diastasis recti", "Pelvic organ prolapse", "Urinary incontinence", "Pelvic floor dysfunction", "Recovery after surgery"],
    learn: [{ h: "Simulation", p: "Birthing mannequins, pelvic floor simulators and postpartum assessment models stand in for the first clinical encounters." }, { h: "Practice", p: "Rotations through maternity wards and women’s health clinics." }, { h: "Outreach", p: "Rural maternal health programmes, wellness camps and adolescent health education." }],
    aims: ["Prevention, treatment and wellness across the lifespan", "Practical skill with biofeedback units, birthing models and rehabilitation kits", "Role-play, reflective journals and interdisciplinary case conferences", "Objective structured clinical examinations and research projects"],
    kit: ["Birthing mannequins", "Pelvic floor simulators", "Biofeedback units", "Postpartum rehabilitation kits"],
    shots: [{ id: "birthing", alt: "Students and a faculty member work with a childbirth simulator draped in green", say: "Working with a childbirth simulator" }, { id: "icu-team", alt: "Three students attend to a patient simulator in a hospital bed", say: "Care after surgery, practised on a simulator" }, { id: "antenatal-camp", alt: "Students and faculty outside the health centre where the antenatal camp was held", say: "The team at the antenatal camp, December 2025" }],
  },
  community: {
    slug: "community-based-rehabilitation", field: "Community", line: "Rehabilitation beyond the hospital", track: "₹1,50,000 a year", still: "The whole body, reaching",
    intro: ["Most people who need rehabilitation do not live near a clinic. Students learn to take it to them, in rural, tribal and underserved urban areas, and to plan it with the people it is for.", "The approach is rights-based and person-centred. Public health, disability studies and policy are taught beside fieldwork."],
    sees: ["Cerebral palsy", "Post-polio paralysis", "Spinal cord injury", "Stroke", "Amputation", "Developmental delay"],
    learn: [{ h: "Go out", p: "Mobile clinics, school health programmes and disability awareness drives." }, { h: "Listen", p: "Participatory rural appraisals and health surveys, before anything is planned." }, { h: "Stay", p: "Home-based care with NGOs, panchayats and community health workers." }],
    aims: ["Disability assessment, assistive technology and functional training", "The five parts of the CBR matrix: health, education, livelihood, social inclusion and empowerment", "Leading rehabilitation projects where resources are limited", "Advocacy and policy on disability and inclusion"],
    kit: ["Mobile clinics", "Health surveys", "Assistive technology", "Home-based care"],
    shots: [{ id: "village-class", alt: "Physiotherapy students lead an exercise session with women and children in a village", say: "An exercise session in a village" }, { id: "village-hands", alt: "A therapist guides a woman through an arm exercise", say: "One to one, showing the movement" }, { id: "health-centre", alt: "Students assess patients at a primary health centre", say: "Assessment at a health centre" }],
  },
};
export const units = departments.map((d) => {
  const w = wards[d.id]!, staff = people.filter((p) => p.fields.includes(w.field));
  return { ...d, ...w, lead: people.find((p) => p.name === d.head)!, staff };
});
export type Unit = (typeof units)[number];

/** The faculty, from its profiles on sgtuniversity.ac.in/physiotherapy. `papers` is each profile's "No of Recent Publications". */
import { professor } from "./content";
type Field = "Orthopaedics" | "Sports" | "Neurology" | "Cardiopulmonary" | "Women’s health" | "Community";
export type Person = { name: string; role: string; degree: string; interests: string; fields: Field[]; papers: number; photo: string; href: string };
const p = (name: string, role: string, degree: string, interests: string, fields: Field[], papers: number, photo: string, slug: string): Person => ({ name, role, degree, interests, fields, papers, photo, href: professor(slug) });
const assistant = "Assistant Professor";
export const fields: Field[] = ["Orthopaedics", "Sports", "Neurology", "Cardiopulmonary", "Women’s health", "Community"];
export const people: Person[] = [
  p("Dr. Pooja Anand", "Professor and Dean", "Ph.D. (Sports), MSPT, BPT", "Exercise physiology, sports rehabilitation", ["Sports"], 40, "pooja-anand", "dr-pooja-anand"),
  p("Dr. Piyush Singh", "Professor and Associate Dean", "Ph.D., MPT (Sports, Orthopaedics and Manual Therapy)", "Motor control, injury prevention, wearable technology", ["Sports", "Orthopaedics"], 20, "piyush-singh", "dr-piyush-singh"),
  p("Dr. Joginder Yadav", "Director, Admissions and New Initiative", "MPT (Musculoskeletal and Sports)", "Knee rehabilitation, core stabilisation, chronic pain", ["Orthopaedics", "Sports"], 44, "joginder-yadav", "dr-joginder-yadav"),
  p("Dr. Priyanka Rishi", "Associate Professor and Head, Orthopaedics and Obs & Gynae", "Ph.D., MPT (Orthopaedics)", "Spinal health, pelvic floor, postpartum recovery", ["Orthopaedics", "Women’s health"], 40, "priyanka-rishi", "dr-priyanka-rishi"),
  p("Dr. Saurabh Kumar", "Associate Professor and Head, Neurology and Cardiopulmonary", "MPT (Neurology)", "Cerebral palsy, headache, lumbar spinal stenosis", ["Neurology", "Cardiopulmonary"], 52, "saurabh-kumar", "dr-saurabh-kumar"),
  p("Dr. Jaganjyoti Das", "Associate Professor and Head, Sports and Community Based Rehabilitation", "Ph.D., MPT (Sports)", "Electromyography, movement analysis, injury prevention", ["Sports", "Community"], 23, "jaganjyoti-das", "dr-jaganjyoti-das"),
  p("Dr. Aarti Gupta", "Associate Professor", "Ph.D., MPT, BPT", "Posture, gait, stroke and cerebral palsy rehabilitation", ["Neurology"], 17, "aarati-gupta", "dr-arti-gupta"),
  p("Dr. Pooja Bhati", assistant, "Ph.D., MPT (Sports)", "Exercise physiology, surface EMG, diabetes", ["Sports"], 49, "pooja-bhati", "dr-pooja-bhati"),
  p("Dr. Shweta Sharma", assistant, "Ph.D., MPT (Paediatrics)", "Paediatric physiotherapy, Pilates, AI and VR in rehabilitation", ["Neurology", "Women’s health"], 24, "shweta-sharma", "dr-shweta-sharma"),
  p("Dr. Renuka Jakhar", assistant, "Ph.D., MPT (Obs & Gynae)", "PCOS, dysmenorrhoea", ["Women’s health"], 6, "renuka-jakhar", "dr-renuka-jhakar"),
  p("Dr. Aakanksha Bajpai", assistant, "MPT (Cardiopulmonary), Ph.D. scholar", "Pulmonary rehabilitation, women’s health", ["Cardiopulmonary", "Women’s health"], 23, "aakanksha-bajpai1", "dr-aakanksha-bajpai"),
  p("Dr. Anushree Rai", assistant, "MPT, Ph.D. scholar", "Sacroiliac joint, posture, sleep rehabilitation", ["Orthopaedics", "Women’s health"], 20, "anushree-rai", "dr-anushree-rai"),
  p("Dr. Himanshu Gakhar", assistant, "MPT (Neurology), Ph.D. scholar", "Stroke, vestibular dysfunction, AI in rehabilitation", ["Neurology"], 14, "himanshu-gakhar", "dr-himanshu-gakhar"),
  p("Dr. Lalli Singh", assistant, "MPT (Musculoskeletal and Sports), Ph.D. scholar", "Shoulder biomechanics, soft-tissue injuries", ["Orthopaedics", "Sports"], 12, "lalli-singh", "dr-lalli-singh"),
  p("Dr. Neha Reyalch", assistant, "MPT (Cardiopulmonary), Ph.D. scholar", "Critical care, community cardiopulmonary rehabilitation", ["Cardiopulmonary", "Community"], 11, "neha-reyalch", "dr-neha-reylach"),
  p("Dr. Anjali Raghuwanshi", assistant, "MPT (Sports), Ph.D. scholar", "Reaction time, pain science, rehabilitation devices", ["Sports"], 10, "anjali", "dr-anjali"),
  p("Dr. Aditi", assistant, "MPT, Ph.D. scholar", "Virtual reality and cardiovascular rehabilitation, sleep", ["Cardiopulmonary"], 9, "aditi", "dr-aditi"),
  p("Dr. Amrita Mishra", assistant, "MPT (Musculoskeletal and Sports), Ph.D. scholar", "Rehabilitation and performance, metabolic health", ["Orthopaedics", "Sports"], 5, "amrita", "dr-amrita"),
  p("Dr. Jayantika Bhardwaj", assistant, "MPT (Musculoskeletal Sciences)", "Spine and joint disorders, virtual reality", ["Orthopaedics"], 5, "jayantika", "dr-jayantika"),
  p("Dr. Vidhya N K", assistant, "MPT, Ph.D. scholar", "Hand rehabilitation, AI in healthcare", ["Orthopaedics", "Sports"], 4, "vidhya", "dr-vidhya-nk"),
  p("Dr. Ankita Parkhe", assistant, "MPT (Neurology), Ph.D. scholar", "Parkinson’s disease, stroke, neurorobotics", ["Neurology"], 3, "ankita-parkhe", "dr-ankita-parkhe"),
  p("Dr. Vinika Chaudhary", assistant, "MPT (Neurology), Ph.D. scholar", "Cognition, transcranial electrical stimulation", ["Neurology"], 3, "vinika-chaudhary", "dr-vinika-chaudhary"),
  p("Dr. Snigdha Tiwari", assistant, "MPT (Orthopaedics), Ph.D. scholar", "Musculoskeletal care, disc prolapse", ["Orthopaedics"], 2, "snigdha", "dr-snigdha-tiwari"),
  p("Dr. Dheeraj Kumar", assistant, "MPT (Sports)", "Sports injury prevention and rehabilitation", ["Sports"], 2, "dheeraj", "dr-dheeraj"),
  p("Dr. Jagruthi", assistant, "MPT (Neurology)", "Radiculopathy, geriatric rehabilitation", ["Neurology"], 0, "jagriti", "dr-jagruthi"),
  p("Dr. Dipti Ranjan Mangaraj", "Demonstrator", "MPT (Community Rehabilitation)", "Rural communities, geriatric health", ["Community"], 1, "dipti-ranjan", "dr-dipti-ranjan-mangaraj"),
];

/**
 * News, events and student life: the 32 reports of sgtuniversity.ac.in/medical/news-and-events (read 29 Dec 2026), newest first, in the
 * faculty's own words. Titles are evened out; the reports are not, apart from slips of typing in the headings.
 *
 * `row` is the place in the row of photographs, for those that show students, workshops and training best; the others are in the list
 * beside it. Three reports have another event's photograph or heading on the official site: "From Hypothesis to Healing" shows World Mental
 * Health Day, and its own photograph stands with "From Slide to Diagnosis". Here each photograph is with its event, and the latter has none.
 */
import { stories as cmsStories } from "@/lib/cms";

export type Shot = { file: string; alt: string; poster?: boolean };
/** A line of `text` that starts with # is a heading. */
export type Story = { slug: string; title: string; date: string; row?: number; photos: Shot[]; text: string[] };

const listed: Story[] = [
  {
    slug: "mental-health-workshop-2026", title: "From Hypothesis to Healing: Translating Mental Health Data into Clinical Practice", date: "2026-12-08",
    photos: [{ file: "from-hypothesis-to-healing", alt: "A speaker at the lectern beside the panel, with the workshop’s title on the screen" }],
    text: [
      "The Department of Psychiatry, Faculty of Medical and Health Sciences, SGT University, Gurugram, organized a one-day workshop titled \"From Hypothesis to Healing: Translating Mental Health Data into Clinical Practice\" on 8th December 2026, from 9:00 AM to 4:00 PM at the Hospital Auditorium, 4th Floor, SGT Hospital. The workshop aimed to bridge the gap between mental health research and clinical practice by highlighting the importance of translating scientific evidence and mental health data into effective patient care.",
      "# Chief Guest and Resource Persons",
      "The programme was graced by Dr. Satish Khattar, President, Haryana Medical Council, Panchkula, as the Chief Guest. The distinguished resource persons included Dr. Hitesh Khurana, Professor, Department of Psychiatry, Pt. B.D. Sharma University of Health Sciences, Rohtak; Dr. Ankur Sachdeva, MD Psychiatry, ESIC Medical College & Hospital, Faridabad; and Dr. Kaptan Singh Sengar, Professor, Department of Clinical Psychology, SGT University, Gurugram.",
      "# Overview of the Workshop",
      "The sessions focused on evidence-based approaches, interpretation of mental health data, research methodologies, and their practical application in psychiatric and psychological care. The workshop provided an interactive platform for students and faculty members to exchange knowledge, discuss clinical perspectives, and understand emerging developments in mental healthcare.",
      "# Participation and Outcomes",
      "Approximately 70–80 participants, including students and faculty members, attended the programme. The workshop enriched participants' understanding of evidence-based mental healthcare and encouraged the integration of research findings into clinical decision-making for improved patient outcomes.",
      "# Conclusion",
      "Overall, the workshop successfully highlighted the importance of translating mental health research and scientific evidence into clinical practice, encouraging informed decision-making and improved patient care.",
    ],
  },
  {
    slug: "b-breast-2026-conference-workshop", title: "B-Breast 2026: a conference and workshop on breast cancer", date: "2026-11-12", row: 6,
    photos: [{ file: "a-conference-and-workshop-on-cancer-breast", alt: "Guests light the lamp at the opening of the conference" }],
    text: [
      "B-Breast 2026, a conference and workshop on Cancer Breast, was organized and hosted at SGTH by the Department of Surgery on 12 November 2026. The conference was attended by around 150 doctors and covered various aspects of breast cancer diagnosis and management.",
      "# Overview of the Conference",
      "The conference discussed early diagnosis, chemotherapy, radiotherapy and surgical management of breast cancer. Diagnostic and therapeutic procedures were demonstrated, along with hands-on training using innovative breast models prepared at SGTH. The faculty included in-house experts and invited specialists from institutes providing high-volume breast care services.",
      "Dr Rudra Acharya, Oncosurgeon and President-Elect of IASO, graced the occasion as Chief Guest, while Dr Satish Khattar attended as Guest of Honour. The event also received the support and presence of Dr Sham Singla, Dr Sansar Chand Sharma, Dr SV Arya and Dr Rana AK Singh.",
      "# Aim and Components of the Conference",
      "The conference aimed to introduce the strategic management of breast cancer and organ-conserving surgical approaches to MBBS students, MS Surgery students, residents and practicing surgeons. A hands-on workshop was conducted using innovative breast models prepared by the Departments of Surgery and Microbiology. Participants received training in ultrasound-guided biopsies from ultrasound experts and surgical procedures from breast surgeons.",
      "The contribution of the Department of Microbiology, under the leadership of Prof. Maneesha, in preparing agar breast models, and the Department of Radiology, under the leadership of Prof. Sridhar, was invaluable.",
      "# Beneficiaries",
      "The conference benefited students and faculty of SGTH, as well as practicing surgeons, by increasing awareness about breast cancer and updating their knowledge and skills in its management. The felicitation of a breast cancer survivor and her shared experience was an encouraging part of the event.",
      "# Concluding Remarks",
      "The Department of Surgery, with the support of FMHS, SGT University, plans to organize similar organ-based conferences regularly to enhance the knowledge and skills of students from SGT Medical College and other teaching institutes, as well as practicing doctors.",
    ],
  },
  {
    slug: "hiv-unmasked-2026", title: "HIV Unmasked: Breaking Stigma, Building Protocols, and Safeguarding Patients", date: "2026-10-27", row: 1,
    photos: [{ file: "hiv-2", alt: "A student in a white coat receives a certificate in front of the programme’s banner" }],
    text: [
      "The Faculty of Medicine and Health Sciences, SGT University, in collaboration with the District AIDS Control Unit, Gurugram, successfully organized a Continuing Medical Education (CME) programme titled \"HIV Unmasked: Breaking Stigma, Building Protocols, and Safeguarding Patients\" on 27th October 2026.",
      "# Organized By",
      "Central Research Laboratory, Faculty of Medicine & Health Sciences, SGT University, in collaboration with the District AIDS Control Unit, Gurugram.",
      "# Chief Guest and Guest Speaker",
      "The programme was graced by Chief Guest Dr. Monika Yadav, District AIDS Control Officer, and Dr. Arun Saini, ART In-Charge, District AIDS Control Unit, Gurugram.",
      "# Overview of the Programme",
      "The insightful sessions covered important topics related to HIV diagnosis, clinical management, prevention, counselling, and stigma reduction. An e-poster competition was also organized, providing students with an opportunity to explore contemporary issues related to AIDS through scientific creativity and communicate important health messages.",
      "# Programme Outcomes",
      "The CME was accredited with Two (2) Credit Hours by the Haryana Medical Council (HMC), promoting evidence-based practices and compassionate, stigma-free healthcare.",
      "# Conclusion",
      "Overall, the programme encouraged awareness, professional learning, and a patient-centred approach towards HIV care, emphasizing the importance of breaking stigma and safeguarding patients.",
    ],
  },
  {
    slug: "world-mental-health-day-2026", title: "World Mental Health Day 2026: lived experiences heard", date: "2026-10-10", row: 4,
    photos: [{ file: "world-mental-health-day-2026", alt: "Guests light the lamp at the opening of the programme in the hospital auditorium" }],
    text: [
      "The Department of Community Medicine, Faculty of Medical and Health Sciences (FMHS), SGT University, organized a mental health awareness programme on the occasion of World Mental Health Day 2026, in collaboration with IHBAS, New Delhi. The programme was based on the theme “Lived Experiences Heard – Real Voices, Real Change” and aimed to create awareness among faculty members, staff and students about mental health.",
      "# Introduction to the Programme",
      "The programme was coordinated by Dr Deep Priya Lall, Assistant Professor, Department of Community Medicine, FMHS. The guest speakers from IHBAS, New Delhi, included Dr Sarbjeet Khurana, Head of Department of Epidemiology; Dr Manoj Kumar, Assistant Professor, Department of Psychiatry; and Dr Ravinder Singh, Head of Department of Medical Anthropology. The speakers and participants were welcomed by Dr Sunita Vashist, Head of Department of Community Medicine. The programme began with the ceremonial lamp lighting, followed by inaugural addresses from the university dignitaries.",
      "# Objective of the Programme",
      "The programme aimed to promote awareness about mental health issues, particularly among students and academicians. It focused on understanding the factors contributing to stress, anxiety and depression, their impact on academic and work performance, and the importance of reducing stigma associated with mental health problems.",
      "# Brief Content of the Programme",
      "Dr Sarbjeet Khurana discussed the epidemiology of mental health issues, especially in academic environments, highlighting contributing factors and preventive measures through lived experiences.",
      "Dr Manoj Kumar highlighted the rising trend of depression among youth and its impact on academic and early work performance, with a focus on stress disorders, anxiety and depressive disorders.",
      "Dr Ravinder Singh discussed the stigma surrounding mental health problems, their influence on human behaviour and ways to reduce this stigma.",
      "# Conclusion",
      "The programme was attended by dignitaries, faculty members, residents, interns and MBBS students. It provided valuable insights into mental health challenges and their prevention. The session concluded with a vote of thanks by Dr Deep Priya Lall.",
    ],
  },
  {
    slug: "infectious-biological-materials-workshop-2026", title: "Hands-On Training Workshop on Handling, Packaging and Shipping Infectious Biological Materials", date: "2026-08-26",
    photos: [{ file: "hands-on-training-workshop-on-handling", alt: "The participants of the workshop together" }],
    text: [
      "The Faculty of Medicine and Health Sciences, SGT University, in collaboration with the U.S. Centers for Disease Control and Prevention (CDC), successfully organized an International Hands-On Training Workshop on “Handling, Packaging and Shipping of Infectious Biological Materials” on 26 August 2026. The workshop was graced by Chief Guest Dr. Satish Khattar, President, Haryana Medical Council, and Dr. Sansar Chand Sharma, Dean, FMHS, SGT University. Eminent experts, including Dr. Mala Chhabra, Professor, ABVIMS and Dr. RML Hospital, New Delhi, and CDC Public Health Specialists and Laboratory Advisors Dr. Mayank Dwivedi and Dr. Indranil Roy, delivered insightful sessions. The workshop was awarded 4 Credit Hours by the Haryana Medical Council (HMC).",
      "The programme focused on strengthening participants’ knowledge and practical competencies in the safe handling, classification, packaging, labelling, documentation, and transportation of infectious biological materials, with emphasis on the IATA Dangerous Goods Regulations (DGR) and CDC’s Biosafety in Microbiological and Biomedical Laboratories (BMBL) guidelines. Through expert-led sessions, demonstrations, interactive discussions, and hands-on exercises, participants gained practical insights into risk assessment, biosafety, biosecurity, and regulatory compliance. The workshop witnessed enthusiastic participation and positive feedback, serving as a valuable capacity-building initiative to promote a culture of safety, responsibility, and best practices in biomedical and laboratory settings.",
    ],
  },
  {
    slug: "cme-on-organ-donation", title: "CME: Organ Donation, Need of the Hour", date: "2026-08-12", row: 9,
    photos: [{ file: "cme-on-organ-donation-need-of-the-hour", alt: "Members of the faculty with the guest speaker" }],
    text: [
      "The Department of General Surgery organized a CME programme on “Organ Donation: Need of the Hour” on 12th August 2026, from 1:00 PM to 4:30 PM at the Hospital Auditorium, 4th Floor.",
      "The CME aimed to create awareness about organ donation, highlighting its life-saving potential and addressing common myths and misconceptions surrounding organ donation and transplantation.",
      "The session was delivered by the distinguished guest speaker, Dr. Vikas Agarwal, Senior Director – Urology, Robotics and Uro-Oncology and Head – Kidney Transplant, Max Super Speciality Hospital, Dwarka.",
      "Approximately 50–60 participants, including students, faculty members and external guests, attended the programme. The speaker shared valuable insights into the current scenario of organ donation and transplantation, emphasizing the importance of timely organ donation, advancements in transplant procedures and the need to encourage a culture of voluntary organ donation.",
      "The CME provided an excellent platform for academic interaction, knowledge enhancement and meaningful discussions. It highlighted the collective responsibility of healthcare professionals in educating society and motivating individuals to consider organ donation.",
      "The event conveyed a powerful message that organ donation is an act of kindness that can save multiple lives and bring hope to countless families.",
    ],
  },
  {
    slug: "from-slide-to-diagnosis-renal-biopsy", title: "From Slide to Diagnosis: integrating tests in renal biopsy", date: "2026-05-27",
    photos: [],
    text: [
      "A guest lecture cum workshop on \"From Slide to Diagnosis: Integrating Clinical, Morphological & Ancillary Testing in Renal Biopsy\" was organized by the Department of Pathology, FMHS, SGT University on 27 May 2026 at 09:30 AM onwards at C Block. The event was attended by all faculty members and PG students of the Department of Pathology.",
      "# Introduction to the Workshop",
      "The Guest of Honour and speaker was Dr Raman Arora, Senior Histopathologist, Medanta Hospital, Noida. The inauguration of the event was graced by the Dean, FMHS.",
      "# First Session",
      "The first session comprised Immunofluorescence and Electron Microscopy interpretation in conjunction with normal histology of the kidney and the approach to renal diseases. It was conducted at the Department of Pathology along with a histopathology slide discussion workshop. The session also included a histopathology slide seminar for PG Residents. Recent diagnostic updates, including immunohistochemistry and molecular diagnostic aspects, were highlighted.",
      "# Second Session",
      "The second session was held post lunch at the Hospital Auditorium for FMHS faculty, SRs, PG residents and UG (Pathology) students. The speaker highlighted the integration of clinical, morphological and ancillary testing in renal biopsies for improved diagnostic and therapeutic management and patient care.",
      "# Conclusion",
      "Overall, it was an enriching experience for all PG residents and faculty. Considerable interest was evoked among the audience, with excellent interaction during the question-and-answer session.",
    ],
  },
  {
    slug: "approach-to-medical-renal-biopsy-interpretation", title: "Approach to Medical Renal Biopsy Interpretation", date: "2026-04-28",
    photos: [{ file: "approach-to-medical-renal-biopsy-interpretation", alt: "The guest speaker receives a memento" }],
    text: [
      "A guest lecture cum workshop on \"Approach to Medical Renal Biopsy Interpretation: A Practical Framework for Daily Reporting\" was organized by the Department of Pathology, FMHS, SGT University on 28 April 2026 at 09:30 AM onwards at C Block. The event was attended by all faculty members and PG students of the Department of Pathology.",
      "# Introduction to the Workshop",
      "The guest speaker was Dr Raman Arora, Senior Histopathologist at Medanta Hospital, Noida. The inauguration of the event was graced by the Dean, FMHS.",
      "# Sessions and Key Highlights",
      "The workshop was conducted in two sessions. The first session covered normal histology of the kidney and the approach to renal lesions. The second session consisted of a histopathology slide seminar for PG Residents.",
      "Recent diagnostic updates were highlighted, including immunohistochemistry and molecular aspects, which are relevant to the treatment and prognosis of patients. The session lasted for three hours.",
      "# Conclusion",
      "Overall, it was an enriching experience for all PG residents and faculty members. The audience showed considerable interest and actively participated in an engaging question-and-answer session.",
    ],
  },
  {
    slug: "salivary-gland-tumors", title: "Salivary Gland Tumors: Diversity in Morphology and Diagnosis", date: "2026-01-21", row: 3,
    photos: [{ file: "salivary-gland-tumors-diversity-in-morphology", alt: "Residents and teachers follow the lecture in the seminar room" }],
    text: [
      "A guest lecture cum workshop on \"Salivary Gland Tumors: Diversity in Morphology and Diagnosis\" was organized by the Department of Pathology, FMHS, SGT University on 21 January 2026 at 09:30 AM onwards at C Block. The event was attended by all faculty members and PG students of the Department of Pathology.",
      "# Introduction to the Event",
      "The subject expert speaker, Dr Vipra Malik, is a Consultant Histopathologist at Core Diagnostics, Gurugram, Haryana. She has extensive experience in histopathology and has contributed to academic work through publications in indexed national and international journals. She was introduced to the audience by Dr Rajeev Sen, HOD, Department of Pathology, FMHS.",
      "# Objective of the Event",
      "The workshop highlighted recent diagnostic updates in accordance with current guidelines, including immunohistochemistry and molecular aspects. These topics are relevant for understanding subcellular alterations leading to disease, therapeutic implications for targeted therapy, and risk stratification and prognostic aspects of patients.",
      "# Benefit in Terms of Learning, Skills and Knowledge",
      "The workshop was conducted in three sessions. The first session comprised a seminar on interesting cases of salivary gland tumors, followed by a histopathology slide seminar for PG Residents in the second session. The session lasted for three hours.",
      "# Conclusion",
      "Overall, it was an enriching experience for all PG residents and faculty. Considerable interest was evoked among the audience, with excellent interaction during the question-and-answer sessions.",
    ],
  },
  {
    slug: "cadaveric-oath-ceremony-2026", title: "Cadaveric Oath Ceremony and guest lectures 2026", date: "2026-01-16",
    photos: [{ file: "cadaveric-oath-ceremony-cum-guest", alt: "A guest speaker receives a memento from the Department of Anatomy" }],
    text: [
      "The Department of Anatomy organized a Cadaveric Oath Ceremony-cum-Guest Lectures for MBBS First Year students on 16 January 2026. The programme commenced with a formal inauguration and lamp-lighting ceremony, followed by Saraswati Vandana presented by students.",
      "# Overview of the Programme",
      "The Dean, FMHS, emphasized the importance of professionalism and ethical medical practice. Dr. Vandana Mehta delivered an expert lecture on stress management and emotional well-being, while Prof. (Dr.) Kumar Satish Ravi highlighted the cadaver as the first and most respected teacher of anatomy.",
      "Student presentations reflected their transition from school to medical college and their initial experiences with cadaveric dissection. The programme culminated with the administration of the Cadaveric Oath, reinforcing respect, gratitude and ethical responsibility towards body donors. Mementos were presented to the guest speakers as a token of appreciation.",
      "# Programme Outcomes",
      "The programme enhanced students' awareness of ethical responsibilities, professionalism, empathy and the importance of emotional well-being. It also encouraged confidence, peer interaction and responsible learning behaviour.",
      "# Conclusion",
      "Overall, the event successfully integrated academic orientation, ethical sensitization and emotional support, laying a strong foundation for the holistic development of future medical professionals.",
    ],
  },
  {
    slug: "case-based-approach-to-bone-marrow-interpretation", title: "Case-based approach to bone marrow interpretation", date: "2025-10-08",
    photos: [{ file: "bone-marrow2", alt: "Teachers and residents in the seminar room" }, { file: "bone-marrow", alt: "Poster of the workshop", poster: true }, { file: "bone-marrow1", alt: "The guest speaker is welcomed with a plant" }, { file: "bone-marrow3", alt: "The guest speaker at the lectern" }],
    text: [
      "A Guest lecture cum workshop on ‘Case based approach to bone marrow interpretation’ was organized by the Department of Pathology, FMHS, SGT University on Monday, 6 October 25 at 09.30 am onwards at C Block, attended by all the faculty members and PG students of the ”department of Pathology.",
      "# Introduction to event",
      "The subject expert speaker, Dr. Ankita Jaiswal is a renowned expert & an accomplished gold medalist Haematopathologist with over 12 years of experience in diagnostic haematology and flow cytometry. Trained in MBBS and MD (Pathology) from BRD Medical College, Gorakhpur, with a PDCC in Haematopathology from the Indian College of Pathologists. Currently leading the Haematopathology and Flow cytometry division at Core Diagnostics-Metropolis, Gurugram with expertise in onco-haematology, bone marrow morphology, immunohistochemistry, advanced flow cytometry (including MRD), and NGS for myeloid malignancies.",
      "Passionate educator and speaker with national and international teaching experience in haematopathology through CMEs, workshops, and conferences. She is a cofounder of an online teaching platform “E- medi academy” committed in bridging the gap from bench to bedside. She has numerous publications to her credit in indexed publications.",
      "She was introduced to the audience by Dr Rajeev Sen, HOD Pathology, FMHS.",
      "Dr. Sansar Chand Sharma (Dean) and Dr. Maha Singh- AMS graced the inauguration of the event.",
      "# Objective of the event",
      "Recent diagnostic updates in accordance with current guidelines, detailed peripheral smear, bone marrow aspirate and bone marrow biopsy examination was highlighted. These have much relevance due to it’s impact on understanding the sub cellular alterations leading to disease, therapeutic implications for targeted therapy and risk stratification / prognostic aspects of the patients.",
      "# Benefit in terms of learning/skill/knowledge obtained",
      "The above was conducted in three sessions. The first session comprised seminar on interesting cases of bone marrow aspirate and biopsy followed by a second session consisted of hematopathology slide seminar for the PG Residents. The session lasted for 3 hours.",
      "Overall, it was an enriching experience for all the PG residents and faculty. Considerable interest was evoked among the audience with excellent interaction during the question and answer sessions. Some photographs of the event are placed as an enclosure.",
    ],
  },
  {
    slug: "guest-lecture-cum-workshop-on-poutporri-of-interesting-cases", title: "Guest lecture and workshop: a potpourri of interesting cases", date: "2025-10-01",
    photos: [{ file: "poutporri1", alt: "The guest speaker receives a memento" }, { file: "poutporri", alt: "Poster of the workshop", poster: true }],
    text: [
      "A Guest lecture cum workshop on ‘Poutporri of interesting cases’ was organized by the Department of Pathology, FMHS, SGT University on Friday, 26 September 25 at 09.30 am onwards at C Block, attended by all the faculty members and PG students of the Department of Pathology.",
      "# Introduction to event",
      "The subject expert speaker, Dr. Nalini Bansal Gupta is a renowned expert in pathology with over 18 years of experience in histopathology. She's a gold medalist in MD Pathology and has received the UICC Technical Fellowship at Queen Elizabeth Hospital Birmingham University. Dr. Gupta has published numerous papers and is an associate editorial board member of the Indian Journal of Pathology and Microbiology. She was introduced to the audience by Dr Rajeev Sen, HOD Pathology, FMHS.",
      "Dr. Sansar Chand Sharma (Dean), Dr. PK Sharma- Medical suprident and Dr. MahaSingh- AMS graced the inauguration of the event.",
      "# Objective of the event",
      "Recent diagnostic updates in accordance with current guidelines, immunohistochemistry and molecular aspects was highlighted. These have much relevance due to it’s impact on understanding the sub cellular alterations leading to disease, therapeutic implications for targeted therapy and risk stratification / prognostic aspects of the patients.",
      "# Benefit in terms of learning/skill/knowledge obtained",
      "The above was conducted in three sessions. The first session comprised seminar on interesting cases of Gastric biopsy followed by a second session consisted of histopathology slide seminar for the PG Residents. The session lasted for 3 hours.",
      "Overall, it was an enriching experience for all the PG residents and faculty. Considerable interest was evoked among the audience with excellent interaction during the question and answer sessions. Some photographs of the event are placed as an enclosure.",
    ],
  },
  {
    slug: "teachers-day-celebration-at-the-department-of-pediatrics-fmhs-sgt-hospital-5th-september-2025", title: "Teachers’ Day in the Department of Pediatrics", date: "2025-09-05", row: 5,
    photos: [{ file: "pediatrics-event-0509", alt: "The teachers and residents of Pediatrics together on the ward" }],
    text: [
      "Teachers’ Day was celebrated with great enthusiasm in the Department of Pediatrics, FMHS, SGT Hospital on 5th September 2025 from 3:00 PM to 4:00 PM at the Seminar Room, Room No. 212, 2nd Floor, Pediatrics Department. The program began with cake cutting by the postgraduate students along with the faculty members, marking the start of the celebration. The PG students showcased their talents through various activities including songs, and other performances, while also expressing their heartfelt gratitude and admiration towards their teachers. In return, the faculty members motivated the students with words of encouragement and blessed them for their bright future.",
    ],
  },
  {
    slug: "guest-lecture-on-world-breastfeeding-week", title: "Guest lecture for World Breastfeeding Week", date: "2025-08-02", row: 7,
    photos: [{ file: "brestfeeding-lecture", alt: "Doctors, residents and nursing staff after the lecture" }, { file: "brestfeeding-lecture1", alt: "A speaker at the lectern" }, { file: "brestfeeding-lecture2", alt: "A speaker at the lectern" }, { file: "brestfeeding-lecture3", alt: "A member of the staff receives a plant" }],
    text: [
      "# Introduction",
      "World Breastfeeding Week is celebrated every year from 1st to 7th August to raise awareness about the importance of breastfeeding and to encourage efforts in supporting it globally. The Department of Pediatrics organized a series of activities on 1st August 2025 under the theme \"Prioritise Breastfeeding: Create Sustainable Support Systems.\" The event included expert talks, interactive sessions, and creative activities, aimed at sensitizing healthcare providers and the community on the role they play in promoting and sustaining breastfeeding practices.",
      "# Objective of the event",
      "To highlight the importance of breastfeeding for both mother and child.",
      "To educate healthcare professionals on how to support breastfeeding within health systems.",
      "To raise awareness about family, workplace, and community-based support.",
      "To provide practical guidance on implementing breastfeeding-friendly policies.",
      "To engage nursing staff through a creative Rangoli competition that reflects breastfeeding awareness.",
      "# Brief content of lecture",
      "The Department of Pediatrics, Faculty of Medical and Health Sciences (FMHS), SGT University, organized a Guest Lecture as part of the World Breastfeeding Week 2025 observance, held from 1st to 7th August 2025. This global health initiative, supported by the World Health Organization (WHO), emphasizes the importance of breastfeeding for the health and well-being of both infants and mothers.",
      "The theme for this year, “Prioritise Breastfeeding: Create Sustainable Support Systems,” highlights the need to establish long-term, multi-sectoral support for breastfeeding at all levels—including families, communities, workplaces, and health systems.",
      "To mark the occasion, a series of academic lectures were conducted on 1st August 2025 at the Hospital Auditorium. Eminent speakers from the field of Pediatrics and Neonatology shared their insights on creating a breastfeeding-friendly environment and addressing the challenges faced by breastfeeding mothers, especially in the workplace.",
      "The event was held under the leadership of Dr. Dheeraj Bahl, Professor & Head, Department of Pediatrics (Organizing Chairperson), with coordination by Dr. Payal. All aspects of the program were conducted with great enthusiasm and commitment, resulting in a highly successful session with maximum participation from all registered delegates.",
    ],
  },
  {
    slug: "pediatric-gastrocon-2024", title: "Pediatric Gastrocon 2024", date: "2024-11-08", row: 11,
    photos: [{ file: "gastrocon", alt: "Teachers, residents and students on the stage of the auditorium" }, { file: "gastrocon1", alt: "Another photograph from the event" }, { file: "gastrocon2", alt: "Another photograph from the event" }, { file: "gastrocon3", alt: "Another photograph from the event" }],
    text: [
      "# Introduction",
      "Welcome to Pediatric Gastrocon - 2024, a premier Continuing Medical Education (CME) event dedicated to advancing knowledge in pediatric gastroenterology. This event brings together experts, clinicians, and researchers to explore cutting-edge developments, treatment strategies, and innovations in the field. Participants will engage in interactive sessions, case discussions, and workshops, focusing on topics such as gastrointestinal disorders, nutrition, and liver diseases in children. Join us for a collaborative and enriching experience aimed at enhancing clinical skills and improving patient outcomes.",
      "# Objective of the event",
      "The objective of Pediatric Gastrocon - 2024 is to provide healthcare professionals with the latest insights and advancements in pediatric gastroenterology. The event aims to enhance participants' clinical skills by focusing on current trends, diagnostic challenges, and treatment options for gastrointestinal, liver, and nutritional disorders in children. Through expert-led lectures, interactive case discussions, and hands-on workshops, the CME seeks to promote improved patient care and foster collaboration among pediatric specialists.",
      "# Brief content of lecture",
      "In continuation with its pursuit of academic excellence, the Department of Pediatrics, FMHS, SGT University, under the able guidance of Dr. Pankaj Abrol, Professor & Head and Organizing Chairperson, along with Organizing Secretary, Dr. Bishnupriya Sahoo, conducted a CME titled “Pediatric Gastrocon - 2024” on 23rd October 2024 in the SGT Hospital Auditorium. This multispecialty CME covered various topics across pediatric super specialties such as gastroenterology, infections, neonatology, and intensive care.",
      "Distinguished speakers from prestigious institutions, including Sir Ganga Ram Hospital, New Delhi, Artemis Hospital, Gurugram, Amrita Hospital, Faridabad, Indraprastha Apollo Hospitals, New Delhi, Institute of Liver and Biliary Sciences, New Delhi, Chacha Nehru Bal Chikitsalaya, New Delhi, and SGT Medical College*, delivered insightful talks.",
      "The event registered 186 delegates from across Delhi, Gurgaon, PGIMS Rohtak, and other parts of Haryana. It was a highly interactive CME, where international-caliber experts engaged freely with postgraduate students and delegates. Such academic activities significantly enhance the exposure of postgraduate students, boosting their confidence and decision-making skills, which in turn contributes to improved patient care. The event was accredited with 4 Credit Hours by the Haryana Medical Council (Letter No. HMC/2024/3862, dated 07.10.2024).",
    ],
  },
  {
    slug: "cme-on-pediatric-criticare-2024", title: "CME: Pediatric Criticare 2024", date: "2024-10-11",
    photos: [{ file: "pediatric-criticare", alt: "A resident speaks at the lectern" }, { file: "pediatric-criticare1", alt: "The participants of the CME together" }, { file: "pediatric-criticare2", alt: "Another photograph from the event" }, { file: "pediatric-criticare3", alt: "Another photograph from the event" }],
    text: [
      "# Introduction",
      "The \"Pediatric Criticare - 2024\" CME event was designed to enhance the expertise of healthcare professionals in managing critically ill children. The event focused on the latest advancements, clinical protocols, and technologies in pediatric critical care. Through expert lectures, case discussions, and interactive workshops, the CME aimed to equip the participants with cutting-edge knowledge and practical skills to improve outcomes in pediatric intensive care units (PICUs). The program emphasized a multidisciplinary approach, fostering collaboration among pediatricians, intensivists, and nurses to address the complex challenges in pediatric critical care.",
      "# Objective of the event",
      "The objective of the \"Pediatric Criticare - 2024\" CME is to update healthcare professionals on the latest advancements and best practices in pediatric critical care. The event aims to improve clinical skills, promote a multidisciplinary approach, and enhance patient outcomes by providing evidence-based strategies for managing critically ill children in pediatric intensive care units (PICUs).",
      "# Brief content of lecture",
      "In continuation with its pursuit for academic excellence, Department of Pediatrics, FMHS, SGT University, under able guidance of Dr. Pankaj Abrol as Professor & Head and Organizing Chairperson for the event along with Organizing Secretary, Dr. Nidhi Bedi of SGT University, conducted a CME “PEDIATRIC CRITICARE- 2024” on 08.10.2024 in SGT Hospital Auditorium. It was a multispecialty CME covering varied topics in different pediatric super specialties like Hematology oncology, Neurology, Cardiology, Infections, Neonatology, and Intensive care. Distinguished speakers, who had come from Motherhood Women & Children Hospital, Gurugram, Fortis Hospital, Gurugram, Sir Ganga Ram Hospital, New Delhi, Artemis Hospital, Gurugram and SGT Medical College itself delivered excellent talks. One hundred and seventy nine delegates were registered, who had come from Delhi, Gurgaon, PGIMS Rohtak and other parts of Haryana.It was quite an interactive CME as experts of international caliber interacted freely with postgraduate students and the delegates. Such academic activities with the experts having international level experience go a long way in giving excellent exposure to the postgraduate students, boosting their self-confidence and ability to take decisions, ultimately contributing to improvement in the patient care. Haryana Medical Council had accredited 4 Credit Hours vide its letter no. HMC/2024/3864, dated 07.10.2024.>",
    ],
  },
  {
    slug: "lung-tumours", title: "Lung tumours: brief overview and slide-based discussion", date: "2024-04-27",
    photos: [{ file: "lung-tumors1", alt: "Poster of the workshop", poster: true }, { file: "lung-tumors2", alt: "Another photograph from the event" }, { file: "lung-tumors3", alt: "Another photograph from the event" }, { file: "lung-tumors4", alt: "Another photograph from the event" }],
    text: [
      "Guest lecture and Hands on workshop on advances in immunohistochemistry and molecular biomarkers for precision diagnosis of lung tumours and slide based discussion was organized by Association of Pathology of FMHS on 1st April 2024, 09.30 am onwards. The same was attended by all the faculty members, PG students and technicians from Department of Pathology.",
      "The workshop was conducted in three parts. First part was devoted to the recent updates in lung pathology. The second part consisted of the applications of immunohistochemistry and molecular techniques in the diagnosis, treatment and prognostications of lung tumours. Finally, the speaker conducted a slide seminar demonstrating interesting cases of lung tumours. The session lasted for over 3 hrs. Overall it was an enriching session for the entire staff and students. It evoked much interest among the audience.",
    ],
  },
  {
    slug: "cme-on-neonatal-resuscitation-program", title: "CME: Neonatal Resuscitation Program", date: "2024-04-02", row: 2,
    photos: [{ file: "neonatal1", alt: "Participants practise resuscitation on a newborn manikin" }, { file: "neonatal", alt: "The instructors and participants of the programme" }, { file: "neonatal2", alt: "All participants in the auditorium" }, { file: "neonatal3", alt: "Doctors work around a newborn manikin at the training table" }],
    text: [
      "# Introduction",
      "NRP stands for \"Neonatal Resuscitation Program.\" It's an educational program aimed at healthcare professionals involved in the delivery and care of newborns. The program teaches essential resuscitation skills and guidelines for managing newborns in distress or requiring resuscitation at birth. It covers various scenarios such as meconium aspiration, birth depression, and more, emphasizing prompt and effective interventions to improve outcomes for newborns.",
      "# Objective of the event",
      "The primary objective of an NRP event is to equip healthcare professionals with the knowledge and skills necessary to effectively resuscitate and stabilize newborns who require assistance at birth. This includes understanding the steps of neonatal resuscitation, recognizing the signs of newborn distress, and implementing appropriate interventions in a timely manner to improve outcomes and reduce morbidity and mortality rates among newborns.",
      "# Brief content of lecture",
      "The Department of Pediatrics, FMHS SGT University conducted an Advanced NRP (Neonatal Resuscitation Program) workshop on 31.3.2024 (Sunday) in SGT Medical College Hospital & Research Institute under the aegis of IAP (Indian Academy of Pediatrics). This was a full day hands-on, skill-based workshop for teaching neonatal resuscitation to all those who are involved in neonatal care. This workshop was held in Gurugram for the first time. Skills with the latest concepts were imparted to 42 participants (doctors and nurses) from SGT University and different corporate hospitals of Delhi NCR and other states.",
    ],
  },
  {
    slug: "histomorphological-spectrum-of-breast-lesions", title: "Histomorphological Spectrum of Breast Lesions", date: "2024-03-03",
    photos: [{ file: "breast-lesions", alt: "Poster of the workshop", poster: true }],
    text: [
      "A Guest lecture cum workshop on Histomorphological Spectrum of Breast Lesions was organized by the Department of Pathology, FMHS, SGT University on Saturday, 02 March 24 at 09.300 am onwards at C Block, attended by all the faculty members and PG students of the Department of Pathology. The Guest speaker was Dr Nisha Marwaha, Sr Professor of Pathology, PGIMS, Rohtak. The inauguration of the event was graced by Dr Sham Singla.",
      "The above was conducted in three sessions. The first session comprised normal histology of the breast and approach to Breast lesions. The second session consisted of histopathology slide seminar for the PG Residents. The third session was a detailed discussion on the viewed slides. Recent diagnostic updates in accordance with current WHO classification were highlighted, which included immunohistochemistry and molecular aspects, which bear relevance due to impact on treatment and prognosis of the patients. The session lasted for 3 hours.",
      "Overall, it was an enriching experience for all the PG residents and faculty. Considerable interest was evoked among the audience with excellent interaction during the question and answer sessions. Some photographs of the event are placed as enclosure.",
    ],
  },
  {
    slug: "CME-on-Human-papilloma-virus-infection-&-prevention-through-HPV-vaccine", title: "CME: human papilloma virus and prevention through the HPV vaccine", date: "2024-02-29",
    photos: [{ file: "human-papilloma-virus-infection", alt: "Poster of the workshop", poster: true }, { file: "human-papilloma-virus-infection-1", alt: "Students follow the lecture in the auditorium" }, { file: "human-papilloma-virus-infection-2", alt: "The guest speaker receives a plant" }, { file: "human-papilloma-virus-infection-3", alt: "Teachers and guests light the lamp at the opening" }],
    text: [
      "A CME on “Human papilloma virus infection & prevention through HPV vaccine” was organized by Department of Microbiology, FMHS, SGT University on 29 th February 2024. Dr. Om Prakash (OP) is a public health professional currently working as a Country Advisor-India, American Cancer Society was the guest speaker. Dr. Rajeev Sen, HOD Pathology; Dr Jasveer Malik, HOD Community medicine; Dr Wadhva, HOD Obstetrics & Gynecology; Dr Bhattacharya, Emeritus professor Obstetrics & Gynecology; many other faculty members of SGT medical college & hospital graced the event.",
      "The speaker explained about the infections cause by HPV virus, its global burden and recent diagnostic methods including research data. The topic garnered significant attention and lively interactions with the participants. The guest lecture ended with a happy note of thanks by Dr. Manisha Khandait, Prof. & Head, Dept. of Microbiology, FMHS.",
      "Nearly 200 participants including faculty members, postgraduate and undergraduate students from all the departments attended the session. Interactive session was also kept so that the audience could get their doubts clear from the experts. All the aspects of the Program were covered ardently & enthusiastically. The CME was a successful event with maximum participation from the faculty members and medical undergraduate and postgraduate students.",
    ],
  },
  {
    slug: "pediatric-neuroradiology", title: "Pediatric Neuroradiology", date: "2024-01-30",
    photos: [{ file: "neuroradiology4", alt: "A guest lights the lamp" }, { file: "neuroradiology", alt: "Poster of the workshop", poster: true }, { file: "neuroradiology6", alt: "Another photograph from the event" }, { file: "neuroradiology5", alt: "Another photograph from the event" }],
    text: [
      "# Introduction",
      "Pediatric Neuroradiology consultation is required in many patients of pediatric and most of the pediatricians are not conversant with this Super specialty.",
      "# Objective of the event",
      "This Workshop is aimed to create awareness about Pediatric Neuroradiology Super specialty among young budding doctors. Renowned speaker delivered lectures on various subtopics related to Pediatric Neuroradiology. All young & dynamic doctors were encouraged to attend the same and enlighten their knowledge.",
      "# Brief content of lecture",
      "The Department of Pediatrics, FMHS SGT University conducted a Workshop on Pediatric Neuroradiology in the Hospital Auditorium on the 4th Floor on 30.1.2024. The agenda of the workshop was to create awareness about the new guidelines and knowledge about Pediatric Neuroradiology in children among young doctors & healthcare workers. Renowned speaker Dr. Rachna Sehgal M.D (Pediatrics), DNB, D.M (Pediatric Neurology) Professor and Incharge Pediatric Neurology Division and Child Development Centre, Department of Pediatric VMMC & Safdarjung Hospital, New Delhi, India, delivered lectures on various sub-topics related to Pediatrics Neuroradiology.",
      "Organizing Chairperson, Dr. Pankaj Abrol Professor & Head, Department of Pediatrics invited all the faculty members and PG students from Pediatrics, General Medicine & Radiology departments along with PG students of SGT Medical College to ensure maximum participation of related medical staff & dissemination of the knowledge amongst them.",
      "Our eminent speaker Dr. Rachna Sehgal M.D (Pediatrics), DNB, D.M (Pediatric Neurology) Professor and Incharge Pediatric Neurology Division and Child Development Centre, Department of Pediatrics VMMC & Safdarjung Hospital, New Delhi, India, enlightened the audience with his interesting and informative session.",
      "All the aspects of the Program were covered ardently & enthusiastically.",
      "This Workshop was a successful event with maximum participation from all the registered delegates.",
    ],
  },
  {
    slug: "management-of-asphyxiated-newborn", title: "Management of Asphyxiated Newborn", date: "2024-01-15",
    photos: [{ file: "newborn", alt: "The guest speaker receives a memento" }, { file: "newborn1", alt: "The guest speaker receives a memento" }, { file: "newborn2", alt: "The participants together in the auditorium" }, { file: "newborn3", alt: "The guest speaker at the lectern" }],
    text: [
      "# Introduction",
      "New 21-bedded Neonatal Intensive Care Unit (NICU) has been created in the department of Paediatrics. It was inaugurated today by Dr Sanjay Wazir, Director Neonatology Motherhood Hospital Gurgaon.",
      "# Objective of the event",
      "Objective of today’s celebration was inauguration of a new 21-bedded Neonatal Intensive Care Unit (NICU). Earlier there was only an 8-bedded NICU in the department of Paediatrics, which was proving insufficient for the number of deliveries we have in our SGT Hospital. A dire need was felt to expand the neonatal services in the hospital, hence the present NICU has been upgraded to 21-bedded NICU. Additional new equipment like ventilators, radiant warmers, monitors, phototherapy units have been purchased. This upgrade will help us in improving neonatal care and, reducing neonatal mortality and morbidity. Inauguration was followed by a guest lecture on the topic ‘Management of asphyxiated newborn’ by a distinguished neonatologist Dr Sanjay Wazir.",
      "# Brief content of lecture",
      "Dr Sanjay Wazir delivered a talk on the topic ‘Management of asphyxiated newborn.’ He discussed definition, staging, pathophysiology and management of an asphyxiated newborn. He discussed early intervention strategies and latest modalities of management including ‘Therapeutic hypothermia’ which we are eager to start in our NICU. After all, our aim in SGT hospital is to improve patient care and upgrade the department academically.",
    ],
  },
  {
    slug: "approach-to-diagnosis-of-glial-neoplasms", title: "Approach to Diagnosis of Glial Neoplasms", date: "2023-12-10", row: 8,
    photos: [{ file: "glial-neoplasms1", alt: "Residents follow the lecture" }, { file: "glial-neoplasms", alt: "Poster of the workshop", poster: true }, { file: "glial-neoplasms2", alt: "Another photograph from the event" }, { file: "glial-neoplasms3", alt: "Another photograph from the event" }],
    text: [
      "A Guest lecture cum workshop on Approach to glial neoplasms was organized by the Department of Pathology, FMHS, SGT University on Friday, 08 Dec 23, 0930 h onwards at C Block, attended by all the faculty members and PG students of the Department of Pathology. The Guest speaker was by Brig (Dr) KR Rathi, Professor of Pathology, Al Falah Medical College, Faridabad. The inauguration of the event was graced by Dr Sham Singla.",
      "The above was conducted in three sessions. The first session comprised normal anatomy and histology of the brain and recent updates in diffuse adult brain tumours. The second session consisted of the tumours of Paediatric age group and other neoplasms involving the brain. Recent diagnostic updates in accordance with WHO 2021 were highlighted, which primarily included molecular diagnostic aspects, which are relevant as it impacts treatment and prognosis of the patients. The third session comprised a Histopathology slide seminar demonstrating diagnostic challenges in interpretation of such tumours. The session lasted for nearly 4 hours.",
      "Overall, it was an enriching experience for all the PG residents and faculty. Considerable interest was evoked among the audience with excellent interaction during the question and answer sessions. Some photographs of the event are placed as enclosure.",
    ],
  },
  {
    slug: "total-parenteral-nutrition-in-newborn", title: "Total parenteral nutrition in the newborn", date: "2023-11-30",
    photos: [{ file: "nutrition-newborn", alt: "The guest speaker receives a plant" }, { file: "nutrition-newborn1", alt: "The guest speaker at the lectern" }, { file: "nutrition-newborn2", alt: "Another photograph from the event" }, { file: "nutrition-newborn3", alt: "Another photograph from the event" }],
    text: [
      "The Department of Pediatrics, FMHS SGT University conducted a Workshop on ‘Total parenteral nutrition in newborn’ in the Hospital Auditorium 4th Floor on 29.11.2023. The agenda of the workshop was to create awareness about the new guidelines about Total parenteral nutrition in newborn babies among young doctors & healthcare workers. Renowned speaker Dr. Pankaj Garg, Senior Consultant Department of Neonatology, Sir Ganga Ram Hospital, New Delhi, India, delivered lectures on various sub topics related to Total parenteral nutrition in newborn.",
      "Organizing Chairperson, Dr. Pankaj Abrol Professor & Head, Department of Pediatrics invited all the faculty members and PG students from Pediatrics, General Medicine, Ophthalmology, ENT, General Surgery, Pulmonary Medicine, Orthopedic, Pathology & Obstetrics & Gynecology departments of SGT Medical College to ensure maximum participation of related medical staff & dissemination of the knowledge amongst them. Some local pediatricians of Gurugram were also invited.",
      "Our eminent speaker Dr. Pankaj Garg, Senior Consultant Department of Neonatology, Sir Ganga Ram Hospital, New Delhi, India, enlightened the audience with her interesting and informative session.",
      "All the aspects of the Program were covered ardently & enthusiastically.",
      "This Workshop was a successful event with maximum participation from all the registered delegates.",
    ],
  },
  {
    slug: "understanding-and-practice-of-clinical-governance", title: "Understanding and practice of clinical governance", date: "2023-10-20", row: 12,
    photos: [{ file: "clinical1", alt: "Residents, students and teachers with the guest speaker" }, { file: "clinical2", alt: "The guest speaker at the lectern" }, { file: "clinical3", alt: "Another photograph from the event" }, { file: "clinical4", alt: "Another photograph from the event" }],
    text: [
      "A guest lecture was organised on 19 th Oct. 2023 by the Department of Pulmonary Medicine on “Understanding and Practice of Clinical Governance”. The session was very interactive and informative. The representer was Dr. AB Mathur MBBS, MS, MCh (Paediatric Surgery, AIIMS), FRCS (England) FRCS (Glasgow), FEBPS, FRCS (Paediatric Surgery) Consultant Paediatric Surgeon and Paediatric Urologist Norfolk and Norwich University Hospitals Foundation Trust NHS Service Director Paediatric Surgery Associate Professor in Paediatrics at St George’s School of Medicine, Granada. The topic was quite interesting so more than 100 students and faculty members attended the talk. Many more could have benefited from it.",
    ],
  },
  {
    slug: "swachhata-pakhwada-swachhata-hi-seva-shs-2023", title: "Swachhata Pakhwada: Swachhata Hi Seva 2023", date: "2023-10-03", row: 10,
    photos: [{ file: "swachhta1", alt: "Students, teachers and villagers with banners in front of the village hall of Kaliawas" }, { file: "swachhta2", alt: "Another photograph from the event" }, { file: "swachhta3", alt: "Another photograph from the event" }, { file: "swachhta4", alt: "Another photograph from the event" }],
    text: [
      "The successful Swachhata Pakhwara event was held in Kaliawas Village, Block FarrukhNagar, Gurugram, in collaboration with SGT Medical College Budhera, Gurugram on October 1, 2023 as per NMC directives. Dr. S.P.S Kochar, Dean, Faculty of Medicine & Health Sciences, SGT University, Budhera, Gurugram and Dr. N.K. Aggarwal, Additional Dean, Faculty of Medicine & Health Sciences, SGT University, Budhera, Gurugram, played important roles in overseeing the event, and Dr. Jagbir Singh Malik, along with faculty members, students, and Mr. Anshu Ghosh and his housekeeping team, ensured its successful organization.",
      "The participation of Village Kaliawas Sarpanch Smt. Kamlesh Devi and other panchayat members, as well as the involvement of the public in the sanitation drive from 10 am to 11 am, is commendable. Providing transport and refreshments to participants is a thoughtful gesture.",
      "It’s also great that the event was documented through photography and videography, ensuring a record of the community’s participation. Overall, it sounds like a very successful and well-organized event that promoted cleanliness and community involvement.",
    ],
  },
  {
    slug: "target-oriented-study-method-preparation-for-professional-examination", title: "Target-oriented study: preparing for the professional examination", date: "2023-08-03",
    photos: [{ file: "target", alt: "Teachers and students of the session with their books" }],
    text: [
      "Education is for student’s learning. Building concepts is a part of it. In today’s era emphasis is not only on knowledge but also skills, attitudes, values and responsiveness. Alterations in curriculum and examinations to improve the standards and professionalism have been seen in recent times. The preparation for these should well aligned with the goals. To set a target and to ensure to achieve it by the end of day is an effective method to get the desired results. This method of learning is known as The target oriented study method which has proven to be an additive advantage for student’s benefit. The talk for today by our esteemed and renowned guest Dr. Yogesh Sontakke, (Add. Professor, department of anatomy JIPMR, Puducherry) will provide a guideline to the students to better prepare & perform in their examination. This will help to correlate the theoretical knowledge with practical aspects in the case based scenario. It will also be beneficial for the students to enhance their clinical practice. This method of studying creates an effective learning environment & improves memorization to perform better in their assessment. It acts like a tool to bring self-discipline and consistency in studies with an orientation towards professional examinations. It helps the students in facing the challenges and making them a good learner, organizer and an achiever of their goals.",
    ],
  },
  {
    slug: "hands-on-workshop-laryngectomies-on-goats-larynx", title: "Hands-on workshop: laryngectomies on a goat’s larynx", date: "2023-08-03",
    photos: [{ file: "laryngectomies", alt: "Poster of the workshop", poster: true }],
    text: [
      "# Introduction",
      "As per vision of Honorable Chairman, Sh. Manmohan Singh Chawla ji to upgrade the skills of residents and faculty, Department of ENT organized Hands on Workshop –“Laryngectomies on Goat’s Larynx Hands on Training” Dr Bhushan Kathuria is an expert on the subject with over 09 years of experience on the field.",
      "# Objective of the workshop",
      "This hands on workshop aimed at upgrading the skills of residents and faculty of ENT Department in better understanding the anatomy of larynx and indications and various techniques of Laryngectomy. Brief content of Workshop:After a brief inauguration by the FMHS HOD ENT-Dr. Vikas Kakkar. Dr Bhushan Kathuria delivered lectureon Laryngectomies– indications and various techniques.",
      "The session was graced by the attendance of a renowned ENT surgeon from Rohtak, Dr Sunil Munjal. The presentation was followed by hands on demonstrationof dissection on goat’s larynx, regarding various approaches in laryngectomy followed by interactive hands on physical training by post graduates and Junior faculty of ENT Department. Senior residents of PGIMS Rohtak also participated in the hands on workshop.",
    ],
  },
  {
    slug: "sgteanatcon-2023-on-significance-of-applied-anatomy-incbme", title: "SGTeAnatCON 2023: the significance of applied anatomy in CBME", date: "2023-08-03",
    photos: [{ file: "sgteanatcon", alt: "Members of the Department of Anatomy with a guest" }],
    text: [
      "The Department of Anatomy Faculty of Medicine and Health Sciences SGT University organized the first virtual annual anatomy conference SGTeAnatCON-2023 on 5th and 6th April 2023",
      "GMER-2019 laid the foundation of Competency Based Medical education introducing an integrated and skill oriented curriculum. There is a paradigm shift from theoretical to application based syllabus with a sole intent to create competent Indian Medical Graduate. In the contemporary medical practice it becomes imperative that the cognitive knowledge gained in basic sciences can be applied in clinics. Early clinical exposure forms the fundament for clinical practice, especially in Surgery and its allied branches eg neuroanatomy forms the basis of neurosurgery etc.",
      "There are several branches in Anatomy and each has its own specific contribution in the field of medicine. The applied aspects of each subdivision of anatomy forms the keystone to diagnostic and therapeutic procedures in respective clinical cases and hence the genesis of our theme “Significance of Applied Anatomy in CBME.”",
    ],
  },
  {
    slug: "cme-recent-advances-in-laboratory-diagnosis-of-sepsis", title: "CME: recent advances in the laboratory diagnosis of sepsis", date: "2023-08-03",
    photos: [{ file: "cme", alt: "The guest speaker receives a plant" }],
    text: [
      "This CME aimed to create awareness about the importance of early diagnosis of sepsis among the faculty members and young budding doctors. Renowned speaker delivered the lecture on various subtopics related to “Sepsis”: its magnitude of problem, need for early diagnosis, epidemiology and various diagnostic options available for its diagnosis. All young & dynamic doctors were encouraged to attend the same and enlighten their knowledge.",
      "Dr. Ashok Rattan, Chairman, Medical Committee and Quality of Redcliffe Laboratories was the guest speaker. The speaker explained about the SEPSIS- a condition of life-threatening organ dysfunction, its global burden and recent diagnostic methods including research data. The topic garnered significant attention and lively interactions with the participants.",
      "Nearly 200 participants including faculty members, postgraduate and undergraduate students from all the departments attended the session. Interactive session was also kept so that the audience could get their doubts clear from the experts. All the aspects of the Program were covered ardently & enthusiastically. The CME was a successful event with maximum participation from the faculty members and medical undergraduate and postgraduate students.",
    ],
  },
  {
    slug: "hla-from-basics-to-applications-in-medicine", title: "HLA, from basics to applications in medicine", date: "2023-05-16",
    photos: [{ file: "hla1", alt: "Residents follow the workshop" }, { file: "hla", alt: "The guest speaker receives a memento" }, { file: "hla2", alt: "Another photograph from the event" }, { file: "hla3", alt: "Another photograph from the event" }],
    text: [
      "Hands on workshop on HLA from Basics to applications in medicine was organized by Association of Pathology of FMHS on 16th May,1000 hr onwards. The Hands on Workshop was attended by all the faculty members, PG students and students from the department of Pathology and Microbiology. The seminar was conducted by Dr MN Mishra MD (Path) ESHI Diploma FRCP (H&I) Consultant & In-charge HLA & transplant immunology laboratory Path kind laboratory NRL Gurugram. The workshop was graced by Dr Reena Nayyar (Executive Director), Dr SPS Kochar (Dean FMHS), and all HODs from FMHS.",
      "The workshop was conducted in three parts. The first part was devoted to the basics of HLA & HLA typing. The second part consisted of the application of HLA typing in diagnosis of various diseases and therapeutics. Finally, the speaker demonstrated the various equipment which are used in a modern HLA Laboratory. The session lasted for over 2 hrs. It evoked considerable interest among the audience.",
    ],
  },
  {
    slug: "integrative-wellness-science-and-practice-seminar", title: "Integrative wellness: science and practice", date: "2023-04-17",
    photos: [{ file: "seminar", alt: "The guest speaker receives a memento" }, { file: "seminar1", alt: "The guest speaker at the lectern" }, { file: "seminar2", alt: "Another photograph from the event" }, { file: "seminar3", alt: "Another photograph from the event" }],
    text: [
      "Integrative wellness science and practice seminar “was organized by Association of Pathology of FMHS on 17th April,1000hr onwards. The seminar was attended by all the faculty members, PG students and students from department of pathology, Faculty of Naturopathy, and yogic sciences (FNYS) and Indian medical system. The seminar was conducted by Dr Sushil K Sharma, Glen Burnie MD, MRCP, FACC, PCRM, ASPC, Ex president Maryland Heart Association and currently programme director IWS Integrative Wellness Science and Practice Rama Krishna Mission Haridwar. The workshop was graced by Dr Shyam Singla (Advisor to SGT University), Dr Reena Nayyar (Executive Director), Dr SPS Kochar (Dean FMHS), and all HODs from FMHS.",
      "He emphasized that lifestyle disorders are increasing and will assume epidemic proportions in near future, requiring significant National and individual resources for their management. Whereas presently the trend is to manage the abnormal recording of various tests, the emphasis should be ingraining the concept of integrative wellness in the lifestyle to comprehensively treat these diseases. The concept of integrative wellness combines dietary modifications, exercises, particularly yoga, meditation, stress management and health education.",
      "The session lasted for over 2 hrs. It evoked considerable interest among the audience. The Dean of FNYS showed interest in collaboration with Ramakrishna mission Ashram located at Haridwar in future.",
    ],
  },
];
/** With the words and photos of the CMS, where it has them. */
export const stories: Story[] = cmsStories("medicine", listed, (s) => s.slug, (s, own) => ({
  ...own, slug: own?.slug ?? s.name, title: s.title, date: s.date, text: s.parts.flatMap((p) => p.li ?? [p.h ? `# ${p.h}` : p.p!]),
  photos: s.files((own?.photos ?? []).map((p) => p.file)).map((file, i) => ({ ...own?.photos.find((p) => p.file === file), file, alt: s.photos[i]!.alt })),
}));

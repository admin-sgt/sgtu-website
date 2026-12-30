/**
 * The faculty's profiles, by the slugs in content.ts. From sgtuniversity.ac.in/education/professors/
 * and /education/meet-the-dean, read 29 Dec 2026: facts as published, shortened and with spelling
 * corrected. Only university email addresses are shown.
 */
import { faculty } from "./content";

type Facts = {
  qualifications: string[]; experience: number; publications: number; conferences: number; awards?: number;
  email?: string; bio: string[]; teaching: string[]; research?: string[];
};
const profiles: Record<string, Facts> = {
  "neha-sharma": {
    qualifications: ["Ph.D. (Education)", "M.Ed.", "B.Ed.", "M.Sc. (Physics)", "B.Sc. (Physics)"], experience: 9, publications: 39, conferences: 50, email: "neha_fedu@sgtuniversity.org",
    bio: [
      "Dr. Neha Sharma is an accomplished academician and educational leader with over 9 years of teaching and 5 years of research experience, currently serving as Associate Professor and Officiating Dean, Faculty of Education, SGT University. Dr. Sharma joined SGT in September 2022, after posts as Assistant Professor at reputed institutions and as Research Associate at the School of Education, Jamia Millia Islamia, New Delhi, under the PMMMNMTT initiative of the Government of India.",
      "Dr. Sharma holds a Ph.D. in Education, along with M.Ed., B.Ed. and M.Sc. (Physics) degrees from Aligarh Muslim University, with expertise in educational psychology, measurement and evaluation, research methodology and the pedagogy of science.",
      "Publications include books, book chapters, research papers, psychometric scales and patents. Dr. Sharma has also supervised Ph.D. and M.Ed. scholars, and contributes to educational innovation, teacher education, assessment practices and the implementation of NEP 2020.",
    ],
    teaching: ["Educational psychology", "Measurement and evaluation", "Research methodology", "Pedagogy of science"],
    research: ["Emotional intelligence", "ICT in education", "Curriculum development", "Teaching-learning material", "Inclusive education", "Contemporary issues in education", "Policy analysis", "STEM education", "Game-based learning"],
  },
  "sandeep-kumar": {
    qualifications: ["Ph.D. (Education)", "M.Phil. (Education)", "M.Ed. (Special Education, Hearing Impairment)", "B.Ed. (Special Education, Hearing Impairment)", "D.Ed. (Hearing Impairment)", "M.A. (Political Science)"], experience: 7, publications: 14, conferences: 18, awards: 5, email: "sandeep_fedu@sgtuniversity.org",
    bio: [
      "Dr. Sandeep Kumar has been Associate Professor and Associate Dean in the Department of Special Education since December 2021.",
      "Dr. Kumar has published multidisciplinary research papers in Scopus and UGC CARE-listed journals, and written several books for the D.Ed. and B.Ed. Special Education curricula. Training in hearing impairment came from institutions such as AYJNISHD (D), Mumbai, and the Ph.D. from Baba Mastnath University, Rohtak.",
    ],
    teaching: ["Creating inclusive classrooms", "Interactive pedagogies and the teacher’s changing role"],
    research: ["Inclusion of learners with special educational needs", "Societal impact of hearing impairment", "Individualised education programmes", "Curriculum adaptation and development"],
  },
  "manita-devi": {
    qualifications: ["Ph.D. (Education)", "M.Sc. (Computer Science)", "M.A. (Hindi)", "M.Ed."], experience: 12, publications: 13, conferences: 21, email: "manita_fedu@sgtuniversity.org",
    bio: ["Dr. Manita Devi joined SGT University in February 2021 as an Associate Professor, with more than 12 years of experience in school and college teaching. Earlier posts were at Sant Hari Dass College of Education, IP University, Dwarka, and at B.R.M.T. College of Education, affiliated with SCERT."],
    teaching: ["Educational technology", "Pedagogy of Hindi and social science", "Philosophy and sociology in education", "Educational research methodology", "Educational psychology"],
    research: ["Educational technology", "Educational psychology", "Teacher education"],
  },
  "ravinder-saini": {
    qualifications: ["Ph.D. (Education)", "UGC-NET (Education)", "M.A. (Sociology)", "M.Ed. (Special Education, Intellectual Disability)", "B.Ed. (Special Education, Intellectual Disability)"], experience: 5, publications: 11, conferences: 15,
    bio: ["Dr. Ravinder Saini joined SGT University in March 2021 as an Assistant Professor, after starting out at Tapovan College of Special Education and Research in Sri Ganganagar, Rajasthan. Dr. Saini graduated with honours from Panjab University, Chandigarh, with a master’s degree in intellectual disability, and has received a National Builder Award from the Rotaract Club of Sri Ganganagar."],
    teaching: ["Intellectual and developmental disabilities"],
    research: ["Curriculum development for intellectual disability", "Vocational training and independent living skills"],
  },
  "madhavi-sharma": {
    qualifications: ["Ph.D. in Education", "Ph.D. in Human Development", "M.Phil. in Human Development", "M.Ed. in Special Education (MR)", "M.Ed. in Education", "M.A. in Education", "M.A. in Psychology", "M.Sc. in Human Development"], experience: 28, publications: 12, conferences: 10, email: "madhavisharma_fedu@sgtuniversity.org",
    bio: [
      "Prof. (Dr.) Madhavi Sharma is an educationist and rehabilitation professional with over 28 years of experience in academic leadership, special education and disability rehabilitation, known for work on curriculum standardisation and the development of people with intellectual disabilities.",
      "Before SGT, Dr. Sharma was Professor and Principal at The ICFAI University, Tripura, and set up its Research and Resource Centre for disability. Earlier work includes running nationwide distance education programmes for the Rehabilitation Council of India, and serving as a counsellor in Columbia, USA.",
      "Dr. Sharma has written more than 45 research papers and the Handbook for Special Educator, edited five books, holds 9 patents and has guided four Ph.D. scholars to completion. Honours include the Global Faculty Award (2023), the National ELITE Teacher Award (2022) and the Dr. APJ Abdul Kalam Lifetime Achievement National Award (2019).",
    ],
    teaching: ["Human growth and development", "Behaviour management", "Developmental disability", "Curriculum development", "Educational psychology", "Learning and teaching", "Teacher education"],
    research: ["Educational technology with diverse learners", "Societal impact for children with special needs", "Curriculum adaptation and development", "Behaviour modification for children with special needs", "Pedagogy skills"],
  },
  "poonam-talwar": {
    qualifications: ["Ph.D. (Education)", "M.Ed. (Special Education, Intellectual Disability)", "B.Ed. (Special Education, Intellectual Disability)", "M.A. (Psychology)", "B.A.", "MBA (Marketing)"], experience: 7, publications: 45, conferences: 50, awards: 5, email: "poonam_fbsc@sgtuniversity.org",
    bio: [
      "Dr. Poonam Talwar (Sharma) is an academician, researcher and special educator who has been with the Department of Special Education since August 2021. Dr. Talwar also heads Udaan School for Experiential Learning, which gives children with special needs educational, therapeutic and vocational opportunities.",
      "Dr. Talwar has been a resource person in several RCI-approved continuing education programmes, and has written books and book chapters for special education curricula, along with papers in Scopus-indexed and UGC CARE-listed journals. Other work includes educational tools, training modules, patents and copyrights.",
    ],
    teaching: ["Inclusive education", "Behaviour management and modification", "Human growth and development", "Assessment and intervention strategies", "Educational psychology", "Assistive technology in special education", "Family-centred practices"],
    research: ["Inclusive education and disability studies", "Behaviour modification for children with disabilities", "Family-based interventions", "Assistive technology and educational innovation", "Experiential learning for children with special needs", "Artificial intelligence in special and inclusive education", "Innovative pedagogies"],
  },
  "chandan-kumar-dubey": {
    qualifications: ["Ph.D. (Education)", "M.A. (Sociology)", "M.Ed. (Special Education, Hearing Impairment)", "B.Ed. (Special Education, Hearing Impairment)"], experience: 6, publications: 40, conferences: 22, awards: 4, email: "chandan_fbsc@sgtuniversity.org",
    bio: ["Dr. Chandan Kumar Dubey joined SGT University as an Assistant Professor on 1 September 2021, after teaching at two training institutions in Rajasthan. Dr. Dubey’s M.Ed. in hearing impairment is from AYJNISHD (D), affiliated with Mumbai University, and the Ph.D. from Madhav University, Rajasthan. Dr. Dubey holds four patents in the field of disability studies."],
    teaching: ["Hearing impairment and other disabilities"],
    research: ["Curriculum development for hearing impairment", "Vocational training and independent living skills", "Sign language", "Inclusion", "Evaluation"],
  },
  "parveen-kumar-jat": {
    qualifications: ["Ph.D. in Education", "M.A. (Education)", "M.Ed. (Special Education, Hearing Impairment)", "B.Ed. (Special Education, Hearing Impairment)", "Diploma in Indian Sign Language Interpreting", "D.Ed. (Special Education, Hearing Impairment)"], experience: 7, publications: 7, conferences: 30, awards: 1,
    bio: ["Dr. Parveen Kumar Jat joined SGT University in February 2021 as a lecturer and interpreter. Dr. Jat studied hearing impairment at AYJNIHH in Mumbai and at Arunachal University, and has published research articles in several journals."],
    teaching: ["Hearing impairment"], research: ["Indian Sign Language and Deaf studies"],
  },
  "awadhesh-yadav": {
    qualifications: ["M.A. (Economics)", "M.Ed. (Special Education, Visual Impairment)", "B.Ed. (Special Education, Visual Impairment)", "B.T.C.", "CCC"], experience: 5, publications: 3, conferences: 22,
    bio: ["Awadhesh Yadav joined SGT University as an Assistant Professor in May 2022, after teaching at Shri Jagdamba Teacher B.Ed. Special Education (VI) College in Sri Ganganagar, Rajasthan. Yadav’s master’s degree in visual impairment is from Banaras Hindu University, Varanasi. Yadav also received an award at the 2nd National Disabled Indoor Cricket Championship, 2014."],
    teaching: ["Braille", "Use of special appliances"], research: ["Orientation and mobility for children with blindness and low vision"],
  },
  "priyanka-yadav": {
    qualifications: ["Ph.D. in Special Education, in progress", "M.Ed. (Special Education, Intellectual Disability)", "B.Ed. (Special Education)", "M.A. (Education)", "M.A. (Psychology)", "M.A. (Political Science)", "B.A.", "UGC-NET (Education)", "CTET 1 and 2"], experience: 6, publications: 116, conferences: 37, awards: 3, email: "priyanka_fedu@sgtuniversity.org",
    bio: ["Priyanka Yadav has over six years of experience in special and inclusive education, with expertise in curriculum development, inclusive pedagogy, assessment design and teacher training, especially for children with intellectual and developmental disabilities. Publications include several books and peer-reviewed articles on inclusive practice and assistive technology. Yadav is also a resource person at national and international seminars, and an organiser of professional development programmes."],
    teaching: ["Intellectual and developmental disabilities", "Inclusive education and universal design for learning", "Curriculum adaptation and differentiated instruction", "Individualised education plans", "Assessment and educational planning", "Assistive technology and ICT", "Life skills and functional academics", "Positive behaviour support"],
    research: ["Inclusive pedagogy and classroom interventions", "Accessible learning design", "Assistive technology and educational devices", "Artificial intelligence in inclusive education", "Assessment and intervention strategies", "Teacher training in special education", "Early intervention", "Social and emotional learning"],
  },
  "shravan-kumar": {
    qualifications: ["M.Ed. (Special Education, Learning Disability)", "B.Ed. (Special Education, Learning Disability)"], experience: 10, publications: 2, conferences: 10,
    bio: ["Shravan Kumar joined the Department of Special Education in October 2023, with more than 10 years of teaching experience in the field. Both degrees in learning disability are from Jamia Millia Islamia, New Delhi. Kumar was a guest teacher in special education with the Directorate of Education, Delhi, for five years, and taught at Vision Institute, Faridabad, Himalayan University, Itanagar, and Apex University, Jaipur. Specialisms include assessing the needs of children with learning disabilities, inclusive education, and guidance and counselling."],
    teaching: ["Pedagogy of science"],
  },
  "abhra-mukhopadhyay": {
    qualifications: ["M.A. (Psychology)", "Post Graduate Diploma in Psychological Counselling", "B.Ed. (Special Education, Intellectual Disability), gold medallist", "M.Ed. (Special Education, Intellectual and Developmental Disabilities)", "RCI-registered special educator and rehabilitation psychologist"], experience: 17, publications: 7, conferences: 3, awards: 1, email: "abhra_fedu@sgtuniversity.org",
    bio: [
      "Abhra Mukhopadhyay works across special education, rehabilitation psychology and inclusive education, and has been a special educator, rehabilitation psychologist, faculty trainer, course coordinator, principal and placement coordinator at institutions across the country.",
      "Mukhopadhyay’s M.Ed. is from The ICFAI University, Tripura, the M.A. in Psychology from Nagpur University and the Diploma in Special Education from the National Institute for the Mentally Handicapped, Secunderabad. The B.Ed. from Netaji Subhas Open University came with the gold medal for First Class First.",
      "Publications include papers in international journals, a chapter on media technology and disability, and a study manual on vocational training and employment for the Rehabilitation Council of India. Mukhopadhyay has presented at the SIVUS Conference at Rajshahi University, Bangladesh, and helped young adults with disabilities into jobs at ITC Sonar Bangla and KFC Restaurants, Kolkata.",
    ],
    teaching: ["Disability studies", "Teaching the curriculum in special and inclusive education"], research: ["Inclusive education"],
  },
};
export const team = faculty.map((p) => ({ ...p, ...profiles[p.slug] }));
export type Member = (typeof team)[number];

/** The dean's welcome, from the school's home page, word for word. */
export const letter = [
  "It is with great warmth and pride that I welcome you to SGT University, Gurugram. Beginning a new academic journey is both exciting and challenging, and we are here to support you at every step as you work towards your aspirations and life goals.",
  "SGT University is recognised as a leading interdisciplinary institution in India, known for its strong academic foundation, innovative pedagogical practices, and excellent infrastructure. At the Faculty of Education, we are committed to nurturing thoughtful, compassionate, and future-ready educators who can respond effectively to the changing needs of education and society.",
  "Our programmes, duly recognised by the National Council for Teacher Education and the Rehabilitation Council of India, are designed to uphold high standards of academic excellence and professional competence. We consciously integrate Indian Knowledge Systems (IKS) with emerging developments such as Artificial Intelligence, ensuring that our teacher trainees are grounded in values while being equipped with modern skills.",
  "We strongly believe that education goes beyond textbooks. Our curriculum encourages critical thinking, inclusivity, and the use of technology in meaningful ways. Through experiential learning, community engagement, and reflective practices, we strive to create opportunities for you to connect knowledge with real-life experiences. With continuous mentoring and supportive guidance, we aim to help you grow not only academically but also as sensitive, adaptable, and responsible individuals.",
  "At SGT University, we are dedicated to creating a nurturing environment where you feel encouraged, valued, and empowered to reach your full potential. Our goal is to prepare educators who are not only competent professionals but also compassionate contributors to society.",
  "We look forward to walking alongside you on this enriching journey and witnessing your growth into confident educators and leaders of tomorrow.",
];

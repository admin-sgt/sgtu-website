/** The Dean, the teaching staff and the distinguished professors, from sgtuniversity.ac.in/bhs/about and each person’s own page, read 29 Dec 2026. */

export type Member = { id: string; name: string; role: string; studies: string; degree: string; page?: string };
const p = (id: string, name: string, role: string, degree: string, studies: string, page: string | null = id): Member => ({ id, name, role, degree, studies, page: page ? `/bhs/professors/${page}` : undefined });

/** From sgtuniversity.ac.in/bhs/meet-the-dean. The page is a profile; it carries no message to quote. */
export const dean = {
  name: "Prof. Monika Srivastava",
  role: "Dean, Faculty of Behavioural Sciences",
  about: "29 years of experience, 40 recent publications, and 115 conferences, seminars and workshops.",
  degrees: "M.A. (Psychology), Ph.D., MBA (HRM), UGC NET",
  teaches: "Personality development, counselling, organisational behaviour, culture and change",
  studies: ["Well-being", "Stress", "Empathy", "Psychology and AI", "Psychology and sustainability"],
};

export const staff: { department: string; members: Member[] }[] = [
  {
    department: "Psychology",
    members: [
      p("waheeda-khan", "Prof. (Dr) Waheeda Khan", "Professor Emeritus and Advisor", "Ph.D.; Dean of the faculty 2015 to 2021", "Positive, health and cross-cultural psychology", "prof-dr-waheeda-khan"),
      p("amra-ahsan", "Prof. (Dr) Amra Ahsan", "Associate Dean", "Ph.D., Aligarh Muslim University", "Well-being, personality, cognition and emotion", "dr-amra-ahsan"),
      p("akhilesh-kumar-misra", "Dr Akhilesh Kumar Misra", "Professor", "D.Phil., University of Allahabad", "Behavioural medicine and clinical interventions", "dr-akhilesh-kumar-misra"),
      p("mridula-sharma", "Prof. (Dr) Mridula Sharma", "Professor and Head", "Ph.D., University of Rajasthan", "Health, positive and applied psychology", "dr-mridula-sharma"),
      p("satvir-singh", "Dr Satvir Singh", "Associate Professor", "Ph.D., M.Phil.", "Applied social psychology", "dr-satvir-singh"),
      p("farhat-jahan", "Dr Farhat Jahan", "Assistant Professor", "Ph.D., Aligarh Muslim University", "Social, health and spiritual psychology", "dr-farhat-jahan"),
      p("bhanupriya-rathore", "Dr Bhanupriya Rathore", "Assistant Professor", "Ph.D., University of Rajasthan", "Childhood pathology, relationships and marriage", "dr-bhanupriya-rathore"),
      p("geeta-kumari", "Dr Geeta Kumari", "Assistant Professor", "Ph.D., Maharshi Dayanand University", "Personality, social psychology and emotions", "dr-geeta-kumari"),
      p("akshita", "Dr Akshita", "Assistant Professor", "Ph.D., M.Phil.", "Trauma, positive psychology and expressive therapy", "dr-akshita"),
      p("prerna-bansal", "Dr Prerna Bansal", "Assistant Professor", "Ph.D., University of Delhi", "Workplace mental health and non-verbal communication", "dr-prerna-bansal"),
      p("indu-bala", "Dr Indu Bala", "Assistant Professor", "Ph.D., PDCP", "Behavioural addiction, sport and body image", "dr-indu-bala"),
      p("tanya-zakhmi", "Dr Tanya Zakhmi", "Assistant Professor", "Ph.D., PGIMER Chandigarh", "Neuropsychological rehabilitation", "dr-tanya-zakhmi"),
      p("priyanka-kaushik", "Ms Priyanka Kaushik", "Assistant Professor", "M.Sc., UGC NET", "Neuropsychology and biopsychology", "ms-priyanka-kaushik"),
      p("subhashini", "Ms Subhashini", "Assistant Professor", "M.Sc., University of Hyderabad", "Health psychology and Indian health systems", "ms-subhashini"),
    ],
  },
  {
    department: "Clinical Psychology",
    members: [
      p("vikas-sharma", "Dr Vikas Sharma", "Associate Professor and Head", "Ph.D., University of Delhi", "Insomnia, psychological interventions and optimism", "dr-vikas-sharma"),
      p("kaptan-singh-sengar", "Prof. (Dr) Kaptan Singh Sengar", "Professor", "Ph.D., M.Phil., Central Institute of Psychiatry", "Mental health", "dr-kaptan-singh-sengar"),
      p("randhir-singh-yadava", "Brig. (Retd) Randhir Singh Yadava", "Assistant Professor", "M.Phil., SGT University", "Well-being, personality and individual differences", "brig-randhir-singh-yadava"),
      p("megha-sharma", "Ms Megha Sharma", "Assistant Professor", "M.Phil., IHBAS, University of Delhi", "Child and adolescent psychopathology"),
      p("vanshika-beri", "Ms Vanshika Beri", "Assistant Professor", "M.Phil., UGC NET", "Mental health of care providers", "ms-vanshika-beri"),
      p("shivangi-agrawal", "Ms Shivangi Agrawal", "Assistant Professor", "M.Phil., Clinical Psychology", "Personality, attachment and addiction", "ms-shivangi-agrawal"),
      p("rohit-bhutani", "Mr Rohit Bhutani", "Assistant Professor", "M.Phil., UGC NET", "Mood regulation and affective disorders", "mr-rohit-bhutani"),
      p("shashvat-shanker", "Mr Shashvat Shanker", "Assistant Professor", "M.Phil., M.Sc. Neuropsychology", "Emotions, mindfulness and decision making", "mr-shashvat-shanker"),
    ],
  },
  {
    department: "Cognitive Sciences",
    members: [
      p("jai-prakash-kushvah", "Mr Jai Prakash Kushvah", "Assistant Professor", "", "", null),
      p("sonali-aatrai", "Ms Sonali Aatrai", "Assistant Professor", "M.Tech., Cognitive Neuroscience", "Eye tracking, problem solving and virtual reality", "ms-sonali-aatrai"),
      p("neetu-choudhary", "Dr Neetu Choudhary", "Assistant Professor", "Ph.D., PGIMER Chandigarh", "Epilepsy, dementia and cognitive rehabilitation", "dr-neetu-choudhary"),
    ],
  },
];
export const member = (id: string) => staff.flatMap((s) => s.members).find((m) => m.id === id)!;

export const distinguished = [
  { id: "ramadhar-singh", name: "Dr Ramadhar Singh", at: "Amrut Mody School of Management, Ahmedabad" },
  { id: "s-l-vaya", name: "Prof. (Dr) S. L. Vaya", at: "Rashtriya Raksha University, Gandhinagar" },
  { id: "manas-k-mandal", name: "Dr Manas K. Mandal", at: "Indian Institute of Technology Kharagpur" },
  { id: "huseyin-cakal", name: "Dr Huseyin Cakal", at: "Keele University, United Kingdom" },
  { id: "azizuddin-khan", name: "Dr Azizuddin Khan", at: "Indian Institute of Technology Bombay" },
  { id: "aqeel-khan", name: "Dr Aqeel Khan", at: "Universiti Teknologi Malaysia, Johor" },
  { id: "nandita-babu", name: "Dr Nandita Babu", at: "University of Delhi" },
  { id: "purnima-singh", name: "Prof. Purnima Singh", at: "Indian Institute of Technology Delhi" },
  { id: "mewa-singh", name: "Prof. Mewa Singh", at: "University of Mysore" },
];

/** Each member’s stated research interest, put as a question. */
export const questions = [
  { ask: "Why can’t some people sleep?", id: "vikas-sharma", on: "Insomnia and cognitive behaviour therapy" },
  { ask: "How does an expert’s eye solve a problem?", id: "sonali-aatrai", on: "Eye tracking and visual problem solving" },
  { ask: "When does exercise become an addiction?", id: "indu-bala", on: "Behavioural addiction and body image" },
  { ask: "How does the mind recover after a brain injury?", id: "tanya-zakhmi", on: "Neuropsychological rehabilitation" },
  { ask: "What do we say at work without speaking?", id: "prerna-bansal", on: "Non-verbal communication and workplace mental health" },
  { ask: "Can health be measured beyond illness?", id: "subhashini", on: "Integral well-being in Indian health psychology" },
  { ask: "What does epilepsy do to thinking?", id: "neetu-choudhary", on: "Cognition in neurological disorders" },
];

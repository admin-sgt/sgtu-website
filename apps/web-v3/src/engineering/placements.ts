/**
 * The Training & Placement Office of the School of Engineering & Technology.
 * From sgtuniversity.ac.in/engineering/training-and-placement.html, read 31 Dec 2026, and for the two events
 * the news pages named beside them. Points for the school to confirm:
 * - The page's own figures carry no year, apart from Avasar 2024.
 * - Seven of its seventeen testimonials are left out. Bose and Rehman, Malik and Kumar, and Singha Roy and
 *   Vaskuri are published with (almost) the same words under two names; Vadhera's still has the brackets of
 *   a form letter in it ("[08] years of practical experience in [cloud computing, …]").
 */
import type { ImageMetadata } from "astro";
import vinni from "@/media/engineering/alumni/vinni-kadyan.jpg";
import sonali from "@/media/engineering/alumni/sonali-jain.jpg";
import divya from "@/media/engineering/alumni/divya-chhikara.jpg";
import kamalesh from "@/media/engineering/alumni/kamalesh-kumar-singh.jpg";

export type Photo = { src: ImageMetadata; alt: string };
const files = import.meta.glob<{ default: ImageMetadata }>("../media/engineering/placements/*.jpg", { eager: true });
const pic = (name: string, alt: string): Photo => {
  const f = files[`../media/engineering/placements/${name}.jpg`];
  if (!f) throw new Error(`Placement photo missing: ${name}`);
  return { src: f.default, alt };
};
const portraits: Record<string, ImageMetadata> = { "vinni-kadyan": vinni, "sonali-jain": sonali, "divya-chhikara": divya, "kamalesh-kumar-singh": kamalesh };
const alum = (name: string, alt: string): Photo => ({ src: portraits[name], alt });

export const office = {
  name: "Training & Placement Office",
  intro: [
    "The Training & Placement Office connects engineering students with companies. It works with employers in technology, engineering, consulting, analytics, artificial intelligence, cloud computing and cyber security, and keeps the training in step with what they look for.",
    "Students can take part from the first year, and the office supports every branch of the school. What is open to each student depends on the recruiter’s requirements and eligibility rules.",
  ],
  photo: pic("session-in-boardroom", "Students and staff around a long boardroom table during a session"),
  vision: "To establish the School of Engineering & Technology as a preferred destination for industry-ready talent by fostering excellence in professional development, industry engagement, innovation, and career advancement.",
  mission: [
    "Enhance student employability through comprehensive training and career development initiatives.",
    "Build strong and sustainable partnerships with industry leaders and recruiters.",
    "Facilitate quality internship and placement opportunities across diverse sectors.",
    "Promote professional excellence through technical, interpersonal, and leadership skill development.",
    "Support students in achieving successful and meaningful careers in a dynamic global workforce.",
  ],
};

/** What the office does, from its introduction and FAQs. */
export const training = [
  { title: "Aptitude preparation", text: "Practice for the aptitude tests used in campus recruitment." },
  { title: "Technical skills", text: "Training to strengthen technical skills, for assessments, coding tests and technical interviews." },
  { title: "Communication", text: "Communication and interpersonal skills, developed from the first year." },
  { title: "Résumé workshops", text: "Help with writing a résumé." },
  { title: "Mock interviews", text: "Rehearsals before the real thing." },
  { title: "Industry interactions", text: "Career awareness sessions and meetings with people from companies." },
  { title: "Internships", text: "Internships, industrial training and live projects before the final year, subject to academic requirements." },
];

/** Figures as published. `when` is given only where the site gives it. */
export const figures: { value: string; label: string; when?: string }[] = [
  { value: "40+", label: "companies at the Avasar placement and internship fair", when: "28 June 2024" },
  { value: "65+", label: "students offered placements and internships at the fair", when: "28 June 2024" },
  // The page's FAQ: "Recent placement drives have recorded packages of up to 47+ LPA." No year, name or company, and
  // the highest package it shows beside a name is ₹30 lakh. Confirm with the office before using it.
  { value: "₹47 lakh+", label: "highest yearly package recorded in recent placement drives" },
];

export type PlacementEvent = { title: string; date: string; text: string[]; photos: Photo[]; slug: string };
export const events: PlacementEvent[] = [
  // news-and-events/placement-and-internship-fair-avasar-2024.html
  { title: "Avasar 2024, the placement and internship fair", date: "2024-06-28", slug: "placement-and-internship-fair-avasar-2024",
    text: [
      "The Training & Placement Cell brought more than 40 companies, technical and non-technical, to the school on 28 June 2024. Over 65 students received placement or internship offers at the fair.",
      "Two new Training & Placement labs, where students prepare for the technical rounds of placement drives, were inaugurated by Mr. Sharad M. Marathe, President and CEO of UTS (USA and India) and Senior Industrial Advisor to AICTE, who also offered projects to students.",
    ],
    photos: [
      pic("avasar-startup-wall", "Staff and a guest with a gift bag in front of a wall painted with start-up diagrams"),
      pic("avasar-recruiters", "Staff present a gift bag to visiting recruiters across a table"),
      pic("avasar-volunteers", "Students with SGT University bags line up in the entrance hall"),
      pic("avasar-plant", "A visitor is welcomed with a small plant, with staff looking on"),
    ] },
  // news-and-events/navigating-the-tech-industry-essential-skills-and-career-path.html; its only picture is a poster.
  { title: "Navigating the tech industry: essential skills and career path", date: "2024-09-19", slug: "navigating-the-tech-industry-essential-skills-and-career-path",
    text: ["Mr. Ravish Malik spoke to BCA and MCA students about the technical and soft skills in demand, emerging technologies, networking and career growth, and answered questions on jobs and what employers expect."],
    photos: [] },
];

/** Word for word, spelling included. `lakh` is the yearly package published beside the name. */
export const testimonials: { name: string; course: string; employer: string; lakh?: string; quote: string; photo: Photo }[] = [
  { name: "Vinni Kadyan", course: "B.Tech. CSE", employer: "American Express", lakh: "15", photo: alum("vinni-kadyan", "Vinni Kadyan"),
    quote: "I'll forever be grateful for my years at SGT University. The academic curriculum, coupled with a nurturing environment, challenged me to push beyond my limits and strive for excellence. The CRC department went above and beyond to help me secure job opportunities, ultimately launching my career in the direction I had always dreamed of. SGT truly prepared me for the professional world and shaped me." },
  { name: "Sonali Jain", course: "B.Tech. CSE", employer: "Crowe", lakh: "10", photo: alum("sonali-jain", "Sonali Jain"),
    quote: "SGT University shaped my career with exceptional guidance and practical learning. I secured 5 offer letters from companies like Crowe, Wipro, and Tech Mahindra, achieving my dreams with their support. The faculty's dedication and career-focused training provided the skills and confidence needed to excel. I am forever grateful for the opportunities and knowledge I gained here." },
  { name: "Vishal Singh Vishen", course: "B.Tech. CSE", employer: "AVL India", lakh: "7", photo: pic("vishal-singh-vishen", "Vishal Singh Vishen"),
    quote: "It was a great experience studying at Sgt. The university's innovative teaching methods, coupled with the Synergy Program, equipped me with practical skills and inspired me to work on industry-ready projects. Beyond academics, the vibrant campus culture, with celebrations like Holi and Diwali fest, created an environment where students truly felt connected and valued. Overall, my time at SGT University was enriching and helped shape my future career in the best way possible." },
  { name: "Divya Chhikara", course: "B.Tech. CSE", employer: "AVL Big Data India", lakh: "8", photo: alum("divya-chhikara", "Divya Chhikara"),
    quote: "Hi, I am Divya Chhikara from the batch of 2018 at SGT University, Gurugram, and I am currently working at AVL Big Data as a Data Scientist. I can never forget the contribution of the School of Engineering and Technology. The faculty has played a very important role in my placement. They helped me develop the crucial skills required in a corporate environment. Not just technical knowledge, but also in terms of my personality development. They helped me step out of my comfort zone at the right time and gave me the opportunity to apply what I have learned from them." },
  { name: "Diksha Jaggi", course: "B.Tech. CSE", employer: "Crimson Energy Experts Pvt. Ltd.", lakh: "6", photo: pic("diksha-jaggi", "Diksha Jaggi"),
    quote: "My journey at SGT University, as a B.Tech (CSE) student from the 2018-2022 batch, has been truly transformative. The university provided a perfect blend of academic excellence and practical exposure, enabling me to excel in my studies and secure scholarships for my academic achievements. I am proud to share that with the guidance and placement support provided by the university, I secured a position in a reputed company, marking the start of my professional journey. I am grateful to SGT University for nurturing my potential and paving the way for my career success." },
  { name: "Satyam Aggarwal", course: "M.Tech. Structural Engineering", employer: "Sweco India Pvt. Ltd.", lakh: "7", photo: pic("satyam-aggarwal", "Satyam Aggarwal"),
    quote: "My postgraduation (M.Tech in Structural Engineering) from the Department of Civil Engineering at SGT university added wings to my career. With mentoring, guidance and ever-present support of faculty members; updated and industry relevant curriculum; and state-of-the-art equipment and numerical laboratories provided me with the much-needed theoretical knowledge and practical, hands-on training. This learning embarked me on the path to become a successful Building Information Modeler (BIM) engineer. I consider myself to be privileged to be an alumnus of this premier institute that I consider as my second home." },
  { name: "Kamalesh Kumar Singh", course: "M.Tech. Civil Engineering", employer: "SA Infrastructure Pvt. Ltd.", lakh: "23", photo: alum("kamalesh-kumar-singh", "Kamalesh Kumar Singh"),
    quote: "SGT University has left an indelible mark on me, offering an exceptional and unforgettable experience. The faculty mentors in the civil engineering department were instrumental in honing not only my academic skills but also my interpersonal abilities. Industry Oriented Research Projects and rigorous coursework enhanced my technical skills. In conclusion, I firmly believe that the world converges at SGT University." },
  { name: "Harsh Yadav", course: "M.Tech. Civil Engineering", employer: "MRG Group India", lakh: "6", photo: pic("harsh-yadav", "Harsh Yadav"),
    quote: "My journey at SGT University was highly enriching. The department’s expert faculty, modern facilities, and practical learning approach equipped me with the knowledge and skills needed for my career. I am grateful for the opportunities to engage in research and hands-on projects, which have shaped my professional path in structural engineering. SGT University truly paved the way for my success." },
  { name: "Rohit", course: "M.Tech. Civil Engineering", employer: "W/S Atkins", lakh: "6", photo: pic("rohit", "Rohit"),
    quote: "It gives me great pleasure to share that I have completed my M.Tech. in Civil Engineering (Structural Engineering) at FEAT, SGT University, Gurugram. The faculty-student connection was quite friendly, which allowed me to flourish in my academics. The two years, I spent here was fantastic, and they aided in my professional and personal development. I want to express my gratitude to all of the faculty for helping me become a better person" },
  { name: "Nishant", course: "M.Tech. Civil Engineering", employer: "Manish Consultants", lakh: "4", photo: pic("nishant", "Nishant"),
    quote: "Having completed both my UG and PG in Civil Engineering from SGT University, I can confidently say it has been a life-changing journey. The university’s excellent faculty, state-of-the-art facilities, and practical approach to learning equipped me with the skills needed for my career. I owe my success to the strong foundation SGT University provided. I am grateful for this incredible experience." },
];

/** Students named on the office's congratulation posters. No dates are given; `batch` is printed on the poster. */
export const selections: { name: string; course: string; batch?: string; employer: string; role?: string; lakh?: string; kind: "Placement" | "Internship" }[] = [
  { name: "Ujjwal Yadav", course: "B.Tech. CSE", employer: "Amazon", role: "Software Engineer Intern", kind: "Internship" },
  { name: "Ariti Chawla", course: "B.Tech. CSE", batch: "2022–26", employer: "SAG, DRDO", role: "Data Science Intern", kind: "Internship" },
  { name: "Sunidhi Badwal", course: "B.Tech. CSE", batch: "2026", employer: "Grant Thornton", kind: "Internship" },
  { name: "Muskan Malik", course: "MCA", batch: "2024–26", employer: "Cognizant", kind: "Internship" },
  { name: "Mehak Gaur", course: "B.Tech.", batch: "2022–26", employer: "Wipro", kind: "Internship" },
  { name: "Amarjeet", course: "BCA", batch: "2023–26", employer: "Truestech, Dubai", role: "Software Developer Intern", lakh: "6", kind: "Internship" },
  { name: "Tushar", course: "MCA", batch: "2025–27", employer: "Truestech, Dubai", role: "Software Developer Intern", lakh: "6", kind: "Internship" },
  { name: "Karishma Bhatt", course: "", employer: "Hike Education Pvt. Ltd.", role: "Business Development Manager", lakh: "7.7", kind: "Placement" },
  { name: "Raunak Purohit", course: "B.Tech. CSE", employer: "Cresen Solutions", role: "Associate Data Analyst", lakh: "6.5", kind: "Placement" },
  { name: "Sagar Dabas", course: "B.Tech. CSE", employer: "Mügen", role: "Software Development Associate", lakh: "6.5", kind: "Placement" },
  { name: "Shivam Goyat", course: "B.Tech. CSE", batch: "2022–26", employer: "Corizo", role: "Inside Sales Representative", lakh: "6.5", kind: "Placement" },
  { name: "Krishna", course: "B.Tech. CSE", batch: "2022–26", employer: "Corizo", role: "Inside Sales Representative", lakh: "6.5", kind: "Placement" },
  { name: "Kavish", course: "B.Tech. CSE (AI & ML)", employer: "Samatrix.io", role: "Reporting Analyst, AI/ML", lakh: "6", kind: "Placement" },
  { name: "Sumit Dabas", course: "B.Tech. CSE (AI & ML)", employer: "R Systems International, Noida", role: "Associate Data Scientist", lakh: "4.5", kind: "Placement" },
  { name: "Yatharth Bhardwaj", course: "", employer: "Amber", role: "Graduate Engineering Trainee", lakh: "3.5", kind: "Placement" },
  { name: "Manish Godara", course: "", employer: "EnviroWay", role: "Graduate Engineering Trainee", kind: "Placement" },
  { name: "Nitin Kumar", course: "B.Tech.", batch: "2022–26", employer: "Ethara.AI", role: "Software Engineer", kind: "Placement" },
  { name: "Komal Kumari", course: "BCA", batch: "2023–26", employer: "Ethara.AI", role: "Software Engineer", kind: "Placement" },
  { name: "Sanyam Sehrawat", course: "B.Tech.", batch: "2022–26", employer: "Ethara.AI", role: "Software Engineer", kind: "Placement" },
  { name: "Tushar", course: "B.Tech. CSE", employer: "Cognizant", kind: "Placement" },
];

/** The page's "Alumni Success Stories": name, course, batch, employer. */
export const alumni: [name: string, course: string, batch: string, employer: string][] = [
  ["Aastha Vashist", "B.Tech. CSE", "2019–23", "Amazon"],
  ["Sunny Jangra", "MCA", "2020–22", "Flipkart"],
  ["Rajat Roy", "B.Tech. CSE", "2021–25", "American Express"],
  ["Ritesh Singh", "B.Tech. Mechanical", "2016–20", "L&T Technology Services Limited"],
  ["Tushar Aggarwal", "B.Tech. AI & ML", "2019–23", "Zomato"],
  ["Amar Tanveer", "B.Tech. CSE", "2021–25", "Adobe"],
  ["Sunita Priyadarshini Kuanr", "M.Tech. Civil", "2008–10", "Tata Projects"],
  ["Lavish Mudgal", "BCA", "2020–23", "Wipro"],
  ["Nitish Jha", "B.Tech. CSE", "2016–20", "Infosys"],
  ["Ashish B.", "BCA", "2016–19", "IBM"],
  ["Prachi Garg", "B.Tech. CSE", "2018–22", "Accenture"],
  ["Aditya Kumar Singh", "BCA AI & ML", "2021–24", "Coforge"],
  ["Roohi Mahajan", "MCA", "2020–22", "EY"],
  ["Ashu", "B.Tech. CSE", "2018–22", "Deloitte"],
  ["Rajat Pandey", "BCA AI & ML", "2021–24", "Tata Consultancy Services"],
  ["Manav Nishal", "B.Tech. Mechanical", "2018–22", "Honda Cars India Ltd"],
  ["Aditya Verma", "B.Tech. Mechanical", "2017–21", "MobiKwik"],
  ["Vipul Anand", "B.Tech. Mechanical", "2016–20", "EY"],
  ["Rohit Suman", "B.Tech. ECE", "2016–20", "Shree Cement Ltd."],
  ["Divy Gautam", "B.Tech. Civil", "2018–22", "M3M India Private Limited"],
  ["Sagar Thakral", "B.Tech. CSE", "2020–24", "Airtel"],
  ["Shamik Singharoy", "M.Tech. Civil", "2022–24", "SMEC"],
  ["Shradha Sharma", "MCA", "2023–25", "Tech Mahindra"],
  ["Ashutosh Gaur", "B.Tech. CSE", "2016–20", "Cognizant"],
  ["Lokesh Kumar", "", "", "Publicis Sapient"],
  ["Sonali Jain", "B.Tech. CSE", "2018–22", "Crowe"],
  ["Arpit Mallick", "B.Tech. Mechanical", "2018–22", "Soti"],
  ["Aditya Ahlawat", "BCA AI & ML", "2019–22", "Tata Consultancy Services"],
  ["Bhawna Gambhir", "B.Tech. CSE", "2010–14", "Samsung Electronics"],
  ["Rahul Mehra", "B.Tech. CSE", "2019–23", "Air India"],
  ["Kartikae Sharma", "B.Tech. Mechanical", "2016–20", "IndiGo (InterGlobe Aviation Ltd)"],
  ["Sourav Yadav", "B.Tech. Civil", "2015–19", "Larsen & Toubro"],
  ["Jasjeet S.", "B.Tech. CSE", "2017–21", "Accenture"],
  ["Shailesh Chaturvedi", "BCA", "2018–21", "Jio Platforms Limited (JPL)"],
  ["Deepak Rajput", "B.Tech. ECE", "2016–20", "Vodafone Idea Limited"],
  ["Sweta Sharma", "B.Tech. ECE", "2013–17", "Infineon Technologies"],
  ["Dinker", "B.Tech. Civil", "2015–19", "DKONSTRUCTIONS"],
  ["Marut Kumar Mishra", "B.Tech. Mechanical", "2018–22", "Motwane Manufacturing"],
  ["Aparajay Sharma", "B.Tech. Mechanical", "2015–19", "Indo- Russian Rifles Private Limited"],
  ["Rakesh", "B.Tech. Mechanical", "2018–22", "Best Group"],
  ["Chirag Arya", "B.Tech. Mechanical", "2017–21", "Marelli (India) Private Limited"],
  ["Tanuj Satti", "B.Tech. Mechanical", "2018–22", "Raphe mPhibr"],
  ["Akhilesh Singh Grewal", "B.Tech. Mechanical", "", "Info Edge India Ltd"],
];

/** Named by the office as recruiters, in addition to those in content.ts. */
export const moreRecruiters = ["Microsoft", "NVIDIA", "AMD", "Intel", "Qualcomm", "Bosch", "Siemens", "ONGC", "ISRO", "Bharat Electronics", "BHEL", "IndianOil", "Mahindra", "Ashok Leyland", "Hero", "Godrej", "Thermax", "Trimble", "Microchip", "Xilinx"];

/** The office's team. Department and title as on the page. */
export const contacts: { name: string; role: string; dept: string; email: string }[] = [
  { name: "Prof. (Dr.) Sohan Pal Singh", role: "Professor", dept: "Electronics & Communication Engineering", email: "sohan_soet@sgtuniversity.org" },
  { name: "Dr. Medhavi Malik", role: "Assistant Professor", dept: "Computer Science & Engineering", email: "medhavi_soet@sgtuniversity.org" },
  { name: "Ms. Rashi Singh", role: "Assistant Professor", dept: "Computer Science & Engineering", email: "rashi_soet@sgtuniversity.org" },
  { name: "Mr. Manpreet Singh Bajwa", role: "Assistant Professor", dept: "Computer Science & Engineering", email: "manpreet_feat@sgtuniversity.org" },
  { name: "Mr. Madhav Dua", role: "Assistant Professor", dept: "Computer Applications", email: "madhav_soet@sgtuniversity.org" },
  { name: "Dr. Neha Sharma", role: "Assistant Professor", dept: "Electronics & Communication Engineering", email: "neha1_feat@sgtuniversity.org" },
  { name: "Mr. Shivendra Singh", role: "Assistant Professor", dept: "Mechanical Engineering", email: "shivendra_soet@sgtuniversity.org" },
  { name: "Dr. Akshay Sharma", role: "Assistant Professor", dept: "Civil Engineering", email: "akshay_feat@sgtuniversity.org" },
];
/** Printed on the office's posters. */
export const officeEmail = "tpo_soet@sgtuniversity.org";

export const placementFaqs: [string, string][] = [
  ["When should I start preparing?", "From the first year. Work on technical, communication and professional skills, take part in projects, and use the training on offer."],
  ["Can I do an internship before the final year?", "Yes. Depending on academic requirements and what companies offer, you can take internships, industrial training and live projects during your studies."],
  ["Is every branch of engineering covered?", "Yes. The office supports all disciplines in the school. Opportunities vary with recruiters’ requirements, job roles and eligibility criteria."],
  ["What do recruiters look for?", "Technical knowledge, problem solving, communication, teamwork, adaptability, leadership potential and a professional attitude. Good grades, projects and internships help."],
  ["What does the selection process involve?", "It depends on the company and the job. Expect some of these: technical assessments, coding tests, aptitude tests, group discussions, technical and HR interviews, and case studies."],
  ["Can I receive more than one offer?", "Yes, subject to the office’s guidelines and the recruiters’ policies in that academic year."],
];

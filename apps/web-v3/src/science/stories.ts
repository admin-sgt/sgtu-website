/**
 * News and events, from the faculty's pages on sgtuniversity.ac.in/science/news-and-events, read 29 Dec 2026.
 * Every fact is the site's own, told briefly in plain English. Where a page has only a poster, the facts are the
 * poster's. Registration links and phone numbers of past events are left out.
 */
import { dated, type Story } from "@/data/stories";
import { pic } from "./pic";

const photo = (name: string, alt: string) => ({ src: pic(`news/${name}`), alt });
const poster = (name: string, alt: string) => ({ ...photo(name, alt), poster: true });

/** `topic` is a department's id, or "faculty" for what the whole faculty does together. */
const stories: Story[] = [
  {
    slug: "sgt-university-prodigy-code-club-ai-education-sessions-2026", date: "2026-03-10", topic: "faculty",
    title: "Durable value in the age of AI excitement",
    summary: "Mr. Ritavan, an author and investor based in Munich, led two sessions on AI: one for students and one for teachers.",
    photo: photo("ai-sessions", "Four men in front of the session’s title slide, one of them holding a memento"),
    text: [
      "On 10 March 2026 the Prodigy Club and the CODE Club of the School of Engineering and Technology held two interactive sessions with Mr. Ritavan, an author and investor based in Munich, Germany.",
      { h: "For students" },
      "The first session, “Durable Value in the Age of AI Excitement”, was about preparing for technology that changes quickly. Mr. Ritavan asked students to build structured answers to problems instead of following trends, to hold on to strong values, and to keep their knowledge up to date. The talk also covered the shift from deep learning to reinforcement learning, and what it may mean for careers.",
      { h: "For teachers" },
      "The second, “Purpose of Education in the Age of AI Excitement”, turned to teaching. Faculty members discussed the move from teacher-centred to student-centred learning, with open discussion, critical thinking and problem-based work, and the responsible use of AI tools in class.",
    ],
  },
  {
    slug: "sgt-university-ramanujan-legacy-conference-2026-mathematics", date: "2026-03-07", topic: "mathematics",
    title: "Ramanujan’s Legacy: a two-day conference",
    summary: "Number theory, mock theta functions, continued fractions and a session on Vedic mathematics.",
    photo: photo("ramanujan", "Guests on stage with a young student holding a certificate at the Ramanujan’s Legacy conference"),
    text: [
      "The two-day conference “Ramanujan’s Legacy: Inspiring Future Generations in Mathematics and Beyond” brought academics, researchers and students together over the work of Srinivasa Ramanujan and what it means for mathematics today.",
      "After the inauguration, a keynote and a plenary talk took up advanced number theory and mock theta functions. Technical sessions followed on number theory, machine learning applications and computational mathematics.",
      "The second day had invited talks on Ramanujan sums, continued fractions, optimisation techniques and mathematical analysis. A session on Vedic mathematics looked at computation in India’s own mathematical tradition. The conference closed with a valedictory session that summed up its outcomes.",
    ],
  },
  {
    slug: "seminal-international-nanoscience-conference", date: "2025-11-12", topic: "physics",
    title: "INNOST NANO‑2025, an international nanoscience conference",
    summary: "Nanomaterials, nano devices and smart technologies: the conference was called for 12 to 14 November 2025 at SGT University.",
    photo: poster("innost-nano", "Banner of the INNOST NANO‑2025 international conference, with its speakers"),
    text: [
      "The International Conference on Innovations in Nanomaterials, Nano Devices and Smart Technologies, INNOST NANO‑2025, was called for 12 to 14 November 2025 at SGT University, Gurugram.",
      "Academics, researchers and industry professionals were invited to share theoretical and applied research in:",
      { ul: ["Nanomaterials and nano devices", "Smart technologies", "Sustainable polymers", "Biomaterials", "Biotechnology and medical sciences"] },
    ],
  },
  {
    slug: "quality-statistics-data-everyone", date: "2025-10-27", topic: "mathematics",
    title: "Quality statistics and data for everyone",
    summary: "A hands-on session in R Studio for World Statistics Day, with Dr. Gulab Singh.",
    photo: poster("statistics-day", "Poster for the session Quality Statistics and Data for Everyone, with Dr. Gulab Singh"),
    text: [
      "The Department of Mathematics and its Bhaskara Association marked World Statistics Day on 27 October 2025 with a hands-on training session led by Dr. Gulab Singh.",
      "Students worked in R Studio, trying out statistical tools and methods of data analysis for themselves, and asked about their use in the real world.",
      "The department plans to follow it with more advanced workshops on R and data analytics, and to encourage small research projects that use statistical modelling.",
    ],
  },
  {
    slug: "mathematical-thinking-ml-ai", date: "2025-05-16", topic: "mathematics",
    title: "Mathematical thinking for the ML and AI world",
    summary: "Dr. Agraj Gupta of Publicis Sapient showed how mathematics supports machine learning.",
    photo: poster("ml-ai", "Poster for the session Mathematical Thinking for ML and AI World, with Dr. Agraj Gupta"),
    text: [
      "The Department of Mathematics and its Bhaskara Club held a hands-on training session on 16 May 2025 with Dr. Agraj Gupta, Senior Associate Data Engineer at Publicis Sapient, Gurugram.",
      "Prof. (Dr.) Bhoopesh Kumar Sharma, the dean, opened the session and welcomed the guest with a memento and a sapling. Dr. Gupta then shared practical examples of how mathematical thinking supports machine learning and AI. Dr. Mohammad Asim gave the vote of thanks.",
    ],
  },
  {
    slug: "environmental-fest-2025", date: "2025-04-18", topic: "environment",
    title: "Environmental Fest, with the Waterman of India",
    summary: "Dr. Rajendra Singh on reviving rivers: “Water is climate, and the climate is water.”",
    photo: poster("environmental-fest", "Poster for the Environmental Fest, with its chief guest Dr. Rajendra Singh"),
    text: [
      "Dr. Rajendra Singh, known as the Waterman of India and a winner of the Stockholm Water Prize and the Ramon Magsaysay Award, was chief guest at Environmental Fest 2025. The Kadam Club of the Department of Environmental Science organised it with the academic club Anvaya.",
      "More than 150 people from different universities joined an interactive session on 40 years of work with rural communities. Dr. Singh explained how rivers can be revived and water saved when a community takes part, drawing on geomorphology, geohydrology and agriculture. “Water is climate,” said Dr. Singh, “and the climate is water.”",
      "The talk also set apart shiksha, education, from vidya, knowledge, and told how rural women had helped bring farmers and young people without hope back into the mainstream.",
      "The day ended with prizes for the Battle of Ideas, the EcoQuest quiz, and the poster and reel competitions.",
    ],
  },
  {
    slug: "international-women-day-2024", date: "2024-03-07", topic: "faculty",
    title: "International Women’s Day 2024",
    summary: "“Investing in women: accelerate progress”, with the CEO of Space Telelink as chief guest.",
    photo: poster("womens-day-2024", "Poster for International Women’s Day 2024, with chief guest Ms. Deepika Kadian"),
    text: [
      "The Prodigy Club celebrated International Women’s Day on 7 March 2024 in the Shooting Hall, A Block. The year’s theme was “Investing in women: accelerate progress”.",
      "Ms. Deepika Kadian, CEO of Space Telelink Ltd., Gurugram, spoke about women’s leadership and entrepreneurship. Dr. Radhika of the Faculty of Dental Sciences spoke about women’s health and empowerment.",
      "Around 150 undergraduate and postgraduate students attended. There were games for students and faculty, gifts for the women who teach here, and a mimicry act by Ms. Shalini, an M.Sc. Forensic Science student.",
    ],
  },
  {
    slug: "national-science-day-2024", date: "2024-02-28", topic: "faculty",
    title: "National Science Day 2024",
    summary: "A talk on quantum thermometers from the CSIR-National Physical Laboratory, then a science hackathon.",
    text: [
      "The Prodigy Club and the Institution’s Innovation Council celebrated National Science Day 2024 on the theme “Indigenous Technology for Viksit Bharat”.",
      "Prof. (Dr.) D. D. Shivagan, Senior Principal Scientist and head of Temperature and Humidity Metrology at the CSIR-National Physical Laboratory, New Delhi, spoke on “Quantum Metrology: Towards Indigenous Development of Quantum Thermometers”: the standards behind measurement, how quantum thermometers are being developed, and their advantages.",
      "Students then competed in video making, a science hackathon and tech dumb charades. More than 140 students, research scholars and faculty members took part.",
    ],
  },
  {
    slug: "races-2024", date: "2024-02-23", topic: "chemistry",
    title: "RACES 2024: recent advances in chemical and environmental sciences",
    summary: "An international conference with more than 100 posters, 40 oral papers and 20 invited lectures.",
    photo: photo("races", "Delegates and faculty at the RACES 2024 conference"),
    gallery: [poster("races-poster", "Poster for RACES 2024, on green approaches for sustainable development")],
    text: [
      "The Departments of Chemistry and Environmental Science held the International Conference on Recent Advances in Chemical and Environmental Sciences, RACES 2024, on 23 and 24 February 2024, with IFFCO, the American Chemical Society and Sanrachna. Its theme was “Green Approaches for Sustainable Development”, and more than 200 people took part.",
      "Prof. (Dr.) Vinod Kumar Jain was chief guest at the inauguration, with Dr. S. D. Attri as guest of honour. Keynote speakers Prof. (Dr.) Nisheeth Desai, Prof. (Dr.) Prabuddha Ganguli and Prof. (Dr.) Unnat Pandit spoke on subjects from green chemistry to intellectual property in sustainable energy.",
      { h: "Two days in numbers" },
      { ul: ["20 invited lectures, some given online from South Korea and South Africa", "More than 100 posters", "40 oral research papers", "A discussion on nano-urea with an IFFCO delegation, moderated by Prof. Amogh Dev Rai"] },
      "Prof. (Dr.) B. D. Malhotra and Dr. B. Sengupta were guests at the valedictory session, where the best posters and papers received awards and cash prizes.",
    ],
  },
  {
    slug: "inara-2023", date: "2023-09-25", topic: "faculty",
    title: "INARA 2023, the freshers’ party",
    summary: "A hip-hop welcome for the new undergraduate and postgraduate batch.",
    photo: photo("inara", "Students and faculty together on the stage at the INARA 2023 freshers’ party"),
    text: [
      "INARA 2023 welcomed the year’s new undergraduate and postgraduate students on 25 September 2023, in the Shooting Hall, A Block. Hip-hop culture was the theme.",
      "The evening began with a tikka ceremony and the lighting of the lamp. A classical dance opened the performances, followed by a hip-hop fashion show, dance and games.",
      "Titles went to Mr. and Miss Charming, Mr. and Miss Talented, and Mr. and Miss Fresher. Dr. Mandeep Kaur, Head of the Department of Forensic Science, gave the vote of thanks.",
    ],
  },
  {
    slug: "confluentia-2023", date: "2023-05-06", topic: "faculty",
    title: "Confluentia 2023, the alumni meet",
    summary: "More than 60 graduates of the 2015 to 2022 batches came back to meet each other and today’s students.",
    photo: poster("confluentia", "Poster for the alumni meet Confluentia 2023"),
    text: [
      "The faculty held its alumni meet on 6 May 2023, for the batches that graduated between 2015 and 2022. More than 60 alumni of its undergraduate, postgraduate and doctoral programmes attended.",
      "It was a day to find old classmates, celebrate what each had done since, and help present students see where their studies could lead. Alumni talked about their work and life, and answered students’ questions about openings in their fields.",
      "Dr. Priyanka Verma and Dr. M. Asim opened the programme, and Dr. Anjaneyulu Bendi, Head of the Department of Chemistry, gave the vote of thanks.",
    ],
  },
  {
    slug: "translational-health-science-and-technology-institute-thsti-faridabad", date: "2023-04-05", topic: "chemistry",
    title: "A research lab visit to THSTI, Faridabad",
    summary: "The Lavoisier Association took students to the Translational Health Science and Technology Institute.",
    photo: poster("thsti", "Poster for the research lab visit to the Translational Health Science and Technology Institute"),
    text: ["The Lavoisier Association and the American Chemical Society’s international student chapter organised a research lab visit to the Translational Health Science and Technology Institute (THSTI), Faridabad, on 5 April 2023, under the Institution’s Innovation Council."],
  },
  {
    slug: "two-days-workshop-on-mobile-forensics", date: "2023-03-31", topic: "forensic",
    title: "Two days of mobile forensics",
    summary: "A workshop with Mr. Ashish Singh Kuntal, Director of Hawk Eye Forensic, Noida.",
    photo: poster("mobile-forensics", "Poster for the two-day workshop on mobile forensics, with Mr. Ashish Singh Kuntal"),
    text: ["The 360° Forensic Association of the Department of Forensic Science held a two-day workshop on mobile forensics on 31 March and 1 April 2023, with Hawk Eye Forensic, Noida. The resource person was its director, Mr. Ashish Singh Kuntal."],
  },
  {
    slug: "basic-quantum-mechanics", date: "2023-03-20", topic: "physics",
    title: "Basic quantum mechanics, with Prof. Ajoy Ghatak",
    summary: "A workshop led by the former IIT Delhi professor and winner of the Shanti Swarup Bhatnagar Award.",
    photo: poster("quantum", "Poster for the workshop Basic Quantum Mechanics, with Prof. Ajoy Ghatak"),
    text: [
      "The Savant Association of the Department of Physics invited Prof. (Dr.) Ajoy Ghatak to lead a workshop on the foundations of quantum mechanics on 20 March 2023.",
      { ul: ["Session one: wave-particle duality, the evolution of quantum theory and the Schrödinger equation", "Session two: simple solutions of the Schrödinger equation, and what they mean physically"] },
      "Prof. Ghatak is a former President of the National Academy of Sciences, Prayagraj, and a former Professor of Physics at IIT Delhi. Honours include the SPIE Educator Award (2008), the OSA Esther Hoffman Beller Award (2003) and the CSIR S. S. Bhatnagar Award (1979).",
    ],
  },
  {
    slug: "international-womens-day-2023", date: "2023-03-06", topic: "faculty",
    title: "International Women’s Day 2023",
    summary: "A programme on women in science, with the Atal Community Innovation Centre.",
    photo: poster("womens-day-2023", "Poster for International Women’s Day 2023, a focus on women empowerment"),
    text: [
      "The faculty and its Prodigy Association joined the Atal Community Innovation Centre at SGT University to celebrate International Women’s Day on 6 March 2023, with a focus on women’s empowerment.",
      "Women are still under-represented in science: by the UNESCO Institute for Statistics’ count, they are fewer than 30% of the world’s researchers. The programme was about changing that.",
    ],
  },
  {
    slug: "national-science-day-2023", date: "2023-02-28", topic: "faculty",
    title: "National Science Day 2023",
    summary: "Invited talks from INMAS, DRDO and the University of Kent, on global science for global wellbeing.",
    photo: poster("science-day-2023", "Poster for the National Science Day 2023 invited talks"),
    text: [
      "The Prodigy Association and the American Chemical Society’s student chapter held invited talks on 28 February 2023 for National Science Day, whose theme was “Global Science for Global Wellbeing”.",
      { ul: ["Dr. Shubhra Chaturvedi, scientist at INMAS, DRDO, Delhi", "Dr. Robert Green, forensic scientist, University of Kent, Canterbury, UK"] },
    ],
  },
  {
    slug: "world-wetland-day-2023", date: "2023-02-02", topic: "environment",
    title: "A visit to Sultanpur for World Wetlands Day",
    summary: "The Kadam Association’s educational visit to the wetland near Gurugram.",
    photo: poster("wetlands-day", "Poster for the visit to Sultanpur Wetland, with photographs of its birds"),
    text: ["The Kadam Association of the Department of Environmental Science organised an educational visit to the Sultanpur wetland for World Wetlands Day 2023."],
  },
];

export const news = dated("/science/news-and-events", stories);

/**
 * News and events, from the school's pages on sgtuniversity.ac.in/education/news-and-events, read 29 Dec 2026.
 * Every fact is the site's own, told briefly in plain English. Dates follow the event's poster where the page
 * disagrees with it (Resume Writing and Personality Development were in 2023, not 2024).
 */
import { dated, type Story } from "@/data/stories";
import { pic } from "./content";

const photo = (name: string, alt: string) => ({ src: pic(`news/${name}`), alt });
const poster = (name: string, alt: string) => ({ ...photo(name, alt), poster: true });

const field = "In the villages", talk = "Talks and workshops", days = "Awareness days", life = "Student life";
export const topics = [field, talk, days, life];

const stories: Story[] = [
  {
    slug: "hindi-diwas", date: "2025-09-16", topic: life, lang: "hi",
    title: "हिंदी दिवस",
    summary: "हिंदी भाषा दीवार, हिंदी प्रतिभा खोज, हिंदी तकनीकी मेला और अनुवाद मैराथन।",
    photo: poster("hindi-diwas", "हिंदी दिवस समारोह का पोस्टर"),
    text: [
      "16 सितंबर 2025 को एसजीटी विश्वविद्यालय के शिक्षा संकाय ने हिंदी दिवस मनाया। विभिन्न संकायों के छात्रों ने हिंदी भाषा दीवार, हिंदी प्रतिभा खोज, हिंदी तकनीकी मेला और अनुवाद मैराथन जैसी प्रतियोगिताओं में भाग लिया।",
      "कार्यक्रम का उद्देश्य हिंदी के प्रति सम्मान व्यक्त करना और छात्रों को अपनी भाषाई प्रतिभा निखारने का मंच देना था।",
      "प्रोफेसर (डॉ.) बरखा भटनागर, सुश्री पूनम तलवार और श्री प्रवीण कुमार जाट निर्णायक थे। हर प्रतियोगिता में प्रथम, द्वितीय और तृतीय स्थान पाने वाले छात्रों को सम्मानित किया गया।",
    ],
  },
  {
    slug: "empowering-excellence", date: "2025-09-10", topic: talk,
    title: "Mastering the art of transformational teaching",
    summary: "A seminar with Mrs. Aparna Erry, Principal of DAV Public School, Sector 14, Gurugram.",
    photo: poster("empowering", "Poster for the seminar Empowering Excellence, with Mrs. Aparna Erry"),
    text: [
      "“Empowering Excellence: Mastering the Art of Transformational Teaching” was a seminar about success in mainstream education, held on 10 September 2025.",
      "Mrs. Aparna Erry, Principal of DAV Public School, Sector 14, Gurugram, spoke about the teacher’s part in making learning meaningful, and the need for new approaches. Students and faculty joined the discussion.",
      "Prof. (Dr.) Kavita Varma, the dean, convened the seminar. Dr. Manita Devi and Ms. Priyanka Yadav coordinated it, with students Ishu (D.Ed.) and Shivani (B.Ed.).",
    ],
  },
  {
    slug: "bond-beyond-books", date: "2025-09-04", topic: life,
    title: "Bond beyond books",
    summary: "Teachers against students, at chess, carrom and table tennis.",
    photo: photo("bond-chess", "A teacher and a student playing chess while others watch"),
    gallery: [photo("bond-carrom", "Students and a teacher around a carrom board")],
    text: [
      "On 4 September 2025, the day before Teachers’ Day, teachers and students spent the day playing indoor games together: chess, carrom, table tennis and more.",
      "The idea was simple. Teamwork and time together outside class make for better relationships inside it. Mr. Parveen Kumar Jat coordinated the day, with Prof. (Dr.) Madhavi Sharma and Mr. Ravinder Saini as conveners.",
    ],
  },
  {
    slug: "farewell-party-2025", date: "2025-06-02", topic: life,
    title: "Farewell 2025: Memory Lane, Fly to Wing",
    summary: "Performances, games and a few emotional speeches for the outgoing batch.",
    photo: photo("farewell-titles", "Six graduating students in sashes, holding their gifts"),
    gallery: [photo("farewell-lamp", "Faculty members lighting the lamp at the farewell")],
    text: [
      "The Departments of Education and Special Education said farewell to their outgoing students on 2 June 2025, on the theme “Memory Lane, Fly to Wing”.",
      "There were cultural performances, games and speeches from both sides. Outgoing students shared their memories and thanked their teachers and classmates. Ms. Poonam Talwar and Ms. Priyanka Yadav coordinated the event.",
    ],
  },
  {
    slug: "alumni-spotlight-success-stories", date: "2025-06-02", topic: life,
    title: "Alumni spotlight: two teachers come back",
    summary: "Ms. Raveena and Ms. Himanshi Rohilla on the way from the classroom here to classrooms of their own.",
    photo: photo("alumni", "Alumni, students and faculty together after the session"),
    gallery: [photo("alumni-award", "An alumna receiving a memento from a faculty member")],
    text: [
      "Two alumnae who now teach came back on 2 June 2025 to talk with students, in a session held with the Alumni Association:",
      { ul: ["Ms. Raveena, Special Education Teacher, B.V.M. Public School, Delhi", "Ms. Himanshi Rohilla, PRT Teacher, Alpine Convent School, Gurugram"] },
      "They described their journeys, how the university had shaped them, and what teaching is like in practice. Students had plenty of questions. Ms. Poonam Talwar and Mr. Sharvan Kumar coordinated the session.",
    ],
  },
  {
    slug: "cbr-programme-in-sadhrana", date: "2025-03-26", topic: field,
    title: "Community-based rehabilitation in Sadhrana",
    summary: "40 students went from house to house and identified eight key special needs in the village.",
    photo: photo("sadhrana", "Students and villagers outside the anganwadi centre in Sadhrana"),
    gallery: [photo("sadhrana-visit", "Faculty members meeting villagers beside a painted wall")],
    text: [
      "The Department of Special Education held a community-based rehabilitation programme in Sadhrana, Gurugram, on 26 March 2025, with Udaan School for Experiential Learning and SVSP, the university’s outreach programme.",
      "40 students did fieldwork in the village and identified eight key special needs. The programme covered vocational training, skill development, accessibility and inclusive education, and made the case for equal opportunities.",
      "Ms. Priyanka Yadav, Ms. Poonam Talwar and Mr. Awadhesh Yadav coordinated it, guided by Prof. (Dr.) Madhavi Sharma and Mr. Ravinder Saini.",
    ],
  },
  {
    slug: "community-based-rehabilitation-programme", date: "2025-03-20", topic: field,
    title: "Community-based rehabilitation in Dhankot",
    summary: "Four children with special needs were identified, and their families told where to find help.",
    photo: photo("dhankot", "Students with the programme’s banner under a tree in Dhankot"),
    gallery: [photo("dhankot-talk", "Students talking to a health worker at her desk")],
    text: [
      "A team of 40 students visited Dhankot, Gurugram, on 20 March 2025 to talk with the community about special education and inclusive support. The Department of Special Education ran the programme with Udaan School for Experiential Learning and SVSP.",
      "They identified four children with special needs, and guided their families on the education and specialised services available at Udaan. Mr. Parveen Kumar Jat and Dr. Chandan Kumar Dubey coordinated the visit.",
    ],
  },
  {
    slug: "from-stress-to-success", date: "2025-02-10", topic: talk,
    title: "From stress to success",
    summary: "An expert talk on finding your stressors and coping with them, with Dr. Vikas Sharma.",
    photo: poster("stress-success", "Poster for the expert talk From Stress to Success, with Dr. Vikas Sharma"),
    text: [
      "The Department of Special Education and the Department of Clinical Psychology held an expert talk on stress and mental health on 10 February 2025, with Dr. Vikas Sharma.",
      "About 40 students and faculty members learnt to identify what causes them stress, and how to cope with it: managing time, practising mindfulness and building healthy habits. Mr. Ravinder Saini and Ms. Poonam Talwar coordinated the event.",
    ],
  },
  {
    slug: "hands-on-basic-training-on-self-defence", date: "2025-02-06", topic: talk,
    title: "Self-defence, hands on",
    summary: "Capt. Jaipreet Joshi (Retd.), founder of FITCOMB, taught 60 students and teachers the basics.",
    photo: photo("self-defence", "Capt. Jaipreet Joshi demonstrating a hold with a student"),
    gallery: [photo("self-defence-guest", "The dean welcoming Capt. Jaipreet Joshi with a plant")],
    text: [
      "To mark National Girl Child Day, the Qabil academic club and Udaan School for Experiential Learning organised basic training in self-defence on 6 February 2025.",
      "Capt. Jaipreet Joshi (Retd.), founder and chief mentor of FITCOMB, taught practical techniques and talked about staying safe. 60 students and faculty members took part. Ms. Poonam Talwar, Ms. Priyanka Yadav and Mr. Parveen Kumar Jat organised the session.",
    ],
  },
  {
    slug: "national-level-webinar", date: "2025-01-24", topic: talk,
    title: "AI and education: keeping people in charge",
    summary: "A national webinar with the Composite Regional Centre, Chhatarpur, for the International Day of Education.",
    photo: photo("webinar", "The webinar on screen, with a slide on education from 1.0 to 5.0"),
    text: [
      "The Composite Regional Centre for Persons with Disabilities, Chhatarpur, and SGT University held a national webinar for the International Day of Education on 24 January 2025. Its theme was “AI and Education: Preserving Human Agency in a World of Automation”.",
      "Mr. Rajmani Pal, Director of the centre, welcomed everyone. Mr. Parveen Kumar Jat of the Department of Special Education then traced education from the gurukul to today’s human-centred approaches, “from Education 1.0 to Education 5.0”, taking in inclusive education, Indian Sign Language and digital learning.",
      "Over 100 people joined from across India, among them rehabilitation professionals from the centre and the school’s faculty.",
    ],
  },
  {
    slug: "envisioning-inclusive-futures", date: "2024-11-22", topic: talk,
    title: "Envisioning Inclusive Futures: an international conference",
    summary: "Three days on innovative paradigms in global education, with speakers from Minnesota and Keele.",
    photo: photo("futures", "Delegates, speakers and faculty together on stage at the conference"),
    gallery: [photo("futures-stage", "Speakers seated on a stage decorated with marigolds"), photo("futures-award", "A guest receiving a memento on stage"), photo("futures-guests", "Prof. Christopher Johnstone with a fellow guest")],
    text: [
      "The International Conference on Envisioning Inclusive Futures: Exploring Innovative Paradigms in Global Education was held from 22 to 24 November 2024.",
      { h: "Who spoke" },
      { ul: ["Prof. (Dr.) Christopher Johnstone, University of Minnesota, USA", "Prof. (Dr.) Aneta Hayes, Keele University, UK", "Dr. Sharanjeet Kaur, Chairperson, Rehabilitation Council of India", "Prof. Mohammad Miyan, former Vice Chancellor, Maulana Azad National Urdu University, Hyderabad", "Prof. (Dr.) Anita Rastogi, Jamia Millia Islamia", "Ms. V. R. P. Sheilaja Rao, former Head of Department, NIEPID"] },
      "They discussed how teaching can be made accessible and fair, across countries and kinds of institution, and what can be done about it in practice. On the second evening, students of the school gave a programme of traditional Indian performances.",
      "The Vice Chancellor, Prof. (Dr.) Madan Mohan Chaturvedi, inaugurated the conference with senior members of the university, and the dean, Prof. (Dr.) Madhavi Sharma, welcomed the guests.",
    ],
  },
  {
    slug: "strategic-question-design", date: "2024-10-04", topic: talk,
    title: "How to ask a better question",
    summary: "Dr. Amit Ahuja on Bloom’s taxonomy, and writing questions that make students think.",
    photo: photo("question-design-2", "Dr. Amit Ahuja receiving a certificate from the dean"),
    text: [
      "Dr. Amit Ahuja of Guru Gobind Singh Indraprastha University, Delhi, led a workshop for educators: “Strategic Question Design: Advancing Learning Using Bloom’s Taxonomy”.",
      "Dr. Ahuja took the group through the taxonomy’s six levels, remember, understand, apply, analyse, evaluate and create, and how each leads to a different kind of question. Participants then practised writing questions of their own, for basic understanding and for harder problem-solving.",
    ],
  },
  {
    slug: "entrepreneurial-excellence", date: "2024-09-14", topic: talk,
    title: "Life skills for a start-up",
    summary: "A day’s workshop with Dr. Dinesh Kumar, Principal, DIET, R. K. Puram, Delhi.",
    photo: photo("life-skills", "Students, faculty and the speaker together after the workshop"),
    gallery: [poster("life-skills-poster", "Poster for the workshop Entrepreneurial Excellence, with Dr. Dinesh Kumar")],
    text: [
      "The academic associations Tutelage and Qabil held a workshop on 14 September 2024: “Entrepreneurial Excellence: Mastering Life Skills for Startup Success”.",
      "Dr. Dinesh Kumar, Principal of the District Institute of Education and Training (DIET), R. K. Puram, Delhi, taught ways to build the life skills that a founder needs, with activities through the day. Prof. (Dr.) Madhavi Sharma opened the workshop.",
    ],
  },
  {
    slug: "mission-life-e-waste-management", date: "2024-09-11", topic: talk,
    title: "Mission LiFE and e-waste",
    summary: "What happens to old electronics, and how to dispose of them properly, with Dr. Renu Sharma.",
    photo: photo("e-waste", "The dean presenting a memento to Dr. Renu Sharma"),
    text: [
      "Dr. Renu Sharma led a workshop on sustainable living and electronic waste on 11 September 2024, under the academic associations Tutelage and Qabil.",
      "Students learnt about the hazards of e-waste, how it is recycled and how to dispose of it, then worked on habits they could change themselves. Dr. Neha Sharma coordinated the event. After the students’ feedback, another session is planned.",
    ],
  },
  {
    slug: "inaugration-sparsh-centre-and-library-report", date: "2024-09-09", topic: field,
    title: "A SPARSH centre and a library open in Makrola",
    summary: "SGT ka SPARSH, for the village’s students, and Shiksha Sadan, a library for them to study in.",
    photo: photo("sparsh-opening", "Villagers and faculty cutting the ribbon at the centre in Makrola"),
    gallery: [photo("sparsh-women", "Women of the village at the opening"), photo("sparsh-speaker", "Mr. Sunil Jaglan speaking at the opening"), photo("sparsh-group", "Students, villagers and faculty together at the centre")],
    text: [
      "The School of Education, working with the university’s 18 faculties, has started two projects in the village of Makrola.",
      { h: "SGT ka SPARSH" },
      "The centre helps students with behavioural, educational, family and medical issues, and offers counselling. It also runs guidance and training for parents, teachers and school staff.",
      { h: "Shiksha Sadan" },
      "The library gives the village’s students the books and learning material they need, and help when they are stuck.",
      { h: "Stree Kitchen" },
      "Alongside them runs Stree Kitchen, a project to improve the income and standing of rural women, with the departments of nutrition, tourism and agriculture.",
      "Mr. Sunil Jaglan, Professor of Practice, is the convener, with Prof. (Dr.) Madhavi Sharma as co-convener.",
    ],
  },
  {
    slug: "report-on-induction-programme-2024", date: "2024-08-21", topic: life,
    title: "Six days of induction, 2024",
    summary: "New B.Ed. and D.Ed. students met their teachers, the campus and a magic show.",
    photo: photo("induction-trip", "New students outside Rangmanch Farms on the excursion"),
    gallery: [photo("induction-dean", "The dean, Prof. (Dr.) Madhavi Sharma, speaking to new students"), photo("induction-craft", "Students looking at the work from the art and craft competition")],
    text: [
      "New students of the B.Ed., B.Ed. Special Education and D.Ed. Special Education programmes had six days of induction, from 21 to 27 August 2024.",
      { ul: [
        "21 August: a welcome from the dean and the Vice Chancellor, introductions, and an outline of the syllabus and examinations",
        "22 August: a tour of the campus, from the simulation lab and central library to the hostels and playgrounds",
        "23 August: an excursion to Rangmanch Farms, with swimming, a rain dance, a puppet show and magic",
        "24 August: careers and placement, talks by Dr. Sumini Prakash and Ms. Reeta Chandra, and an art and craft competition",
        "26 August: the learning management system, and a talk by alumnae Ms. Bharti and Ms. Neha Tehlan",
        "27 August: student clubs, and research and development with Dr. Barkha Bhatnagar",
      ] },
      "Mr. Ravinder Saini coordinated the programme.",
    ],
  },
  {
    slug: "sgt-ka-sparsh-assessment-camp-at-makrola", date: "2024-05-22", topic: field,
    title: "SPARSH assesses 76 pupils in Makrola",
    summary: "A starting point for each pupil from Class 6 to 12, so that the help can be planned.",
    photo: photo("makrola", "Pupils of the Makrola school with the assessment team"),
    gallery: [photo("makrola-class", "Pupils writing on the floor of the school’s veranda")],
    text: [
      "On 22 May 2024 a team from the university assessed 76 pupils from Classes 6 to 12 at the Government Senior Secondary School in Makrola, about five kilometres from campus. Their results give a baseline for planning each pupil’s development.",
      "The headmistress and the sarpanch helped to arrange the day, and the school has set aside a room for future SPARSH work.",
      "Faculty from Education, Behavioural Sciences, and Naturopathy and Yogic Sciences worked together, with students Ms. Lalita and Ms. Neha. Mr. Sunil Jaglan and Prof. (Dr.) Madhavi Sharma coordinated the programme.",
    ],
  },
  {
    slug: "assessment-camp-for-screening-and-identifying-specific-conditions-in-children-with-special-needs", date: "2024-05-16", topic: field,
    title: "A two-day assessment camp, with Udaan",
    summary: "50 children from nearby villages came with their parents to be screened.",
    photo: poster("camp-2024", "Poster for the assessment camp of 16 and 17 May 2024"),
    text: [
      "The Department of Special Education held an assessment camp on 16 and 17 May 2024, under Udaan and with the Internal Quality Assurance Cell. 50 children with special needs came with their parents.",
      "They came from villages the school had visited earlier in the year: Baslambi, Kheda Khurampur, Gadoli Khurd, Mundakhera and Sultanpur, along with the Farukhnagar special school. Children from the Literacy India Mission were assessed for learning difficulties.",
      "Student teachers learnt to screen for specific conditions and to use the diagnostic tools, and met educators from other institutions. Mr. Parveen Kumar Jat kept in touch with the villages; Mr. Abhra Mukhopadhyay and Mr. Chandan Kumar Dubey coordinated the camp.",
    ],
  },
  {
    slug: "cbr-report-visit-to-gadoli-khurd-village", date: "2024-05-06", topic: field,
    title: "A field visit to Gadoli Khurd",
    summary: "59 student teachers met doctors, ASHA workers and families, and screened 15 children.",
    photo: photo("gadoli", "Student teachers with their banner outside the government school in Gadoli Khurd"),
    gallery: [photo("gadoli-school", "The team with teachers outside the village school")],
    text: [
      "59 student teachers went to Gadoli Khurd on 6 May 2024 to screen and identify children and young adults with special needs. They spoke with villagers, health centre doctors, anganwadi and ASHA workers, and the school.",
      "15 children were identified, with conditions that included intellectual disability, autism, hearing impairment, deafblindness, blindness and cerebral palsy. Their families were told about the services at Udaan and invited to bring them.",
      "Mr. Parveen Kumar Jat and Dr. Sarfaraz Equbal coordinated the visit, under SVSP and the Institution’s Innovation Council.",
    ],
  },
  {
    slug: "cbr-report-visit-to-mundakhera-village", date: "2024-05-03", topic: field,
    title: "Listening to families in Mundakhera",
    summary: "45 student teachers heard what it takes to bring up a child with a disability.",
    photo: photo("mundakhera", "Student teachers with their banner on the road into Mundakhera"),
    gallery: [photo("mundakhera-school", "The team at the gate of the government school in Mundakhera")],
    text: [
      "45 student teachers visited Mundakhera on 3 May 2024 with the academic associations Qabil and Tutelage, to hear what the village thinks about inclusive development.",
      "They talked with families about bringing up a member with a disability, day to day, and told them about the services at Udaan. Mr. Parveen Kumar Jat and Mr. Kishan Lal Bairwa coordinated the visit.",
    ],
  },
  {
    slug: "cbr-report-kheda-khurampur", date: "2024-04-26", topic: field,
    title: "Village inclusion in Kheda Khurampur",
    summary: "20 children identified door to door, and an agreement to send them to Udaan for therapy.",
    photo: photo("khurampur", "The team under the welcome arch of Khurampur village"),
    gallery: [photo("khurampur-group", "Students and villagers with the banner under a neem tree")],
    text: [
      "On 26 April 2024, 43 students went to Kheda Khurampur, 15 km from campus, for a day of “bridging communities and abilities”. Going from door to door, and talking with the village’s ICDS and anganwadi workers, they identified 20 children with special needs.",
      "The health and anganwadi workers explained how they find such children and support them at home. The village’s teachers learnt about Udaan, and agreed to send children there for therapy.",
      "Mr. Parveen Kumar Jat coordinated the programme with Mr. Awadhesh Kumar Yadav.",
    ],
  },
  {
    slug: "education-cum-excursion-trip", date: "2024-04-02", topic: life,
    title: "To Himachal, to learn and to raft",
    summary: "38 students visited two rehabilitation centres, then went on to Manali and Kasol.",
    photo: photo("himachal-raft", "Students in front of rafts on the bank of the river"),
    gallery: [photo("himachal-chetna", "Students inside the Chetna institute in Bilaspur"), photo("himachal-crc", "Students outside the Composite Regional Centre, Sundernagar"), photo("himachal-bus", "The group beside the bus before leaving campus")],
    text: [
      "38 students and four teachers left campus on the evening of 2 April 2024, and came back on 7 April.",
      { h: "Bilaspur" },
      "At the Chetna Rehabilitation and Research Centre they saw therapy stations, a sensory park, a digital classroom, and children weaving and making art. Dr. Arun Kumar, the director, and his colleagues showed them round.",
      { h: "Sundernagar" },
      "The next day they visited the Composite Regional Centre for Persons with Disabilities with Dr. Rakesh Kumar Awasthi, and learnt how a case history is taken, how therapy works and how a one-to-one session is taught.",
      { h: "Manali and Kasol" },
      "Then came zip-lining, river rafting and snow in Manali, a camp in Kasol, and a visit to the gurudwara at Manikaran.",
      "Mr. Parveen Kumar Jat coordinated the tour, with Ms. Poonam Talwar, Ms. Priyanka Yadav and Mr. Abhra Mukhopadhyay.",
    ],
  },
  {
    slug: "celebration-of-autism-day-2024", date: "2024-04-02", topic: days,
    title: "World Autism Awareness Day at Khushboo",
    summary: "Songs, dance, games and gifts at the Khushboo Welfare Society, Gurugram.",
    photo: photo("autism-2024", "Students and pupils together at the Khushboo Welfare Society"),
    text: [
      "The academic clubs Qabil and Tutelage marked World Autism Awareness Day 2024 at the Khushboo Welfare Society, a special school in Sector 10A, Gurugram. The theme was “Moving from Surviving to Thriving”.",
      "The school’s pupils sang and danced for their guests. Then everyone played: ball in the basket, spoon balancing, a hurdle race and musical chairs, with gifts at the end. The principal, Mr. Vijay Pal, was chief guest. Ms. Poonam Talwar and Mr. Sandeep Kumar coordinated the day.",
    ],
  },
  {
    slug: "expert-talk-on-empowering-purple-day-for-epilepsy-awareness", date: "2024-03-26", topic: days,
    title: "Purple Day for epilepsy awareness",
    summary: "An expert talk with Dr. Vinika Chaudhary, on a day when the world wears purple.",
    photo: poster("purple-day", "Poster for the talk Empowering Purple Day for Epilepsy Awareness"),
    text: [
      "Purple Day falls on 26 March every year. Around the world, people wear purple to raise awareness of epilepsy, a neurological disorder that affects millions, and to put an end to the myths about it.",
      "The Department of Special Education marked it in 2024 with an expert talk on epilepsy, and on how education, advocacy and community can support the people who live with it.",
    ],
  },
  {
    slug: "workshop-on-stress-management", date: "2024-03-19", topic: talk,
    title: "A workshop on stress management",
    summary: "Where stress comes from and what to do about it, with Dr. Farhat Jahan.",
    photo: poster("stress", "Poster for the hands-on workshop on stress management, with Dr. Farhat Jahan"),
    text: [
      "Dr. Farhat Jahan, Assistant Professor in Behavioural and Social Sciences, led a workshop on stress management on 19 March 2024. 61 students took part.",
      "They looked at the sources of stress in their own lives, from study to personal problems, what it does to them, and ways of coping. Then they practised relaxation exercises. Many asked for another session.",
    ],
  },
  {
    slug: "report-on-gender-equity-awareness-program-on-international-womens-day", date: "2024-03-04", topic: days,
    title: "International Women’s Day in Makrola",
    summary: "A ramp walk, races and musical chairs with the women of the village.",
    photo: photo("womens-day", "Women of the village on stage with students and faculty"),
    gallery: [photo("womens-day-hall", "The women of Makrola and the student teachers together")],
    text: [
      "The school celebrated International Women’s Day in the village of Makrola on 4 March 2024, as a programme on gender equity. The sarpanch, Mr. Sumit, and the school principal, Mrs. Sonia Jagga, were guests of honour.",
      "The women of the village walked the ramp, then competed in a balance race, balloon games and musical chairs. Three winners from each game took home prizes from the principal.",
    ],
  },
  {
    slug: "workshop-on-entrepreneurship-skill-attitude-and-behaviour-development", date: "2024-02-28", topic: talk,
    title: "First aid at the simulation centre",
    summary: "61 student teachers learnt CPR, bandaging and how to treat burns and nosebleeds.",
    photo: poster("first-aid", "Poster for the workshop on entrepreneurship skill and first aid, with Dr. Annu Grover"),
    text: [
      "61 students of the School of Education spent 28 and 29 February 2024 at the National Reference Simulation Centre in C Block, learning first aid by doing it.",
      "Prof. (Dr.) Annu Grover, the centre’s director, taught them with colleagues from the Faculty of Nursing: how to manage burns and nosebleeds, how to bandage, and CPR. They practised on each other, and asked for more workshops like it.",
    ],
  },
  {
    slug: "expert-talk-on-higher-education-in-the-world-of-artificial-intelligence-an-ideation", date: "2024-02-12", topic: talk,
    title: "Higher education in the world of AI",
    summary: "Prof. (Dr.) Ahrar Husain on what machines can do in education, and what they should not.",
    text: [
      "Prof. (Dr.) Ahrar Husain, adviser at SGT University and former director of distance and open education at Jamia Millia Islamia, gave an expert talk for the academic associations Tutelage and Qabil.",
      { ul: ["Education will depend deeply on technology, and AI will be central to it", "Human intelligence differs from the machine’s, and it helps to know how", "AI can make learning more accessible for students with special requirements", "Fears about jobs, and about AI taking over education, need an ethical answer"] },
      "Prof. Husain used Google’s Gemini as an example of how fast the tools are changing, and urged the audience to try them. Mr. Abhra Mukhopadhyay and Mr. Chandan Kumar Dubey coordinated the talk.",
    ],
  },
  {
    slug: "expert-talk-on-universal-design-for-learning", date: "2024-01-20", topic: talk,
    title: "Universal Design for Learning, with Christopher Johnstone",
    summary: "The University of Minnesota professor on making one lesson work for every learner.",
    photo: poster("udl", "Poster for the expert talk Universal Design for Learning, with Christopher Johnstone"),
    text: [
      "Christopher Johnstone, Associate Professor of Comparative and International Development Education at the University of Minnesota, USA, gave an expert talk on 20 January 2024.",
      "Universal Design for Learning is a way of planning lessons that everyone can use, whatever their needs and style. The session covered its core principles, why inclusive classrooms matter, and how to give the same information in more than one way.",
    ],
  },
  {
    slug: "millet-mela", date: "2023-12-18", topic: life,
    title: "Millet Mela 2023, at Gandhi Darshan",
    summary: "Student teachers performed a street play for the International Year of Millets in New Delhi.",
    photo: photo("millet", "Students in front of the Millet Mela stage at Gandhi Darshan"),
    gallery: [photo("millet-stage", "Students on stage under the Millet Mela banner"), photo("millet-gate", "Students outside Gandhi Darshan, New Delhi")],
    text: [
      "The school was a co-organiser of Millet Mela 2023, held on 18 and 19 December 2023 at Gandhi Darshan, Rajghat, New Delhi, for the International Year of Millets. The other partners included Kheti Virasat Mission, the Affordable Private Schools Association and civil society groups.",
      "The fair was about what millets can do for nutrition and sustainable farming. Students performed a nukkad natak, a street play. Dr. Ruby, Mr. Awadhesh and Mr. Abhra Mukhopadhyay coordinated the visit.",
    ],
  },
  {
    slug: "special-athletic-meet", date: "2023-12-07", topic: days,
    title: "Special Athletic Meet 2023",
    summary: "Running, jumping, throwing and a relay, with Special Olympics Bharat, Haryana.",
    photo: photo("athletics", "Three medal winners on the podium with coaches and faculty"),
    text: [
      "More than 200 participants from schools and colleges came to campus on 7 December 2023 for a special athletic meet, held for the International Day of Persons with Disabilities. The Directorate of Sports and Special Olympics Bharat, Haryana, organised it with the school.",
      "There was running, jumping, throwing and a relay, with medals and certificates for the winners. Ms. Poonam Talwar and Dr. Ruby coordinated the meet, with Dr. Uma Dutta, Director of Sports, and Mr. Virender Kumar of Special Olympics Bharat as co-patrons.",
    ],
  },
  {
    slug: "international-disability-day", date: "2023-12-05", topic: days,
    title: "International Day of Persons with Disabilities",
    summary: "Panels led by persons with disabilities, performances, and a corridor walked blindfold.",
    photo: photo("disability-day", "A blindfolded student feeling the way down a corridor during an exercise"),
    gallery: [photo("disability-day-sign", "A student with a hand raised at the front of a classroom"), photo("disability-day-hall", "Students listening in the seminar hall"), photo("disability-day-talk", "Prof. Sunil Jaglan speaking at the lectern")],
    text: [
      "The Department of Special Education and the Qabil club marked the International Day of Persons with Disabilities on 5 December 2023. More than 200 people attended: students, faculty, researchers, practitioners, policymakers, civil society and the media.",
      "Persons with disabilities and their organisations led panel discussions on education, employment, health and social inclusion, what has been achieved and what is still hard. There were cultural performances too. Ms. Poonam Talwar and Mr. Chandan Kumar Dubey coordinated the day.",
    ],
  },
  {
    slug: "organized-a-department-of-special-education-free-international-level-continuing-rehabilitation-education", date: "2023-12-04", topic: talk,
    title: "Continuing rehabilitation education, online and free",
    summary: "An RCI-recognised day of training, with speakers from Kingston, Dubai, Varanasi and Chandigarh.",
    photo: photo("cre", "The online session on screen, with a slide on transforming special education"),
    text: [
      "The Department of Special Education ran a free international programme of Continuing Rehabilitation Education on 4 December 2023, recognised by the Rehabilitation Council of India. It was held online.",
      { ul: ["Ms. Sweety, Queen’s University, Kingston, Ontario", "Dr. Yogendra Pandey, Associate Professor, Banaras Hindu University", "Mr. Ajit Moorkoth, Director, Special Education Center (SEED), Dubai", "Dr. M. Kruppasamy, Assistant Professor, GRIID, Chandigarh"] },
      "They spoke about inclusion, new ways of teaching children with special needs, and universal design for learning.",
    ],
  },
  {
    slug: "challenges-in-research-writing-and-quality-publication", date: "2023-11-22", topic: talk,
    title: "Research writing, and getting it published",
    summary: "Dr. Intakhab Alam Khan on choosing a topic, academic language and staying motivated.",
    photo: photo("research-writing", "Dr. Intakhab Alam Khan receiving a memento from the dean"),
    text: [
      "Dr. Intakhab Alam Khan gave an expert talk on “Challenges in Research Writing and Quality Publication” in November 2023, under the Research Development Cell.",
      { ul: ["How academic writing differs from scientific writing", "Points of language that matter", "The difficulty of choosing the right topic", "Reading widely, taking it in, and then putting it in your own words", "Self-motivation"] },
      "Questions from the audience followed. Dr. Ruby gave the vote of thanks.",
    ],
  },
  {
    slug: "writing-systematic-literature-review-and-meta-analytics", date: "2023-11-17", topic: talk,
    title: "Systematic reviews and meta-analysis",
    summary: "Dr. Jaspreet Kaur on why novelty in the problem matters most.",
    photo: photo("reviews", "Dr. Jaspreet Kaur speaking to faculty and scholars around a table"),
    text: [
      "The School of Education and the Centre for Languages and Communication held a seminar on systematic literature reviews and meta-analysis on 17 November 2023, for faculty, research scholars and postgraduate students.",
      "Dr. Jaspreet Kaur, Associate Professor at VIPS and a doctoral scholar at IIM Lucknow, explained that novelty in stating the problem is what matters most, and that the steps of a study must not bend to what it finds along the way. The session also looked at how to draw data from real life.",
    ],
  },
  {
    slug: "report-on-national-education-day", date: "2023-11-08", topic: days,
    title: "National Education Day, in puppets and rangoli",
    summary: "Two days on the theme “To Invest in People, Prioritise Education”.",
    photo: photo("education-day", "Students and faculty together on National Education Day"),
    gallery: [photo("education-day-hall", "A speaker talking with students in the seminar hall")],
    text: [
      "The school celebrated National Education Day on 8 and 9 November 2023, with its academic associations and the Institution’s Innovation Council.",
      { h: "Day one" },
      "40 students from Nursing, Naturopathy and Yogic Sciences, Behavioural Sciences and Education decorated diyas, made rangoli and painted posters. Then Dr. Vandana Gupta, art educator and founder of the shadow puppetry group Pratyaksh Theatre, showed how to make puppets from newspaper and scrap paper, and how to teach with them.",
      { h: "Day two" },
      "Ms. Amita Bhati led a session on language and communication. Dr. Neha Sharma spoke about the day’s significance, education policy and new ways to teach.",
      "Dr. Manita Devi coordinated the events, with Mr. Chandan Kumar Dubey and Mr. Abhra Mukhopadhyay.",
    ],
  },
  {
    slug: "nurturing-young-talent-to-foster-an-innovative-culture", date: "2023-08-28", topic: talk,
    title: "Nurturing young talent for innovation",
    summary: "Four speakers and 102 students on how an idea becomes a start-up.",
    photo: photo("innovation", "Students, faculty and the panel together after the discussion"),
    text: [
      "102 students attended a panel discussion on 28 August 2023 on how to grow a culture of innovation, organised under the Institution’s Innovation Council.",
      { ul: [
        "Er. Rishi Sharma, Incubation Manager at ACIC, SGT University, took students from finding a problem to launching a start-up, and through the government schemes and funds that can help",
        "Dr. Pooja Pant of Agricultural Sciences explained what the Innovation Council does for young founders",
        "Dr. Mukesh Kumar of Basic and Applied Sciences spoke on intellectual property: ideas, logos, trademarks and copyright",
        "Dr. Rajive Gulati, professor and adviser, spoke on teamwork, time and resources",
      ] },
      "Mr. Chandan Kumar Dubey and Mr. Abhra Mukhopadhyay coordinated the discussion.",
    ],
  },
  {
    slug: "report-on-resume-writing", date: "2023-05-20", topic: talk,
    title: "Writing a resume that works",
    summary: "A workshop with Ms. Alka Wahi, soft skills and communication trainer.",
    photo: poster("resume", "Poster for the workshop on resume writing, with Ms. Alka Wahi"),
    text: ["Ms. Alka Wahi, a soft skills and communication trainer, taught students how to prepare a professional resume on 20 May 2023: one that shows the skills, knowledge and education that matter for the job. The academic association Tutelage organised the workshop, with activities and discussion."],
  },
  {
    slug: "assessment-camp-for-children-with-special-needs", date: "2023-04-21", topic: field,
    title: "An assessment camp for children with special needs",
    summary: "43 children from nearby villages, with help from physiotherapy, psychology and paediatrics.",
    photo: photo("camp-2023", "Student teachers and specialists at work in the assessment room"),
    text: [
      "The Department of Special Education and the Qabil association held an assessment camp on 21 April 2023, with help from physiotherapy, audiology and speech, psychiatry, clinical psychology and paediatrics.",
      "43 children with special needs came from Chandu, Budhera, Kaliawas, Gubhana, Rawta, Galibpur and nearby villages. Prof. (Dr.) Madhavi Sharma coordinated the camp with the school’s faculty.",
    ],
  },
  {
    slug: "autism-awareness-day", date: "2023-04-03", topic: days,
    title: "World Autism Awareness Day 2023",
    summary: "With the Faculty of Nursing, Khushboo Welfare Society and Sampoorn Special School.",
    photo: photo("autism-2023", "Children in dance costumes with students, faculty and guests"),
    text: [
      "The Department of Special Education and the Faculty of Nursing celebrated World Autism Awareness Day on 3 April 2023, with two partners: the Khushboo Welfare Society and Sampoorn Special School.",
      "Dr. Atul Nasa, the chief guest, spoke about what each of us can contribute. The day was meant to help student teachers understand children with special needs, and to recognise what people with autism give to society.",
      "Ms. Poonam Talwar and Ms. Kul Pooja coordinated the event, under Prof. (Dr.) Madhavi Sharma and Prof. (Dr.) Pity Koul.",
    ],
  },
  {
    slug: "guest-lecture-on-personality-development", date: "2023-03-30", topic: talk,
    title: "Personality development, with Alka Wahi",
    summary: "Posture, emotions, self-esteem and the value of a good smile.",
    photo: photo("personality", "Ms. Alka Wahi speaking to a full room of students"),
    gallery: [photo("personality-task", "Students standing for an activity during the lecture")],
    text: ["Ms. Alka Wahi gave a guest lecture on personality development on 30 March 2023. Students learnt about posture, self-awareness, self-esteem and their own emotions, and why a good smile helps. Dr. Manita Devi and Dr. Neha Sharma coordinated the lecture."],
  },
  {
    slug: "epilepsy-awareness-day-to-raise-awareness-about-epilepsy", date: "2023-03-27", topic: days,
    title: "Living with Epilepsy: a painting competition",
    summary: "Students painted the challenges, the support and the stigma.",
    photo: photo("epilepsy", "Students holding posters in front of a screen that says World Epilepsy Day"),
    text: [
      "On 27 March 2023 the Department of Special Education held a painting competition to raise awareness of epilepsy. Its theme was “Living with Epilepsy”.",
      "Students painted the challenges that people with epilepsy face, the support they need, and the stigma that has to go. The day also covered the causes of epilepsy, early identification, and the education of children who have it.",
      "Mr. Sandeep Kumar and Mr. Ravinder Saini coordinated the event, with Ms. Poonam Talwar and Ms. Divya Sharma.",
    ],
  },
  {
    slug: "report-on-community-rehabilitation-programme-10-march-2023", date: "2023-03-10", topic: field,
    title: "Vocational training: a rally in Galibpur",
    summary: "Nearly 80 students on what training can do for children with special needs.",
    text: [
      "Nearly 80 students visited the village of Galibpur on 10 March 2023, with the Qabil association, to talk about vocational training for children with special needs.",
      "They took a rally round the village with banners and pamphlets, then collected information in a door-to-door survey. Mr. Parveen Kumar Jat and Mr. Abhra Mukhopadhyay coordinated the programme.",
    ],
  },
  {
    slug: "series-of-cbr-programmes", date: "2023-03-10", topic: field,
    title: "Four villages in four weeks",
    summary: "A series of community-based rehabilitation programmes in Badsa, Rawta, Gubhana and Galibpur.",
    photo: photo("series", "Students and faculty of Special Education with their banner"),
    text: [
      "B.Ed. and D.Ed. Special Education students took part in a series of four community-based rehabilitation programmes in February and March 2023, under the school’s academic associations. The last was at Galibpur (Jhuljhuli) on 10 March.",
      "In Galibpur they went from door to door to talk about vocational training, and how it helps children with disabilities.",
      "Ms. Poonam Talwar, Mr. Ravinder Saini and Mr. Sandeep Kumar coordinated the series, organised by Prof. (Dr.) Madhavi Sharma.",
    ],
  },
  {
    slug: "report-on-community-rehabilitation-programme-3-march-2023", date: "2023-03-03", topic: field,
    title: "Vocational rehabilitation: a day in Gubhana",
    summary: "A rally and a survey, on rehabilitation through work.",
    photo: photo("gubhana", "Students and faculty with their banner in front of the university bus"),
    text: ["Nearly 80 students went to Gubhana on 3 March 2023 for an awareness programme on vocational rehabilitation. They held a rally round the village with banners and pamphlets, and collected information in a door-to-door survey. Ms. Poonam Talwar and Mr. Ravinder Saini coordinated the programme."],
  },
  {
    slug: "world-hearing-day", date: "2023-03-03", topic: days,
    title: "World Hearing Day, in Gubhana",
    summary: "Nearly 80 students on the causes of hearing loss, and why early help matters.",
    photo: photo("hearing-day", "Students and faculty with a World Hearing Day banner in Gubhana"),
    text: [
      "The Department of Special Education celebrated World Hearing Day on 3 March 2023 in the village of Gubhana. Nearly 80 students took a rally round the village and surveyed it from door to door.",
      "They talked with villagers about:",
      { ul: ["Hearing loss and its causes", "How to prevent it", "Identifying it early in children, and helping early"] },
      "Mr. Sandeep Kumar and Mr. Parveen Kumar coordinated the event, with Ms. Poonam Talwar and Ms. Divya Sharma.",
    ],
  },
  {
    slug: "report-on-community-rehabilitation-programme-24-february-2023", date: "2023-02-24", topic: field,
    title: "Disability awareness in Rawta",
    summary: "A rally, pamphlets and a survey in a village just across the Delhi border.",
    photo: photo("rawta", "Faculty members outside the primary school in Rawta"),
    text: ["Nearly 80 students visited the village of Rawta on 24 February 2023, with the Qabil association. They held a rally to raise awareness of disabilities and collected information in a door-to-door survey. Ms. Poonam Talwar and Mr. Ravinder Saini coordinated the programme."],
  },
  {
    slug: "report-on-community-rehabilitation-programme-17-february-2023", date: "2023-02-17", topic: field,
    title: "Disability awareness in Badsa",
    summary: "The first of four village visits, with the primary health centre.",
    photo: photo("badsa", "Faculty members and students at the primary health centre in Badsa"),
    gallery: [photo("badsa-survey", "Students taking notes as they talk with a villager")],
    text: ["Nearly 80 students visited the village of Badsa on 17 February 2023, with the Qabil association. They took a rally round the village, handed out pamphlets on disabilities, and collected information in a door-to-door survey. Ms. Poonam Talwar and Mr. Ravinder Saini coordinated the programme."],
  },
  {
    slug: "community-awareness-programme-on-special-education-day", date: "2022-12-02", topic: days,
    title: "Special Education Day, on the street",
    summary: "21 students performed a nukkad natak at the gate of SGT Hospital.",
    photo: photo("special-education-day", "Students holding up handmade posters for Special Education Day"),
    text: [
      "The Department of Special Education marked Special Education Day on 2 December 2022 with a community awareness programme. 21 students performed a nukkad natak, a street play, in front of the SGT Hospital gate, about disability and inclusion.",
      "In their classrooms, D.Ed. and B.Ed. students held debates, a drawing competition and quizzes. A rally and pamphlets took the message to the village.",
      "Prof. (Dr.) Madhavi Sharma spoke about why special education matters. Ms. Poonam Talwar and Ms. Divya Sharma coordinated the programme.",
    ],
  },
];

export const news = dated("/education/news-and-events", stories);

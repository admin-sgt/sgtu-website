/**
 * News, events and student life on /ims: all 33 entries of sgtuniversity.ac.in/ims/news-and-events, checked 29 Dec 2026,
 * each with the full text of its own page. The words are the faculty's; only spacing, stray marks and hashtags were put right,
 * and the longest headings were shortened.
 *
 * The order is the order of the row: students first, then the other events, each by date, and last the three
 * announcements, whose only picture is a poster (`poster`): the row shows their title, and the poster opens with it.
 * A photograph is a file in media/schools/ayurveda/stories. `at` is where to look in it, `zoom` how far to go in, both for
 * the 3 to 2 frame of the row only: the whole picture opens.
 *
 * The official list illustrates the SPSS workshop with a photograph of the guest lecture of March 2025; here it has its own poster.
 */
import { stories as cmsStories, type Told } from "@/lib/cms";

export type Shot = { file: string; alt: string; at?: string; zoom?: number };
export type Story = { title: string; date: string; page: string; poster?: boolean; photos: Shot[]; text: string[] };

const listed: Story[] = [
  {
    title: "Educational Visit to Central Ayurveda Research Institute (CARI), CCRAS – Abhyudaya Darshan 2026", date: "2026-12-01",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/educational-visit-cari-abhyudaya-darshan-2026.html",
    photos: [{ file: "Abhydaya-darshan.jpg", alt: "BAMS students and teachers at the Central Ayurveda Research Institute" }],
    text: [
      "The Department of Dravyaguna, FIMS SGTU Gurugram Haryana, organized an educational visit to the Central Ayurveda Research Institute (CARI), Punjabi Bagh, - (CCRAS), New Delhi, on 1st December 2026, to participate in Abhyudaya Darshan 2026 – CCRAS Open House. Around 40 students of 2nd Prof BAMS FIMS, SGT University, accompanied by faculty members, Dr.Vidyavati – Prof & HOD, Dr. Elleri Anup Kumar – Asso Prof, Dr. Ravi Kaushik Asst Prof in the program. Programme Proceeding The inaugural session was addressed by Dr. Hemanta Panigrahi, AD In-charge, CCRAS followed by a series of keynote address by Prof. (Dr.) Uma Kumar, HOD, Department of Rheumatology, AIIMS, New Delhi. Dr. Rupesh Chaturvedi, Professor, School of Biotechnology, J.N.U. Prof. Suresh Kumar, Department of Botany, Cluster Innovation Centre, Delhi University. Dr. Devashish Panda, Joint Adviser (Ayurveda), Ministry of Ayush. Dr. Madhur Yadav, Professor of Excellence, LHMC. Dr. Mukul Patel, President of MARBISM, NCISM. As a special invitee Dr. Vidyavati.V.Hiremath Professor & HOD – Department of Dravyaguna FIMS – SGT University felicitated by the organizing committee of CARI, CCRAS. The session concluded by Dr. Sakshi Sharma RO CARI. Further Open House Activities – Prayogashala Darshan (Clinical Laboratory Visit) – Provided Contemporary research methodologies and laboratory practices. Dravya Darshan (Medicinal Plant Exhibition) - Beneficial in enhancing students knowledge of identification, authenticity and adulteration. Jigyasa Kendra (Student Engagement Centre) Granth Darshan (Classical Knowledge Exhibition) Arogya Samvad (Awareness Lecture) and quiz competitions were carried out for the students provided students with an excellent opportunity to understand the practical and research-oriented dimensions of Ayurveda. The Department of Dravyaguna, Faculty of Indian Medical System – SGT University expresses its sincere appreciation to Central Ayurveda Research Institute, CCRAS, Punjabi Bagh New Delhi, for organizing this informative and interactive Open House program.",
    ],
  },
  {
    title: "Ayurpraveshika – 15 Days Transitional Curriculum Programme (TCP) for BAMS Batch 2026–27", date: "2026-11-03",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/ayurpraveshika-2026-27.html",
    photos: [{ file: "Ayurpraveshika.jpg", alt: "New BAMS students with their teachers on the steps of the faculty" }],
    text: [
      "To familiarize the newly admitted BAMS batch of 2026-27 with the academic, professional and holistic dimensions of Ayurveda and university life, the Faculty of Indian Medical System, SGT University organized a 15-days Transitional Curriculum Program (TCP), Ayurpraveshika. The program started with traditional lamp lighting and Dhanwantari Vandana, followed by address by the university leadership and faculty. The sessions acquainted students with the History, Philosophy and Basic Principles of Ayurveda, classical texts, Sanskrit, Indian knowledge systems and the Scope of Ayurvedic Education. Students were able to appreciate the relevance of traditional knowledge in contemporary healthcare through discussions on Swasthavritta, Dinacharya, Ritucharya, Prakriti, Ayurvedic Ethics, Research and Evidence-Based Practice. Wide variety of sessions on Professional & Personal Conduct, Stress Management, Communication and Life Skills, Compassionate Health Care, Preventive Medicine, Environmental Health and Social Responsibility. The students were also introduced to emerging areas such as Artificial Intelligence in academics, Digital Literacy in General, Entrepreneurship and career opportunities in Ayurveda. Along with the classroom learning, the program had visits to Herbal Garden, Rasashala, Laboratories, SGT Ayurveda Hospital, Village Visit which provided opportunities for learning by experience. Activities such as the Talent Show, Poster-Making Competition, Recreational Sessions, Academic Club Orientation and participation in Synergy, 2026 promoted creativity, collaboration and active student engagement. Moreover, the practical sessions on First Aid, Basic Life Support, Hygiene and Infection Control, further enhanced their preparedness for professional responsibilities. The program ended with a Valedictory Ceremony after the assessment and students feedback. To summarize, TCP was a good introduction to the academic environment and developed the knowledge, values and professional outlook required of future Ayurvedic practitioners.",
    ],
  },
  {
    title: "11th Ayurveda Day 2026 Celebrated at SGT University", date: "2026-09-23",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/ayurveda-day-2026-sgt-university-gurugram.html",
    photos: [{ file: "aruved-day-2026.jpg", alt: "Students in white coats, and scenes from health camps and planting on Ayurveda Day", at: "50% 0%", zoom: 1.62 }],
    text: [
      "The 11th Ayurveda Day 2026 was celebrated by the Faculty of Indian Medical System (FIMS), SGT University, Gurugram with a plethora of academic, community outreach, health awareness, environmental and cultural activities.",
      "23 activities were organized in total with active participation of faculty members, students and the community. Academic and educational initiatives included Ahara Anveshan – Recipe Competition, workshops, guest lectures, interdisciplinary lectures, poster-making and essay-writing competitions, AI seminar, reel/video making and Ayur-Hunt. As a part of community outreach health camps were organized at different places providing health assessment, Prakriti assessment, Nadi Parikshan, Ayurvedic consultation, preventive health care and health counselling. Awareness programs on healthy lifestyle, preventive healthcare and women’s health were also conducted. rally on Ayurveda for Healthier tomorrow, street play/ Nukkad Natak allowing student participation for creating awareness regarding importance of health and communicating Ayurvedic Principles through engaging and innovative approach. The celebration offered promotion of Ayurveda through community participation, team work and also offered opportunities for experiential learning. The program was a successful reflection of the spirit of Ayurveda Day, taking Ayurveda from the classroom to the community and emphasizing its relevance in contemporary healthcare and sustainable living.",
    ],
  },
  {
    title: "Charak Jayanti Celebrated with Reverence and Pride", date: "2025-08-23",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/charak-jayanti-celebrated-with-reverence-and-pride.html",
    photos: [{ file: "charak2.webp", alt: "Students and teachers taking the Charak Oath", at: "50% 45%" }, { file: "charak1.webp", alt: "The audience and guests at Charak Jayanti" }, { file: "charak13.webp", alt: "Lighting the lamp at Charak Jayanti" }, { file: "charak14.webp", alt: "A full auditorium at Charak Jayanti" }],
    text: [
      "The Department of Samhita, Faculty of Indian Medical System, celebrated Charak Jayanti 2025, honouring the legendary sage and father of Ayurveda, Maharshi Charak on 29th July 2025.",
      "The event was a tribute to his timeless wisdom and contributions to holistic healing. A curated recital of selected shlokas from the Charak Samhita was held, followed by the solemn administration of the Charak Oath—reaffirming our collective commitment to the ethical practice of Ayurveda.",
      "The event was graced by Dr. Sanghamitra Dash as the Chief Guest, whose inspiring words resonated deeply with the audience.",
      "The celebration was a beautiful blend of tradition, scholarship, and inspiration—echoing the spirit of Ayurveda and the legacy of Charak.",
    ],
  },
  {
    title: "SGT University Marks Charak Jayanti 2025 with a Lifesaving Blood Donation Drive", date: "2025-07-25",
    page: "https://sgtuniversity.ac.in/life-at-sgt/news-and-events/sgt-university-marks-charak-jayanti-2025-with-a-lifesaving-blood-donation-drive.html",
    photos: [{ file: "blood-donation-charak2.webp", alt: "Students checking blood pressure at the blood donation camp", at: "50% 70%" }, { file: "charak.webp", alt: "Students and staff in front of SGT Ayurveda Hospital", at: "50% 60%" }, { file: "blood-donation-charak1.webp", alt: "Lighting the lamp at the blood donation camp" }],
    text: [
      "In a heartfelt tribute to the father of Ayurveda, Acharya Charak, SGT University celebrated Charak Jayanti 2025 with a day dedicated to service, compassion, and community well-being. The highlight of the celebration was a Blood Donation Camp, organized by the SGT Ayurveda Hospital in collaboration with the Red Cross Society, Gurugram, under the banner of the Punararva Association Club.",
      "The camp witnessed enthusiastic participation from the university community, with more than 65 students and faculty members stepping forward to donate blood and support this noble cause.",
      "Prof. (Dr.) Anil Sharma, Dean, Faculty of Indian Medical System (Ayurveda), reflected on the deeper meaning behind the initiative, stating, \"Blood donation is not just a medical act, it is the act of giving life to others. This aligns perfectly with the fundamental philosophy of Acharya Charak, who dedicated his life to healing and service to humanity.\"",
      "Echoing this sentiment, Prof. (Dr.) Poornima Baliga Bantwal, Pro Vice Chancellor, SGT University, said, \"One unit of blood can be separated into six components, potentially saving or improving the lives of six different individuals. It’s a small act with a profound impact, an embodiment of compassion and service.\"",
      "The Hon’ble Vice Chancellor of SGT University, Prof. (Dr.) Hemant Verma, lauded the efforts of the faculty and students, adding, \"This blood donation drive reflects how timeless Ayurvedic values like selfless service and compassion can find meaningful expression in today’s world.\"",
      "The celebrations also included a soulful prayer, ceremonial lamp lighting, and a powerful recitation (Parayan) of the Charaka Samhita. Students and faculty took the Charaka Oath, reaffirming their commitment to ethical Ayurvedic practice.",
      "The keynote session was also delivered by Dr. Sanghamitra Dash, founder and CEO of Ayursure Ayurved Academy, who spoke on Ayurveda’s evolving role in global wellness and personalized care.",
      "The event concluded with a blood donation awareness talk by Prof. (Dr.) Satish Garg, marking a day of learning, service, and celebration.",
      "Charak Jayanti 2025 at SGT University exemplified the harmony of heritage, health, and humanity, reinforcing its vision of holistic education rooted in Indian values.",
    ],
  },
  {
    title: "SGT University Organises Emergency Care & Ayurveda Awareness Program Along with Menstrual Health Camp", date: "2025-08-25",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/emergency-care-ayurveda-awareness-program.html",
    photos: [{ file: "emergency-care-ayurveda.jpg", alt: "Students and teachers in front of the school before the programme", at: "50% 72%" }, { file: "emergency-care-ayurveda-awareness-program.jpg", alt: "School children following the training in life-saving skills" }],
    text: [
      "The Departments of Rachana Sharir and Kriya Sharir, Faculty of Indian Medical System (FIMS) – Ayurveda, SGT University, in collaboration with the National Reference Simulation Centre, organized an engaging Emergency Care and Ayurveda Awareness Program on 30th July 2025. The event aimed to spread awareness among school students about life-saving skills while promoting the importance of Ayurvedic practices in everyday health. The program began with a welcome and sapling ceremony, followed by hands-on training in Basic Life Support (BLS) and Cardiopulmonary Resuscitation (CPR). Dr. Sakshi, Assistant Professor, Kriya Sharir Department, guided students on Ayurvedic primary care for common ailments, Dincharya (daily regimen), and Nadi Shodhan Pranayam. Dr. Abhilasha Bhardwaj, Department of Rachana Sharir, shared valuable techniques for stress relief and gut health, including Sthapani Marma stimulation and breathing exercises. To make the learning more interactive, a quiz competition with chocolate rewards was conducted, while a Nukkad Natak performed by BAMS 1st-year students creatively reinforced the importance of CPR. Informative pamphlets on CPR and Ayurvedic care were also distributed, ensuring the knowledge reached beyond the classroom.",
      "On the same day, the Department of Prasuti evum Stree Roga, SGT Ayurvedic Hospital, conducted a Menstrual Awareness and Free Health Camp at TRH Public School. The session, led by Dr. Kanchan, Assistant Professor, encouraged open conversations about menstruation, focusing on breaking myths, promoting hygiene, nutrition, and creating awareness about menstrual disorders. The interactive session aimed to build confidence among young girls and empower them with accurate knowledge about menstrual health. Following the awareness program, free medical consultations were provided, and medicines were distributed to patients.",
      "Both initiatives highlighted SGT University’s commitment to community health and holistic well-being, blending modern emergency care practices with traditional Ayurvedic knowledge to empower youth and women with practical health skills",
    ],
  },
  {
    title: "Guest lecture on “Ayurveda: Here and Beyond”", date: "2025-03-10",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/ayurveda-here-and-beyond.html",
    photos: [{ file: "Ims-event-1203.jpg", alt: "Students in the auditorium at the opening of the guest lecture", at: "50% 40%" }],
    text: [
      "The Department of Kayachikitsa, Faculty of Indian Medical System, SGT University, hosted an enlightening guest lecture on “Ayurveda: Here and Beyond “under the guidance of Dr. Vidyavati Hiremath, Associate Dean, Faculty of Indian Medical System & Dr. Rekha Phull, Head of Department, Department of Kayachikitsa designed to introduce students to the vast and evolving career opportunities in Ayurveda.",
      "The event commenced with a warm welcome, followed by the sacred Dhanvantari Vandana and the ceremonial lamp lighting, symbolizing the illumination of knowledge. Dr. Parveen Yadav, Associate Professor, Department of Kayachikitsa, set the stage by introducing the esteemed guest speaker Dr. Preeti Bhonsle (Scientist, Department of Science and Technology, AIIMS, New Delhi)",
      "Dr. Preeti Bhonsle showcased Ayurveda’s evolving careers, inspiring innovative thinking. This lecture served as a catalyst for broadening perspectives, igniting curiosity and encouraging students to explore Ayurveda beyond conventional boundaries.",
      "Dr. Vidyavati Hiremath, Associate Dean, Faculty of Indian Medical System concluded the session with inspiring remarks, encouraging students to engage in interactive learning and critical reasoning to facilitate the adaptation of Ayurveda to contemporary challenges. This was followed by a heartfelt Vote of Thanks delivered by Dr. Deepika Yadav, Associate Professor, Department of Kayachikitsa, appreciating the speaker’s invaluable contribution and the enthusiastic participation of attendees. The event was moderated by Dr. Sunidhi Kaundal, Assistant Professor, Department of Kayachikitsa.",
    ],
  },
  {
    title: "Body receiving ceremony of the Department of Rachana Sharir", date: "2025-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/department-of-rachana-sharir-organised-an-event-body-receiving-ceremony.html",
    photos: [{ file: "Ims-event-0503.jpg", alt: "A student lighting the lamp at the body receiving ceremony", at: "50% 40%" }],
    text: [
      "Department of Rachana Sharir organised an event on 12 th February 2025.At 9am Body receiving ceremony has been done by expressing gratitude to Donors & also tribute to cadaver, Dr Ramannavar sir has introduced this event first ever in Faculty Of Indian Medical System, SGT UNIVERSITY GURUGRAM Campus. Dr. Shamlal Singhla sir, Professor Emirates, Dean Sir Dr Anil Sharma, Associate Dean Dr.Vidyavati Hiremath, HOD Department of Rachana Sharir, Dr Annapurna. R, & all faculties from FIMS, Facilities from Naturopathy, Medical Sciences, Dental Sciences are graced the event. & Later Dr. Ramannavar sir has presented lecture on Body preservation methods of Ancient & Modern. All the students of Ayurveda,,Medical Sciences, Naturopathy & Dental Sciences students were present & made the event successfull.",
    ],
  },
  {
    title: "Inauguration of the 15-Days Transitional Curriculum Program", date: "2024-11-21",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/Inauguration-of-the-15-days-transitional-curriculum-program.html",
    photos: [{ file: "Ims-event-v1.jpg", alt: "New students seated round the initiation ceremony" }],
    text: [
      "Today marked the start of an inspiring journey for our newly admitted BAMS students at the Faculty of Indian Medical System, SGT University. The day began with the Shishyopnayana Sanskara Pooja/Hawan, conducted by Mr. Sachidanand Vyas followed by a series of tilak and tying Raksha Sutra to the new students by Associate Dean FIMS, Dr. Vidyavati V. Hiremath and faculties of FIMS.",
      "The event was followed by the sacred Dhanwantari Pooja and a traditional lamp lighting ceremony led by our esteemed dignitaries, symbolizing the light of knowledge and the blessings of Lord Dhanvantari for the students' academic journey.",
      "The program was graced by the words of wisdom from Prof. (Dr.) Atul Nasa, Hon'ble Pro Vice Chancellor of SGT University, who shared valuable insights and motivated the students. Prof. (Dr.) Hardeep Singh, Pro Vice Chancellor (Academics), inspired the new batch with his encouraging words. Associate Dean FIMS, Dr. Vidyavati V. Hiremath, also addressed the students, adding valuable perspectives on academic dedication and personal growth. Our senior students (Batch 2023-2024), Mr. Nishant and Ms. Nandini, shared their vibrant experiences at the SGT University campus, providing a glimpse into the fulfilling student life they can look forward to. New Comers Ms. Shrishti and Mr. Rishi Sharma also shared their thoughts for ayurveda.",
      "The event was hosted by Dr.Anupam,Dr Karuna, Dr.Jagjit, Dr. Monica Dhiman who guided the program seamlessly.",
      "The day concluded with a heartfelt vote of thanks by Dr. Poonam from FIMS, acknowledging the presence and support of all participants and guests.",
      "Looking forward to an enriching and transformative academic journey ahead!",
    ],
  },
  {
    title: "Field trip to Snake Park, National Zoological Park", date: "2024-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/field-trip-to-snake-park-national-zoological-park.html",
    photos: [{ file: "field-trip.webp", alt: "BAMS students at the gate of the National Zoological Park", at: "50% 70%" }],
    text: [
      "Department of Agada Tantra evum Vidhi Vaidyaka, FIMS, SGT University has conducted a 1-day field trip to Snake Park (National Zoological Park, Pragati Maidan, New Delhi) on 16/12/2023. The visit was purposed for practical exposure of 3rd BAMS students regarding snakes, its identification and habitat as per guide lines of NCISM syllabus. Our team consisting of 40 students were taken to field visit accompanied by all the 3 faculties of Agad Tantra Department –Prof (Dr) Ashish Mishra (HOD), Dr Shweta Huddar (Associate Professor) and Dr Anjali Sanjeev (Assistant Professor) by bus arranged by the University.",
      "This field visit benefited our students with wider knowledge about various snakes and their species. Afterwards students were taken for a zoo visit as well. Due to the time constrain we ended our trip by 1:30 pm. The bus reached back to the campus at 3:45 pm.",
      "It was a successful trip and our students were highly benefited. The practical knowledge of students was enhanced by this field visit.",
    ],
  },
  {
    title: "Trip to Rang-Manch Farms", date: "2024-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/trip-to-rang-manch-farms.html",
    photos: [{ file: "rangmanch.webp", alt: "Students and teachers at Rang-Manch Farms", at: "50% 65%" }],
    text: [
      "Faculty of Indian Medical System, SGT University concludes it’s 15 days Transitional Curriculum Program on 17/11/2023, with a series of events starting with the Dhanwantari Sthuti which was followed by Valedictory Function – ‘Samaropanam’. The Dean in charge, Prof (Dr) Jyoti Kumbar, HOD, Department of Prasuti Tantra and Stree Roga, FIMS, delivered the Valedictory speech and Dr Kapil Yadav, Co-ordinator, 1st BAMS concluded the official session by expressing ‘Vote of Thanks’.",
      "A recreational visit to Rang-Manch Farms was arranged for the students. A feedback from students regarding the TCP was taken after the visit by Dr Sheetal, Assistant Professor, Department of Samhita Siddhantha,FIMS, SGT University.",
    ],
  },
  {
    title: "“Shishyopanayan” Sanskara", date: "2024-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/shishyopanayan-sanskara.html",
    photos: [{ file: "shishyopanayan.webp", alt: "New students and teachers at the initiation ceremony" }],
    text: [
      "SHISHYOPANAYAN” Sanskara, White Coat Ceremony followed by Charak Oath were the key highlights of ongoing Ayukshitij 2023.",
      "Freshers were welcomed with tilak to the Yagya by Mr. Sachidanand Vyas, Assistant Professor, FIMS, SGT University.",
      "The newly admitted students took “Charak Oath Taking” under Prof. (Dr.) Prasanna V. Savanur, Dean, FIMS, SGT University. The faculty members tied Raksha Sutra to the scholars as a mark of blessing for the auspicious entry into the Science of Ayurveda. Prof. Savanur enlightened the students with his wisdom words.",
      "An introduction to the Student Welfare Centre was organized in the post lunch session by Dr. Ashtha Arya, Deputy Dean, Student Welfare Centre, SGT University.",
    ],
  },
  {
    title: "FIMS at 11th World Ayurveda Congress 2026", date: "2026-12-11",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/fims-world-ayurveda-congress-2026.html",
    photos: [{ file: "fims-world-ayurveda-congress-2026.jpg", alt: "Dr. Geeta Singal receiving a memento at the 11th World Ayurveda Congress", at: "50% 62%" }],
    text: [
      "10th December to 11th December, 2026",
      "The Faculty of Indian Medical System (FIMS), SGT University, Gurugram, proudly participated in the 11th World Ayurveda Congress & Arogya Expo 2026, held from 10–13 December 2026 in Bhubaneswar, Odisha. Organised by the World Ayurveda Foundation, with the support of the Ministry of AYUSH, Government of India, and the Government of Odisha, the prestigious international event was themed “Integrative Ayurveda for Global Health.” It brought together eminent academicians, researchers, policymakers, healthcare professionals and industry experts to promote the global advancement of Ayurveda through scientific exchange, innovation and collaboration. “NCISM and MARBISM provided valuable guidance to the Principals of Ayurveda Colleges during the World Ayurveda Congress, focusing on regulatory compliance, quality education, academic excellence, and the future development of Ayurveda institutions.” The event was graced by the presence of Dr. Geeta Singal, Dean, FIMS, SGT University who was Judge for the Scientific Session – Poster Presentations. She also gave the Best Poster Award to acknowledge the outstanding research contributions, encouraging the young researchers and promoting scientific excellence in Ayurveda. This prestigious academic engagement is a testimony to FIMS, SGT University’s continued commitment to quality education, research, innovation and interdisciplinary collaboration. The participation also gave a boost to the academic visibility of the University at a global level and reiterated its commitment for promotion of Ayurveda across the globe.",
    ],
  },
  {
    title: "CME for Teachers of Swasthavritta & Yoga", date: "2026-12-05",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/cme-teachers-swasthavritta-yoga-2026.html",
    photos: [{ file: "CME-for-Teachers-of-Swasthavritta-and-Yoga.jpg", alt: "Teachers from across India in front of the Rabindranath Tagore Block", at: "50% 78%" }],
    text: [
      "30th November to 5th December, 2026",
      "From 30th November to 5th December, 2026, Department of Swasthavritta & Yoga, Faculty of Indian Medical System (FIMS), SGT University, Gurugram successfully organised a 6-day Continuing Medical Education (CME) programme for faculty members of Swasthavritta & Yoga across India. Under the Convenorship of Dr. Geeta Garg, Chief Organiser- Dr. Bharath Vats, Joint Organisers – Dr. Akshatha Rao K L & Dr. Krishma. This programme was sponsored by the Ministry of AYUSH, Government of India and coordinated by Rashtriya Ayurveda Vidyapeeth (RAV), New Delhi. The objective of the CME was to enhance the academic, teaching and research skills of faculty members of Ayurveda. Scientific sessions were conducted by the eminent resource persons from renowned institutes, gave insightful lectures on various aspects of Swasthavritta. Speakers were Dr. Kunal, Dr. Ashok Patil, Prof. Kamlesh Kumar Sharma, Dr. Shilpa, Prof. Arpan A. Bhatt, Dr. Preeti Joshi, Dr. Sanjeev S. Tonni, Dr. Jai Singh Yadav, Dr. Shital Mahadik, Dr. Prasad P. Deshpande, Dr. Astha Chaudhry, Prof. (Dr.) Sarvesh Kumar Agrawal and Prof. (Dr.) Bharat Vats. The sessions covered various topics like Ayurvedic dietetics and nutrition, Yoga in non-communicable diseases (NCDs) prevention and management, Lifestyle Management, Teaching Methodologies, Research in Ayush, Ashtanga yoga, soft skills and life skills, and contemporary applications of Swasthavritta concepts. The CME culminated with the valedictory function spearheaded by Dr Geeta Garg, Dean, FIMS who addressed the delegates and handed over certificates of participation.",
    ],
  },
  {
    title: "Women Health Awareness and Free Health Check-up Camp", date: "2026-01-31",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/women-health-awareness-free-health-checkup-camp.html",
    photos: [{ file: "event-2402.jpg", alt: "Doctors and village women at the health check-up camp in Sakatpur", at: "62% 0%", zoom: 1.3 }],
    text: [
      "On the occasion of Cervical Cancer Prevention Week, the Department of Prasuti Tantra Evum Stree Roga, FIMS, SGT University, organized a Women Health Awareness and Free Health Check-up Camp on 31 January 2026 at Sakatpur Village. The initiative aimed to promote preventive healthcare and early detection of cervical cancer among rural women. An informative awareness lecture on cervical cancer prevention was delivered by Dr. Himani Gupta, Associate Professor, who emphasized early screening, HPV vaccination, and recognition of warning symptoms. Dr. Seema Yadav, Assistant Professor, guided village women regarding menstrual hygiene, prevention of anemia, and the importance of balanced nutrition. During the camp, doctors conducted free blood pressure, blood sugar, and general health check-ups. Women received personalized counselling, medical advice, and free medicines as required. The camp witnessed active participation from the local community and successfully enhanced awareness about women’s health and preventive gynecological care. The program reflected the department’s commitment to community outreach and women’s health empowerment.",
    ],
  },
  {
    title: "Prāṇadā 2025 – Day 2 Highlights", date: "2025-11-22",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/pr%C4%81%E1%B9%87ad%C4%81-2025-day-2-highlights.html",
    photos: [{ file: "event-2211.png", alt: "Guests lighting the lamp before a full auditorium" }],
    text: [
      "1st Global Summit Prāṇadā 2025 organised by FIMS, SGT University on 21–22 November 2025.",
      "Prāṇadā 2025 – Day 2 Highlights | 22nd November 2025 Insightful Sessions • Global Perspectives • Academic Reforms",
      "It was enriched by visionary leaders who shared their expertise on global Ayurveda opportunities, clinical advancements, integrative health, and educational reforms.",
      "We were honoured by the presence of Dr. Pawan K. Godatwar, Dr. Vinay Chowdhary, Dr. Harsha Gramminger, Prof. Dr. K. K. Pandey, and Dr. V. N. Joshi, whose contributions added immense academic value.",
      "Session Highlights",
      "Session 1 – Dr. Pawan K. Godatwar (WHO SEARO): Global opportunities for Ayurveda professionals and emerging international pathways.",
      "Session 2 – Dr. Vinay Chowdhary: Clinical insights into Ayurvedic dermatology and holistic skin care.",
      "Session 3 – Dr. Harsha Gramminger: Growing acceptance of Ayurveda in Europe and global wellness careers.",
      "Session 4 – Prof. Dr. K. K. Pandey: Ayurveda’s supportive role in NCDs with a special focus on cancer palliative care.",
      "Session 5 – Dr. V. N. Joshi: Gut–brain axis explained through Ayurvedic diet, Agni, and lifestyle science.",
      "Panel Discussion – A Major Academic Milestone",
      "Theme: Reforms in Ayurveda Education: Strengthening with Stakeholder Support",
      "Moderator: Dr. Vineet George",
      "The panel featured eminent speakers shaping the future of Ayurveda academia. The focus of discussions were: Dr. Tanuja Manoj Nesari (Former Director, AIIA, and CEO NMPB) Director ITRA Jam Nagar Gujarat – Transition to competency-based, student-centric learning Dr. Narayan S. Jadav – NCISM reforms & QCI standardization Dr. K. K. Dwivedi – New dynamic curriculum, electives & digital feedback Dr. Astha Chaudhary – Pedagogy transformation & active learning Mr. Prateek Aggarwal – Assessment reforms & academic restructuring Dr. Anil Sharma – Merging continuous assessment process as per NCISM and CEAPS, SGT University. This dynamic panel paved the way for stronger academic systems and enhanced teaching-learning standards in Ayurveda. Day 2 continued with clinically rich and research-oriented presentations across diverse Ayurvedic specialties. Major themes included: Neurodegenerative NCDs – Parkinson’s & Alzheimer’s Autoimmune Disorders – RA & Lupus Minimally Invasive & Smart Technologies in Anorectal Disease Integrative Models of Care for NCDs Panchakarma in Neurological & Musculoskeletal Disorders These sessions showcased clinical excellence, evidence-based approaches, and integrative strategies for NCD care. Prāṇadā 2025 rocked with powerful discussions, global insights, and renewed commitment to advancing Ayurveda education and clinical excellence. Valedictory session was presided by Dr. Poornima Baliga Bantwal, Pro-Vice Chancellor, SGT University. Chief guests were: Dr. Sanjeev Sood, Vice Chancellor, Guru Ravidas Ayurveda University, Punjab Dr. Rabinaryan Acharya, Director General CCRAS, Delhi Dr. Narayan Jadhav, President Incharge, MARBISM, NCISM, New Delhi The session concluded with a vote of thanks by Prof. (Dr.) Anil Sharma, Dean, FIMS, SGT University, and a commitment to organize the 2nd Global Summit in November–December 2026 with national and international industrial and multi-institutional collaboration to promote Ayurveda.",
    ],
  },
  {
    title: "Prāṇadā 2025 – Day 1 Highlights", date: "2025-11-21",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/pr%C4%81%E1%B9%87ad%C4%81-2025-day-1-highlights.html",
    photos: [{ file: "event-2012.jpg", alt: "A guest being welcomed with a sapling", at: "50% 40%" }],
    text: [
      "Day 1 of Prāṇadā 2025 Global Summit at FIMS, SGT University, unfolded with inspiring energy as distinguished national and international leaders of Ayurveda graced the inaugural ceremony.",
      "The day began with Dhanwantari Vandana and lamp lighting, followed by the unveiling of book PRAJNANAM—a remarkable compendium on Ayurveda’s role in NCD management.",
      "A welcome address was delivered by professor (Dr.) Anil Sharma Dean FIMS to welcome of our esteemed guests, whose wisdom elevated the event:",
      "Dr. Manoranjan Sahu – Former Dean, Faculty of Ayurveda, IMS–BHU",
      "Dr. K. S. Dhiman – Vice Chancellor, Shree Krishna AYUSH University, Kurukshetra",
      "Dr. Sanjeev Sharma – Vice Chancellor, National Institute of Ayurveda, Jaipur",
      "Dr. Harsha Gramminger – President, European Ayurveda Association (Germany)",
      "Dr. Poornima Bagila Bantwal – Pro Vice-Chancellor, SGT University",
      "Dr. Vikram Chauhan – Founder-Director, Planet Ayurveda & PEACE Ayurveda School (Europe)",
      "Dr. Avtar Singh – Siddha, Ayurveda & Septa Karma Academy, UK",
      "Dr. M. R. Vasudevan Nambuthiri – Former Director, Ayurveda Medical Education, Kerala",
      "Dr. Siddalingesh M. Kudari – President, Board of Ayurveda, NCISM, New Delhi",
      "Each guest added brilliance with their insights—bridging classical Ayurveda, clinical research, ethics, and global integrative health. Their presence was truly inspiring and elevated the intellectual spirit of the summit.",
      "The day featured transformative talks on translational wound-healing research, clinical excellence in Ayurveda, global wellness pathways, and future directions for ISM practitioners.",
      "International Delegates Meet — A Global Confluence",
      "Leaders from the USA, UK, Germany, Sri Lanka, Thailand & India shared rich perspectives, strengthening global bonding and future collaborations in Ayurveda.",
      "The meet was opened by the moderator Dr Hemalatha N Potti, Professor at SGT University",
      "The expert panel did a SWOT analysis of the trade and practice of Ayurveda in their countries. The panellists were:",
      "Dr. Shekhar Annambhotla – Founder & President, AAPNA, USA",
      "Dr. V. N. Joshi – Ayurveda Educator from UK",
      "Dr. Pisit Mahasawankul – Director of Vedic Medical Astrology Centre, Thailand",
      "Dr. MWSJ Kumari – University of Colombo, Sri Lanka",
      "Dr. Hemalatha Sharma, Director of International Relation at SGT University",
      "Across Day 1 and Day 2, 14 parallel scientific sessions were conducted under the guidance of 18 Chairpersons, 22 Co-Chairpersons, and 7 Moderators, featuring an impressive 180 presenters from across India. The sessions showcased high-quality academic work, innovations, and clinical insights in Ayurveda and integrative health through paper presentations by scholars and researchers.",
      "Key themes included:",
      "AI Applications in Predictive Diagnosis",
      "Integrative Protocols for NCD Management",
      "These sessions reflected a strong emphasis on innovation, holistic care, and bridging Ayurveda with modern scientific tools.",
      "🌟 Prāṇadā 2025 Day 1 concluded as a powerful convergence of tradition, innovation, and global collaboration—setting the tone for an impactful summit ahead followed by a mind-blowing Cultural evening where FIMS students presented a stunning performance of dance and music.",
    ],
  },
  {
    title: "MoU Signing Ceremony between SGT University & UMA IVF and Fertility Solutions and a guest lecture", date: "2025-11-11",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/mou-signing-sgt-university-uma-ivf-guest-lecture.html",
    photos: [{ file: "event-1111.jpg", alt: "Both sides holding the signed memorandum of understanding", at: "50% 45%" }],
    text: [
      "MoU Signing Ceremony between SGT University & UMA IVF and Fertility Solutions",
      "The Department of Prasuti Tantra evum Stree Roga, Faculty of Indian Medical System (FIMS), SGT University, successfully organized an MoU Signing Ceremony with UMA IVF and Fertility Solutions on 11/11/2025. This collaboration aims to enhance academic, clinical, and research opportunities in the field of reproductive health and fertility care.",
      "The MoU was formally signed between Dr. Subodh Kumar, Registrar, SGT University, and Dr. Ratna Saxena, Director, UMA IVF and Fertility Solutions. The partnership is expected to strengthen hands-on training, knowledge exchange, and patient-care–oriented programs for students and faculty.",
      "Guest Lecture",
      "As part of the event, a special guest lecture was delivered by Dr. Ratna Saxena on the topic “Understanding the IVF Process – From Ovulation to Embryo Transfer.” The session provided deep insights into the scientific, clinical, and practical aspects of Assisted Reproductive Technology (ART), enriching students’ understanding of the IVF journey.",
      "Programme Flow",
      "Dr. Seema, Assistant Professor, Department of Prasuti Tantra Evum Stree Roga, initiated the programme with a warm welcome and introduction.",
      "Dr. Anil Sharma, Dean, Faculty of Indian Medical System, addressed the audience and highlighted the significance of this collaboration for academic excellence and advanced clinical exposure.",
      "Dr. Jyoti Kumbar, HOD and Professor, Department of Prasuti Tantra Evum Stree Roga, shared her valuable thoughts on the importance of integrative approaches in reproductive health and encouraged students to make the most of this partnership.",
      "The event concluded with a heartfelt Vote of Thanks delivered by Dr. Himani, Associate Professor, and Dr. Kanchan, Assistant Professor, Department of Prasuti Tantra Evum Stree Roga. They expressed gratitude to the dignitaries, resource persons, faculty members, and students for their participation and support in making the event successful.",
      "The ceremony concluded with the formal signing of the MoU, marking the beginning of a promising association between both institutions.",
    ],
  },
  {
    title: "Ayurveda Day 2025 – Wellness & Harmony", date: "2025-09-23",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/ayurveda-day-2025-wellness-harmony.html",
    photos: [{ file: "event-2309.jpg", alt: "Guests and teachers on the stage on Ayurveda Day 2025", at: "50% 40%" }],
    text: [
      "10th AYURVEDA DAY 2025 A RESOUNDING CELEBRATION OF WELLNESS FOR PEOPLE & PLANET",
      "On 23rd September 2025, the Faculty of Indian Medical System proudly celebrated 10th Ayurveda Day, in alignment with the Ministry of Ayush and NCISM directives. This year’s theme, “Ayurveda for People and Planet,” beautifully underscored the timeless relevance of Ayurveda in nurturing individual health and ecological balance.",
      "Event Highlights:",
      "Walkathon/Rally The day began with an energizing Walkathon, flagged off by the Hon’ble Vice Chancellor SGT University at 09:30 AM. Participants marched with spirited unison, chanting vibrant Ayurvedic slogans echoing slogans that celebrated the essence of Ayurveda embodying the spirit of collective wellness",
      "Ayurveda Expo Held at D Block – Lower Ground from 11:00 AM, the Expo featured:",
      "Prakriti Pareekshan",
      "Medicinal Plant Displays",
      "Personalized Diet Consultations",
      "Ayurveda-Inspired Body Art",
      "Engaging Nukkad Natak on holistic health",
      "The celebrations concluded with a dignified Valedictory Function at 02:00 PM in the C Block Auditorium. We were honored by the presence of Dr. Raghuram Bhatta, Former President, MARBISM, NCISM, GOI, Prof. Dr. Hemant Verma (Hon’ble VC), Prof. Dr. Poornima Baliga Bantwal (Hon’ble Pro VC), Prof. Dr. Anil Sharma (Dean, FIMS), and Prof. Dr. Sangeeth Somanadhapai (Dean, FNYS) who grace this occasion—their presence added prestige and momentum to the celebration. Together, we celebrated the wisdom of Ayurveda and its promise for a healthier, harmonious future.",
    ],
  },
  {
    title: "Empowering Innovation in Wellness & Entrepreneurship", date: "2025-08-27",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/empowering-innovation-in-wellness-and-entrepreneurship.html",
    photos: [{ file: "event-2209.jpg", alt: "Guests lighting the lamp, with students in the auditorium behind them", at: "50% 45%" }],
    text: [
      "Emergency Care & Ayurveda Awareness Program",
      "Faculty of Indian System of Medicine (FIMS) and SGT College of Pharmacy, in collaboration with the Institution’s Innovation Council (IIC), SGT University, hosted a dynamic session featuring regional innovation and start-up ecosystem enablers on 27th August 2025,",
      "Key Speakers:",
      "Dr. T.P. Tiwari, CEO, Dr. Nature Wellness Pvt. Ltd., Jaipur – on integrating Ayurveda with modern wellness and scaling challenges. Dr. Ankit Alawat, Co-Founder, Herbchick Protein, Gurugram – on plant-based nutrition and scientific innovation.",
      "Mr. Rishi Sharma, CEO, ACIC SGTU Foundation on fostering innovation culture, incubation support, and empowering student-led ventures. Dr. Sandeep Saini, Director Dijana Nursing Home on innovation and startup ideas.",
      "A vibrant panel discussion allowed students and faculty to engage directly with the speakers on funding, market entry, and sustainable business models. Impact Highlights:",
      "Bridging traditional Indian medicine with modern entrepreneurship",
      "Exposure to real-world innovation strategies and business models",
      "Strengthened academic-industry collaboration",
      "Motivation for students to explore entrepreneurial pathways",
      "The event concluded with a vote of thanks and a networking lunch, sparking new ideas and collaborative possibilities. Kudos to all speakers, participants, and organizers for making this initiative a true catalyst for innovation and entrepreneurial spirit.",
    ],
  },
  {
    title: "Restoring Health, Reviving Ayurveda: Successful Surgical Camp by Shalya Tantra Department", date: "2025-08-20",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/restoring-health-reviving-ayurveda-successful-surgical-camp-by-shalya-tantra-department.html",
    photos: [{ file: "Ims-event-2008.jpg", alt: "Doctors examining a patient at the surgical camp, with students looking on", at: "50% 22%" }],
    text: [
      "The Department of Shalya Tantra, Faculty of Indian Medical System, SGT University, successfully organized a Special Surgical Camp (Anorectal & Other Diseases) on 20th August 2025 at SGT Ayurveda Hospital, Gurugram.",
      "The camp offered free consultations, Ayurvedic treatment plans, laboratory facilities, and specialized para-surgical procedures, benefitting patients with conditions such as piles, fistula, fissure, hernia, abscess, and other anorectal disorders.",
      "The program was addressed by Dr. Vidhyavati, Associate Dean, FIMS, who highlighted the importance of Ayurveda in holistic health. The event concluded with a vote of thanks by Dr. Avnish Pathak, Professor & Head, Department of Shalya Tantra.",
      "The efforts of the entire Shalya Tantra team were truly commendable, and the success of the camp reflects the dedication and commitment of the department towards “Shuddh Ayurveda, Sampoorna Swasthya.”",
    ],
  },
  {
    title: "World Breastfeeding Week – Awareness & Health Camp", date: "2025-08-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/world-breastfeeding-week-awareness-and-health-camp.html",
    photos: [{ file: "event-1208.jpg", alt: "A doctor advising a patient while students take notes" }],
    text: [
      "The Department of Prasuti Tantra evum Stree Roga, Faculty of Indian Medical System organized a special gynaecological camp-“नारी को पोषण, जीवन को सृजन” on the occasion of World Breastfeeding Week. The program was inaugurated with Lamp Lighting by Dr. Geeta Garg, Officiating Dean, who also motivated students to actively learn and serve.",
      "Dr. Jyoti Kumbar (HoD & Professor, Department of Prasuti Tantra evum Stree Roga), Dr. Himani Gupta (Associate Professor), Dr. Seema Yadav (Assistant Professor), and Dr. Kanchan (Assistant Professor) examined patients, providing free consultations, treatments & investigations for women.",
      "Many patients approached the Ayurvedic Hospital and benefited from holistic Ayurvedic treatment. The event concluded with a heartfelt Vote of Thanks by Dr. Jyoti Kumbar. The camp was a blend of community service and student learning, making it a truly impactful event.",
    ],
  },
  {
    title: "SGT Stree Swasthya Samvad Lecture Series - 01", date: "2025-08-08",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/sgt-stree-swasthya-samvad-lecture-series.html",
    photos: [{ file: "event-0808.jpg", alt: "Students listening to the first lecture of the series" }],
    text: [
      "On 08/08/2025 Department of Prasuti Tantra evum Stree Roga (Dr Jyoti Kumbar, Dr Himani Gupta, Dr Seema Yadav, Dr Kanchan), Faculty Of Indian Medical System organized a lecture series “Stree Swasthya Samvad ” at Faculty of Pharmacy, Room No. 306, D- Block.",
      "The session began with a warm welcome address by Dr. Kanchan, Assistant Professor. Dr. Seema, Assistant Professor, delivered an insightful session on the role of Ayurveda in treating various Gynecological & Obstetric disorders, highlighting holistic approaches and therapeutic potential of Ayurvedic practices.",
      "The session concluded with a heartfelt Vote of Thanks by Dr. Jyoti Kumbar, HoD, Department of Prasuti Tantra evum Stree Roga, followed by an interactive discussion with the audience, where key queries were addressed.",
      "The program was highly informative and interactive, benefiting students and faculty alike.",
    ],
  },
  {
    title: "“Har Ghar Parivaar Suryanamaskar Abhiyaan” at SGT University", date: "2025-01-27",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/har-ghar-parivaar-suryanamaskar-abhiyaan-at-sgt-university.html",
    photos: [{ file: "event-0503-2.jpg", alt: "The Dean speaking at the opening of the programme", at: "50% 40%" }],
    text: [
      "Department of swasthavritta and yoga, Faculty of Indian medical system & Faculty of Naturopathic and Yogic Science SGT University in collaboration with Haryana Yog Ayog, Ayush Department & Higher education department has conducted “HAR GHAR PARIVAAR SURYANAMASKAR ABHIYAAN” at SGT University, A block, Shooting Floor on 27th January 2025. Programme started with Inauguration function and Lightning the lamp. Dr Anil Sharma, Dean FIMS gave a presidential speech and emphasised the importance of Yogic practices. 100 BAMS and BNYS students participated in the programme by registering in www.suryanamaskarharyana.in and 13 rounds of Suryanamaskar, Loosening exercises and pranayama was practiced by Yoga Sahayaks of Haryana Yog Ayog Mrs Baby Parashar and Mrs Madhavi Yadav. Total duration of the practice was 1 hour. Mementos were distributed to Yog Sahayaks by Dr Anil Sharma and Dr Sangeet Somanadapai. Saplings were distributed by Dr Vidyavati Hiremath and Dr Bharat Vats. Vote of Thanks was delivered by Dr Sangeeth Somanada Pai, Dean, FYNS, SGT University.",
    ],
  },
  {
    title: "Highlights from Day 6 of the Transitional Curriculum (Ayurshitij) 2024-25", date: "2024-11-29",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/Day%206%20of%20the%20Transitional%20Curriculum%20%28Ayurshitij%20%29%202024-25%20at%20FIMS.html",
    photos: [{ file: "event-29-11-2024.webp", alt: "A speaker being welcomed with a plant", at: "50% 36%" }],
    text: [
      "The 6th day of the Transitional Curriculum at FIMS,SGT University was a dynamic and inspiring blend of knowledge-sharing, critical thinking, motivation, and fun, showcasing the university's commitment to holistic student development.",
      "The day began with Ms. Mehreen, Assistant Professor in the Faculty of Behavioral Sciences,SGT, University,who set the tone with an engaging session that provided valuable insights into the field. This was followed by a thought-provoking discussion on Critical Thinking, led by Ms. Shweta, Assistant Professor in the Faculty of Behavioral Sciences,SGT, University, Both sessions emphasized the importance of analytical skills and self-awareness in today's complex world.",
      "Adding to the academic rigor, Dr. Dipika Yadav, Associate Professor in the Department of Kayachikitsa, FIMS,SGT, University,delivered a comprehensive lecture on National Health Status, Goals, and Policies. Her expert perspective illuminated key aspects of healthcare and policy-making, encouraging students to engage with national health challenges and solutions actively.",
      "We are thrilled to announce an inspiring motivational lecture on the theme \"Learn to Grow\" by the esteemed Dr. Vaishali Mali, Assistant Professor in the Samhita Department, CBPACS, Khera Dabar, Najafgarh.Dr. Vaishali Mali will enlighten us with her profound insights on the importance of learning as a continuous journey in personal and professional growth. This session empowered students, faculty, and enthusiasts to embrace lifelong learning as the key to achieving success and making a positive impact in their lives and the community.",
      "The day's excitement continued with a Club Introduction Session, conducted by Ms. Vidusi, Deputy Director of the DSW Department,SGT, University,Students learned about the diverse clubs and extracurricular opportunities available, fostering a sense of belonging and enthusiasm for campus life.",
      "Finally, the senior students from the Faculty of Indian Medical System (FIMS) hosted a lively session of recreational activities, ensuring that the day ended on a high note with laughter, camaraderie, and lasting memories.",
      "A big thank you to all the speakers, facilitators, and students who made this day impactful and memorable! Stay tuned for more updates as the Transitional Curriculum journey continues at SGT University!",
    ],
  },
  {
    title: "Day 4: Transitional Curriculum Program (Ayurshitij) 2024-25", date: "2024-11-25",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/Day%204%20program%20%28Ayurshitij%29%202024-25.html",
    photos: [{ file: "day-4.webp", alt: "A speaker receiving a certificate" }],
    text: [
      "Day 4: Transitional Curriculum program (Ayurshitij) 2024-25 was a perfect blend of education, professional growth, and institutional learning. The sessions began with an enlightening talk on the Introduction to Medical Systems by Dr. Rekha Phull, Professor and Hod in kayachikitsa department, followed by an inspiring discussion on Ayurveda’s Global Reach and Opportunities by Dr. Chitra, Associate professor and Hod in Ras Shastra department,highlighting the vast potential of Ayurveda on an international scale.",
      "Our transformative journey continued with an enriching lineup of activities, starting with a session by Dr. Sunita, Assistant Professor, FNYS on Stress Management and Yoga, where participants engaged in meditation and relaxation techniques to promote mental well-being. This was followed by an insightful session by Dr. Shweta Tiwari, Assistant Professor, FABS on Gender Sensitization, fostering awareness and inclusivity among students.",
      "Our Guest Speaker, Dr. Ravi Rao S. Principal KAMC, Mangalore enlightened the students with his Motivational Lecture to pursue their journey with aim and passion.",
      "The day concluded on a cheerful note with Recreational Activities, creating an atmosphere of joy, camaraderie, and team spirit.",
    ],
  },
  {
    title: "Day 3: Transitional Curriculum Program (Ayurshitij) 2024-25", date: "2024-11-25",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/Day%203%20program%20%28Ayurshitij%29%202024-25.html",
    photos: [{ file: "Ayurshitij.webp", alt: "A speaker addressing the new students", at: "50% 74%" }],
    text: [
      "Day 3: Transitional Curriculum program (Ayurshitij) 2024-25 was a perfect blend of education, professional growth, and institutional learning. The sessions began with an enlightening talk on the Introduction to Medical Systems by Dr. Rekha Phull, Professor and Hod in kayachikitsa department, followed by an inspiring discussion on Ayurveda’s Global Reach and Opportunities by Dr. Chitra, Associate professor and Hod in Ras Shastra department,highlighting the vast potential of Ayurveda on an international scale.",
      "Dr. Avnish Pathak, Professor and Hod in Shalya Tantra department, shed light on crucial topics like Medical Ethics, POSCH, Antiragging, and Grievances, emphasizing the importance of ethical practices and student welfare. Dr. Avinash Chaudhary, Associate professor and Hod in Panchkarma department, provided a comprehensive Orientation of Governing Bodies and Ayush Universities, offering insights into the administrative framework. The day concluded with Dr. Anupam Sharma, Professor and Hod in Kriya Sharir department, session on Institutional Rules, Campus Behavior, and Code of Conduct, ensuring students understand the values and expectations within the institution.",
      "Through engaging PowerPoint presentations, the day provided a holistic understanding of professional ethics, institutional behavior, and the global opportunities Ayurveda offers, shaping the path for a brighter future in holistic healthcare.",
    ],
  },
  {
    title: "Transitional Curriculum Program (Ayurshitij) 2024-25", date: "2024-11-22",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/Transitional%20Curriculum%20Program%20%28Ayurshitij%29%202024-25.html",
    photos: [{ file: "Transitional-Curriculum-Program.webp", alt: "A speaker receiving a certificate, with a student beside them", at: "10% 0%", zoom: 1.34 }],
    text: [
      "Another insightful day unfolded at the Faculty of Indian Medical System, SGT University, as part of the 15-day's Transitional Curriculum Program for the 2024-25 BAMS batch.",
      "The day began with an Overview of the BAMS Curriculum and Subjects by Dr. Vidyavati V. Hiremath, Associate Dean FIMS laying the foundation for the students' academic journey. Dr. Jyoti Kumbar, Hod and professor in strirog and prasuti tantra department, FIMS, guided the students on effective Learning Methods like self-learning, collaborative learning, lifelong learning strategies, and time management.",
      "Dr. Bharat Vats, Hod and Professor in Swasthavritta evum yoga department,FIMS illuminated the importance of ASUS (Ayurveda, Siddha, Unani, and Sowa-Rigpa) medical systems in primary healthcare, public health, and disease prevention, emphasizing their relevance in today's world. The day was concluded with a powerful Motivational Lecture by our Guest Speaker Dr. Sudhir Kumar,Hod & associate professor department of rachana sharir, ch. Brahm Parkash ayurved charak sansthan,Khera Dabur,Najafgarh. He inspired the students to pursue their journey with passion and purpose.",
      "Stay tuned for more updates as our students continue their transformation into future Ayurvedic practitioners!",
    ],
  },
  {
    title: "Importance of Pareeksha in Panchakarma Treatment", date: "2024-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/importance-of-preeksha-in-panchakarma-treament.html",
    photos: [{ file: "pareeksha.webp", alt: "Dr. Nitin Jindal speaking on examination before Panchakarma", at: "50% 60%" }],
    text: [
      "A clinical insightful session on “Importance of Preeksha in Panchakarma Treament” by Dr. Nitin Jindal, Associate Professor at Ayurvedic and Unani Tibbia College, University of Delhi, Ministry of AYUSH, organised by the Department of Panchkarma, Faculty of Indian Medical System, SGT University for the students of BAMS at SGT University.Dr. Jyoti Kumbar, I/c Dean, FIMS, SGT University delivered welcome address while Dr. Rajni Sharma, Assistant Professor, Dept. of Panchakarma introduced the guest.",
      "Dr. Jindal pin-pointed the details of assessment for the patients planned to undergo Panchakarma treatment which is very crucial for the successful conduction of the procedures.Event concluded with a vote of thanks by Dr. Alka Yadav, Assistant Professor, Dept. of Panchakarma, FIMS, SGT University.",
    ],
  },
  {
    title: "Practical Approach of Kala Sharir", date: "2024-02-12",
    page: "https://sgtuniversity.ac.in/ims/news-and-events/practical-approach-of-kala-sharir.html",
    photos: [{ file: "kalasharir.webp", alt: "Dr. Sachin Sharma receiving a memento" }],
    text: [
      "A captive session on “Practical Approach of Kala Sharir” by Dr. Sachin Sharma; Associate Professor, Department of Rachana Sharira at Shri Krishana AYUSH University, Kurukshetra, Govt. of Haryana, Ministry of AYUSH inspired the students to put ideas to use.",
      "Dr. Milind Deshmukh, I/C Head and Associate Professor, Dept. of Rachna Sharira, FIMS, SGT University, delivered the welcome address. The event was hosted by Mr. Madhav, 2nd Prof. Scholar, FIMS, SGT University.",
      "Dr. Sharma – A highly accomplished individual in the field of Rachana Sharir inspired the gathering with his knowledge and expertise in the field.",
      "Dr. Deshmukh and Dr. Jagjeet Singh felicitated Dr. Sharma with a token of gratitude, and the event concluded with a vote of thanks by Dr. Jagjeet Singh, Assistant Professor, Department of Rachana Sharir, FIMS, SGT University.",
    ],
  },
  {
    title: "Prāṇadā 2025", date: "2025-09-27", poster: true,
    page: "https://sgtuniversity.ac.in/ims/news-and-events/pranada-2025.html",
    photos: [{ file: "pranada.webp", alt: "Poster of the first global summit, Prāṇadā 2025" }],
    text: [
      "International Symposium on Unlocking Ayurveda’s Potential in the Management of Non-Communicable Diseases (NCDs)",
      "Pranada-2025 is a pioneering international summit dedicated to unlocking Ayurveda's transformative potential in the prevention and management of Non-Communicable Diseases (NCDs)-the leading global cause of mortality and morbidity. With the global health landscape grappling with challenges such as diabetes, cardiovascular diseases, respiratory disorders, cancer, and mental health issues, there is a critical need for holistic, preventive, and sustainable approaches. Organized by the Faculty of Indian Medical System (FIMS), SGT University, the summit aspires to serve as a cross-disciplinary confluence of tradition and technology-bringing together Ayurveda's timeless wisdom with innovations in healthcare, biotech, AI, and wellness industries.",
    ],
  },
  {
    title: "Hands-on Workshop on “Statistical Thinking for Researchers: SPSS and JAMOVI”", date: "2025-07-11", poster: true,
    page: "https://sgtuniversity.ac.in/ims/news-and-events/hands-on-workshop-on-spss-and-jamovi.html",
    photos: [{ file: "spss-jamovi1.webp", alt: "Poster of the workshop on SPSS and JAMOVI" }],
    text: [
      "We are pleased to inform you that SGT University, through the Centre for Biostatistics in collaboration with the Research & Development Cell, is organising a Hands-on Workshop on “Statistical Thinking for Researchers: SPSS and JAMOVI”, scheduled to be held from 24th to 26th July 2025, at Room No. 318, A Block, SGT University.",
      "This workshop aims to equip faculty members and research scholars with essential skills in statistical analysis, helping them apply statistical thinking to their research using SPSS and JAMOVI. The sessions will be led by distinguished experts from Manipal Academy of Higher Education.",
      "Key Resource Persons:",
      "Dr. Shreemathi S Mayya - Professor, Department of Data Science, PSPH, MAHE, Manipal University",
      "Dr. Asha Kamath - Associate Director, PSPH & Professor & Head, Department of Applied Statistics and Data Science, MAHE",
      "Workshop Details:",
      "Dates: 24th – 26th July 2025 (Thursday to Saturday)",
      "Time: 09:00 AM – 04:00 PM",
      "Venue: Room No. 318, A Block, SGT University",
      "Target Audience: Faculty members and PhD Scholars",
      "Registration Fee: ₹1000/-",
    ],
  },
  {
    title: "Kridotsava", date: "2024-02-12", poster: true,
    page: "https://sgtuniversity.ac.in/ims/news-and-events/kridotsava.html",
    photos: [{ file: "kridotsava.webp", alt: "Poster of the national AYUSH sports event Kridotsava" }],
    text: [
      "Kudos to the organizers and the participants on the huge success of “KRIDOTSAVA” National AYUSH Sports Event organised by Faculty of Indian Medical System, SGT University. Two days with over 200 participants of various colleges from multiple states at the Vibrant Campus of SGT University bids adieu with memories to cherish.",
      "The athletes competed fiercely with great spirits resulting in close finishes.",
      "Trophies, Medals and Certificates were awarded during the Valedictory ceremony by Prof. (Dr.) Jyoti Kumbar, Head, Dept. of PTSR and Prof. (Dr.) Avnish Pathak Head, Dept. of Shalya Tantra, FIMS, SGT University.",
      "Event concluded with a Vote of Thanks by the Chief Organizer, Dr. Parveen Yadav, Assistant Professor, FIMS, SGT University.",
    ],
  },
];
/** A story's photos, each with its place in the frame where the file has one. */
export const shots = (s: Told, own: Shot[] = []): Shot[] => s.files(own.map((p) => p.file)).map((file, i) => ({ ...own.find((p) => p.file === file), file, alt: s.photos[i]!.alt }));
/** With the words and photos of the CMS, where it has them. New stories come into this list. */
export const stories: Story[] = cmsStories("ayurveda", listed, (s) => s.page, (s, own) => ({ ...own, title: s.title, date: s.date, page: s.href, photos: shots(s, own?.photos), text: s.parts.flatMap((p) => p.li ?? [p.h ?? p.p!]) }));

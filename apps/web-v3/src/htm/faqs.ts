/** Questions, word for word from the school's pages (spacing and slips of typing put right). */
export type Ask = [string, string];
/* the FAQ page */
export const asked: Ask[] = [
  ["What programs are offered at the School of Hotel & Tourism Management (SHTM), SGT University?", "We offer undergraduate, postgraduate, and doctoral programs: Bachelor of Hotel Management (Hons. with Research), Master of Hotel Management, and Ph.D. in Hospitality & Tourism Management."],
  ["What is the eligibility criteria for admission?", "Eligibility is as per UGC norms. For undergraduate courses, candidates should have completed 10+2. For postgraduate programs, a bachelor’s degree in a relevant field is required."],
  ["What are the career opportunities after completing hotel management from SGT University?", "Graduates can pursue careers in hotels, resorts, airlines, cruise lines, event management, tourism boards, academics, and entrepreneurship."],
  ["Does the university provide placement assistance?", "Yes, SHTM has a dedicated Training & Placement Cell that collaborates with reputed hospitality brands for internships and final placements."],
  ["Are internships a part of the curriculum?", "Yes, all students undergo mandatory industrial training and internships in leading hotels, resorts, and hospitality organizations to gain hands-on experience."],
  ["What facilities are available for practical training?", "The faculty has well-equipped training restaurants, model kitchens, bakery labs, front office and housekeeping labs, and IT-enabled classrooms."],
  ["Does SHTM organize industry interactions and workshops?", "Yes, regular guest lectures, workshops, seminars, culinary competitions, and industry visits are conducted to enhance students’ exposure."],
  ["Is hostel accommodation available for students?", "Yes, SGT University provides safe and well-furnished hostel facilities for both male and female students."],
  ["How can I apply for admission?", "Applications can be submitted online through the SGT University admission portal. Admission is based on merit and as per UGC guidelines."],
  ["Why choose SHTM, SGT University for hospitality education?", "SHTM offers industry-oriented programs, expert faculty, world-class infrastructure, strong industry tie-ups, and global exposure, preparing students for successful careers in hospitality and tourism."],
];
/* the programme pages */
export const salary: Ask = ["How much salary does one get after pursuing Hotel Management?", "Depending upon the year of experience and nature of the job, the salary ranges from 5 to 17 LPA after pursuing Hotel Management."];
export const baristaAsked: Ask[] = [
  ["Do I need to be an SGT student to join?", "No, the course is open to everyone, including external professionals and enthusiasts, provided they meet the 10+2 eligibility requirement."],
  ["What kind of equipment will I train on?", "You will train in a world-class Barista Lab featuring professional espresso stations with industry-standard machines and a dedicated cupping/sensory lab."],
  ["Can I skip the Foundation level?", "While Foundation is recommended for beginners, those with verifiable industry experience may inquire about direct entry into the Intermediate level."],
  ["Will I get a certificate after each level?", "Yes, a skill-based certificate is awarded upon the successful completion of each level, strengthening your professional CV."],
  ["Is the course recognised internationally?", "The curriculum is designed to international benchmarks and aligned with global speciality coffee standards, making it ideal for careers in India and abroad."],
  ["Are the materials and coffee beans included in the fee?", "Yes, the course fee includes all raw materials, high-quality coffee beans, and access to the Barista Lab equipment."],
  ["Are the classes held daily for the 2-week courses?", "The schedule is designed to be flexible; specific batch timings (morning/evening) can be selected at the time of registration."],
];
const about: Ask = ["What is hotel management all about?", "Hotel management is the thorough supervision and management of every facet of a hotel, from financial performance and guest services to housekeeping, food and beverage, and staffing, with the goal of providing a lucrative and satisfying stay for all."];
const scope = "As the tourism industry is changing at a very rapid pace, the scope of Hotel Management is very vast.";
const prospects = "After pursuing Hotel Management program one can join as Front Office Manager, Hotel Manager, Event Manager, Food and Beverage Manager, Housekeeping Manager, Sales and Marketing Manager, Restaurant Manager, Catering Manager, Chef, Concierge, etc.";
export const bhmAsked: Ask[] = [about, ["What is the scope of hotel management?", scope],
  ["Who is eligible for hotel management?", "Any aspirant who has completed 10+2 education or equivalent, in any stream, with a minimum score of 55% marks can pursue Bachelor of Hotel Management."], salary, ["What are the career prospects after a Bachelor of Hotel Management?", prospects], asked[4]];
export const mhmAsked: Ask[] = [about, ["What is the scope of the Master of Hotel Management course?", scope],
  ["Who is eligible for the Master of Hotel Management course?", "Any aspirant who has completed a graduation degree with at least 55% marks in aggregate from a recognised University."], salary, ["What are the career prospects after a Master of Hotel Management?", prospects], asked[4]];
export const phdAsked: Ask[] = [
  ["What is the scope of a Ph.D. in Hotel Management?", "A Ph.D. in Hotel Management offers diverse career opportunities in academia, research, industry, and consultancy. The program also opens doors to senior leadership and training roles in hotel chains, tourism boards, and hospitality education institutions. With a focus on innovation and strategic management, Ph.D. holders are well-equipped to influence the future of the hospitality industry both in India and internationally."],
  ["Who is eligible for a Ph.D. in Hotel Management?", "Any aspirant who has completed a postgraduation degree in the relevant field with at least 55% marks in aggregate from a recognised University."],
  ["What are the career prospects after a Ph.D. in Hotel Management?", "Graduates can work as university professors, researchers, or academic consultants. In the industry, they can take on leadership roles in hotel chains, become hospitality trainers, or work as consultants in areas like service quality, sustainability, and tourism strategy. There are also opportunities in government tourism departments and international organizations."], about,
];

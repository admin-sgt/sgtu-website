/**
 * Placeholder content for the two "explore" sections on the admissions page:
 * career paths by programme, and the people a visitor can talk to.
 *
 * INTERIM, all of it. These sections stand in for two embedded services the
 * university plans to add: a careers-outcomes tool (career paths, salaries and
 * employment trends per programme) and a peer-chat tool (chat with student,
 * parent and alumni ambassadors and with counsellors). When they are chosen,
 * replace these sections with their embeds, or map their data into these
 * shapes. Until then the page labels both sections as previews with sample
 * figures and sample profiles: none of the salaries, trends or people below
 * are real. The recruiter names are the companies on the homepage's
 * recruiters strip.
 */
import type { ImageMetadata } from "@/lib/image";
import aiLab from "@/media/engineering-ai-lab.jpg";
import computerLab from "@/media/computer-lab-wide.jpg";
import cobotics from "@/media/cobotics.jpg";
import mgmt from "@/media/management-discussion.jpg";
import placement from "@/media/placement-training.jpg";
import blazers from "@/media/students-blazers.jpg";
import dental from "@/media/dental-preclinical.jpg";
import patientCare from "@/media/medical-patient-care.jpg";
import cellCulture from "@/media/research-cell-culture.jpg";
import controlRoom from "@/media/media-control-room.jpg";
import lectureHall from "@/media/lecture-hall.jpg";
import runway from "@/media/design-runway.jpg";

export type Tone = "cyan" | "magenta" | "mint" | "purple" | "gold" | "sky" | "sweet";

export type Career = {
  id: string;
  title: string;
  image: ImageMetadata;
  alt: string;
  /** Average starting salary, a year after graduating (sample). */
  salary: string;
  /** Openings index, eight half-yearly points from Jan 2023 to Jun 2026 (sample). */
  trend: number[];
  recruiters: string[];
  roles: { title: string; salary: string; text: string }[];
};

export type Programme = { id: string; label: string; short: string; tone: Tone; careers: Career[] };

export const trendRange = ["Jan 2023", "Jun 2026"];

export const programmes: Programme[] = [
  {
    id: "cse",
    label: "B.Tech Computer Science",
    short: "Computer Science",
    tone: "cyan",
    careers: [
      {
        id: "cse-dev",
        title: "Software developers and engineers",
        image: computerLab,
        alt: "Students working at computers in a lab",
        salary: "₹6.5 lakh",
        trend: [52, 58, 55, 61, 66, 63, 70, 74],
        recruiters: ["Infosys", "TCS", "Wipro", "HCL", "Cognizant", "Tech Mahindra"],
        roles: [
          { title: "Software engineer", salary: "₹4.5 to ₹9 lakh", text: "Builds and maintains applications, from the database to the screen, in a product or services team." },
          { title: "Full-stack developer", salary: "₹5 to ₹10 lakh", text: "Works across a web app's front end and server, shipping features end to end." },
          { title: "QA automation engineer", salary: "₹4 to ₹7.5 lakh", text: "Writes the automated tests that catch bugs before a release goes out." },
        ],
      },
      {
        id: "cse-data",
        title: "Data scientists and AI engineers",
        image: aiLab,
        alt: "Students at work in the AI lab",
        salary: "₹8 lakh",
        trend: [30, 34, 41, 47, 52, 60, 66, 71],
        recruiters: ["Amazon", "IBM", "Oracle", "Accenture", "Deloitte"],
        roles: [
          { title: "Data analyst", salary: "₹4.5 to ₹8 lakh", text: "Turns raw data into reports and dashboards that teams use to decide." },
          { title: "Machine learning engineer", salary: "₹7 to ₹14 lakh", text: "Trains, tests and deploys the models behind recommendations, search and forecasting." },
        ],
      },
      {
        id: "cse-cloud",
        title: "Cloud and infrastructure engineers",
        image: cobotics,
        alt: "Students programming a collaborative robot",
        salary: "₹7 lakh",
        trend: [44, 47, 50, 49, 55, 58, 57, 62],
        recruiters: ["Amazon", "Oracle", "IBM", "Airtel", "HCL"],
        roles: [
          { title: "Cloud engineer", salary: "₹5.5 to ₹11 lakh", text: "Sets up and runs the servers, networks and storage that apps run on." },
          { title: "DevOps engineer", salary: "₹6 to ₹12 lakh", text: "Automates how code is built, tested and released, and keeps systems up." },
        ],
      },
    ],
  },
  {
    id: "mba",
    label: "MBA",
    short: "MBA",
    tone: "magenta",
    careers: [
      {
        id: "mba-consult",
        title: "Management consultants and business analysts",
        image: mgmt,
        alt: "Management students in a group discussion",
        salary: "₹7.5 lakh",
        trend: [48, 51, 49, 54, 58, 56, 61, 64],
        recruiters: ["Deloitte", "Accenture", "Cognizant", "Infosys", "TCS"],
        roles: [
          { title: "Business analyst", salary: "₹5 to ₹9 lakh", text: "Maps how a business works and recommends changes, with the data to back them." },
          { title: "Associate consultant", salary: "₹6 to ₹11 lakh", text: "Works with client teams on strategy, operations or technology projects." },
        ],
      },
      {
        id: "mba-sales",
        title: "Sales and business development managers",
        image: placement,
        alt: "Students in a placement training session",
        salary: "₹6 lakh",
        trend: [60, 57, 62, 64, 61, 66, 69, 68],
        recruiters: ["Airtel", "DLF", "Amazon", "Max Healthcare", "Cipla"],
        roles: [
          { title: "Business development executive", salary: "₹4 to ₹7 lakh", text: "Finds new customers and partners, and turns conversations into contracts." },
          { title: "Key account manager", salary: "₹6 to ₹10 lakh", text: "Looks after a company's most important clients and grows the relationship." },
        ],
      },
      {
        id: "mba-marketing",
        title: "Marketing and brand managers",
        image: blazers,
        alt: "Students in blazers on campus",
        salary: "₹6.5 lakh",
        trend: [42, 45, 44, 50, 53, 55, 54, 59],
        recruiters: ["The Oberoi Group", "DLF", "Glenmark", "Amazon", "Airtel"],
        roles: [
          { title: "Digital marketing manager", salary: "₹5 to ₹9 lakh", text: "Plans and runs campaigns across search, social and email, and measures what works." },
          { title: "Brand executive", salary: "₹4.5 to ₹8 lakh", text: "Shapes how a product looks, sounds and is talked about in the market." },
        ],
      },
    ],
  },
  {
    id: "bds",
    label: "BDS and health sciences",
    short: "Health sciences",
    tone: "mint",
    careers: [
      {
        id: "bds-dentist",
        title: "Dental surgeons",
        image: dental,
        alt: "Dental students practising in the pre-clinical lab",
        salary: "₹5 lakh",
        trend: [55, 56, 58, 60, 61, 63, 65, 66],
        recruiters: ["Max Healthcare", "Medanta"],
        roles: [
          { title: "Associate dentist", salary: "₹3.6 to ₹7 lakh", text: "Treats patients in a hospital or private practice, under a senior dentist at first." },
          { title: "Dental officer", salary: "₹5 to ₹9 lakh", text: "Runs dental care in the armed forces, public health services or a corporate clinic." },
        ],
      },
      {
        id: "bds-clinical",
        title: "Clinical and patient-care professionals",
        image: patientCare,
        alt: "A student caring for a patient in the teaching hospital",
        salary: "₹4.5 lakh",
        trend: [50, 53, 57, 59, 62, 61, 65, 69],
        recruiters: ["Medanta", "Max Healthcare", "Cipla"],
        roles: [
          { title: "Clinical coordinator", salary: "₹3.5 to ₹6 lakh", text: "Keeps a ward, clinic or trial running smoothly between doctors, patients and records." },
          { title: "Hospital administrator", salary: "₹4.5 to ₹8 lakh", text: "Manages a department's people, budget and quality standards." },
        ],
      },
      {
        id: "bds-research",
        title: "Pharmaceutical and research scientists",
        image: cellCulture,
        alt: "A researcher working with cell cultures",
        salary: "₹5.5 lakh",
        trend: [40, 42, 47, 45, 50, 54, 53, 58],
        recruiters: ["Cipla", "Glenmark"],
        roles: [
          { title: "Research associate", salary: "₹4 to ₹7 lakh", text: "Runs experiments and records results in a pharmaceutical or university lab." },
          { title: "Clinical research associate", salary: "₹4.5 to ₹8 lakh", text: "Monitors clinical trials so they follow the protocol and the regulations." },
        ],
      },
    ],
  },
  {
    id: "jmc",
    label: "BA Journalism and Mass Communication",
    short: "Mass Communication",
    tone: "purple",
    careers: [
      {
        id: "jmc-media",
        title: "Journalists and content producers",
        image: controlRoom,
        alt: "Students operating the media control room",
        salary: "₹4 lakh",
        trend: [46, 44, 47, 50, 49, 53, 55, 54],
        recruiters: ["Amazon", "Airtel", "The Oberoi Group"],
        roles: [
          { title: "Reporter", salary: "₹3 to ₹6 lakh", text: "Finds, checks and tells stories for print, TV or digital news." },
          { title: "Video producer", salary: "₹3.5 to ₹7 lakh", text: "Plans, shoots and edits video for news, brands or streaming." },
        ],
      },
      {
        id: "jmc-pr",
        title: "PR and corporate communications",
        image: lectureHall,
        alt: "Students in a lecture hall",
        salary: "₹4.5 lakh",
        trend: [38, 41, 43, 42, 47, 50, 52, 55],
        recruiters: ["DLF", "Deloitte", "Max Healthcare", "Glenmark"],
        roles: [
          { title: "PR executive", salary: "₹3.5 to ₹6.5 lakh", text: "Builds an organisation's reputation with the press, the public and partners." },
          { title: "Communications officer", salary: "₹4 to ₹7.5 lakh", text: "Writes the announcements, reports and internal news that keep everyone informed." },
        ],
      },
      {
        id: "jmc-digital",
        title: "Social media and digital creators",
        image: runway,
        alt: "Students on stage at a fashion show",
        salary: "₹4 lakh",
        trend: [35, 40, 46, 51, 55, 60, 63, 67],
        recruiters: ["Amazon", "Airtel", "The Oberoi Group", "DLF"],
        roles: [
          { title: "Social media manager", salary: "₹3.5 to ₹7 lakh", text: "Runs a brand's channels: planning posts, replying to people and reading the numbers." },
          { title: "Content strategist", salary: "₹4 to ₹8 lakh", text: "Decides what a brand publishes, where and why, and how to tell if it's working." },
        ],
      },
    ],
  },
];

/* ── People to talk to ─────────────────────────────────────────────── */
export type PersonKind = "student" | "parent" | "alumni" | "counsellor";

export type Person = {
  name: string;
  kind: PersonKind;
  role: string;
  area: string;
  from: string;
  state: string;
  interests: string[];
  about: string;
  tone: Tone;
};

export const personKinds: { id: PersonKind; label: string; icon: string }[] = [
  { id: "student", label: "Students", icon: "graduation-cap" },
  { id: "parent", label: "Parents", icon: "users" },
  { id: "alumni", label: "Alumni", icon: "award" },
  { id: "counsellor", label: "Counsellors", icon: "message" },
];

export const people: Person[] = [
  { name: "Aarav", kind: "student", role: "B.Tech Computer Science, 3rd year", area: "Engineering", from: "Jaipur, Rajasthan", state: "Rajasthan", interests: ["Coding clubs", "Cricket", "Hackathons"], about: "I came for the AI lab and stayed for the people. Ask me about hostels, projects, or how hard first year really is.", tone: "cyan" },
  { name: "Simran", kind: "student", role: "BDS, 4th year", area: "Health sciences", from: "Ludhiana, Punjab", state: "Punjab", interests: ["Bhangra", "Community camps", "Reading"], about: "Clinical postings start early here. Happy to talk about the dental hospital, exams and life as a day scholar.", tone: "mint" },
  { name: "Kabir", kind: "student", role: "MBA, 2nd year", area: "Management", from: "Gurugram, Haryana", state: "Haryana", interests: ["Startups", "Football", "Public speaking"], about: "I switched from engineering to management. Ask me about internships, placements and the case competitions.", tone: "magenta" },
  { name: "Meher", kind: "student", role: "BA Journalism and Mass Communication, 2nd year", area: "Media", from: "Dehradun, Uttarakhand", state: "Uttarakhand", interests: ["Photography", "Podcasts", "Theatre"], about: "Our studio and control room are open to us from first year. I'll tell you what a week in media school looks like.", tone: "purple" },
  { name: "Rohan", kind: "student", role: "B.Pharm, 3rd year", area: "Health sciences", from: "Patna, Bihar", state: "Bihar", interests: ["Research", "Badminton", "Quizzing"], about: "Moving from Bihar was a big step. Ask me about settling in, food, and the research labs.", tone: "sky" },
  { name: "Sunita Sharma", kind: "parent", role: "Parent of a B.Tech student", area: "Engineering", from: "Delhi", state: "Delhi", interests: ["Safety", "Hostels", "Fees"], about: "We visited three universities before choosing. Ask me what mattered to us as parents and how the first year went.", tone: "gold" },
  { name: "Rajesh Verma", kind: "parent", role: "Parent of an MBBS student", area: "Health sciences", from: "Lucknow, Uttar Pradesh", state: "Uttar Pradesh", interests: ["Medical admissions", "Hostels", "Transport"], about: "I can tell you how NEET counselling and admission worked for our family, and how we stay in touch with the college.", tone: "sweet" },
  { name: "Nikhil", kind: "alumni", role: "B.Tech 2022, now a software engineer", area: "Engineering", from: "Faridabad, Haryana", state: "Haryana", interests: ["Placements", "Interview prep"], about: "I was placed in my final year. Ask me how placement training worked and what I'd do differently.", tone: "cyan" },
  { name: "Ananya", kind: "alumni", role: "MBA 2023, now in brand marketing", area: "Management", from: "Chandigarh", state: "Chandigarh", interests: ["Marketing", "Internships"], about: "My summer internship turned into my first job. Happy to talk careers, specialisations and campus life.", tone: "magenta" },
  { name: "Priya Malhotra", kind: "counsellor", role: "Admissions counsellor, undergraduate", area: "Engineering", from: "SGT University, Gurugram", state: "Haryana", interests: ["Eligibility", "Scholarships", "Hindi, English"], about: "I help students choose a programme and check eligibility, scholarships and fees before they apply.", tone: "gold" },
  { name: "Imran Khan", kind: "counsellor", role: "Admissions counsellor, medical and dental", area: "Health sciences", from: "SGT University, Gurugram", state: "Haryana", interests: ["NEET counselling", "Documents", "Hindi, English, Urdu"], about: "Ask me about NEET rounds, the documents you need and what happens on counselling day.", tone: "mint" },
];

export const areas = [...new Set(people.map((p) => p.area))].sort();
export const states = [...new Set(people.map((p) => p.state))].sort();

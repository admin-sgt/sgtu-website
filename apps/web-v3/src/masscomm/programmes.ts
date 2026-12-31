/**
 * The eight programmes, each with everything its own page on
 * sgtuniversity.ac.in/masscomm/programmes says (read 30 Dec 2026). Names, durations
 * and specialisations come from data/programmes.ts, eligibility and fees in short from content.ts.
 */
import type { ImageMetadata } from "astro";
import type { Programme } from "@/data/programmes";
import theatre from "@/media/masscomm/inner/prog-theatre.jpg";
import ba from "@/media/masscomm/inner/prog-ba.webp";
import drone from "@/media/masscomm/inner/prog-drone.jpg";
import film from "@/media/masscomm/inner/prog-film.jpg";
import ma from "@/media/masscomm/inner/prog-ma.webp";
import phd from "@/media/masscomm/inner/prog-phd.webp";
import photoEditing from "@/media/masscomm/inner/photo-editing.jpg";
import { about, keyFacts, levelName, ours } from "./content";
import { own, PROGRAMMES } from "./pages";

type Outcome = { title: string; text?: string };
type Details = {
  /** The name as a page title. */
  title: string;
  photo: ImageMetadata; alt: string;
  /** Length on a scale of eight semesters: from the shorter to the longer form. None: no fixed length. */
  span?: [number, number];
  terms?: string;
  overview: string[];
  subjects?: string[];
  outcomes: Outcome[];
  eligibility: string;
  fee: { amount: string; per: string }[];
  scholarship?: string;
  careers: string[];
  asks: { q: string; a: string }[];
};

const mediaCareers = [
  "News Reporter / Multimedia Journalist (MoJo)", "Content Creator / Influencer", "Video Editor / Motion Graphics Artist", "Anchor / TV Host", "Social Media Executive",
  "Public Relations Assistant", "Content Writer / Translator (Govt)", "Drone Cinematographer", "Community Media Executive", "Media Assistant / Technical Assistant (Govt Ministries & PIB)",
  "Media Strategist / Digital Campaign Manager", "Data Journalist / Infographics Specialist", "UI/UX Content Designer", "Podcast Producer / Audio Documentary Maker", "Corporate Communication Manager",
  "Media Consultant (Ministry/NGO/UNESCO)", "Graphic Designer", "Fact Checker", "Event Manager", "Lighting Expert", "Photographer",
];
const whatIs = { q: "What is mass communication all about?", a: "A journalism and mass communication course teaches students how to gather, transmit, and share information with large audiences. It also covers the latest media technologies and techniques." };
const certificate = { span: [0.5, 1] as [number, number], eligibility: "10+2 (any stream)", fee: [{ amount: "₹35,000", per: "for 3 months" }, { amount: "₹60,000", per: "for 6 months" }] };
const list = (...titles: string[]): Outcome[] => titles.map((title) => ({ title }));
/** The answers all certificate pages share. */
const who = "Anyone who has completed 10+2 in any stream is eligible.", long = "The program is available in 3-month and 6-month formats.", cost = "The fee is ₹35,000 for 3 months and ₹60,000 for 6 months.";

const details: Record<string, Details> = {
  "masscomm-ba-in-journalism-and-mass-communication-bjmc": {
    title: "BA in Journalism and Mass Communication",
    photo: ba, alt: "Students interviewing a guest on camera",
    span: [6, 8], terms: "6 or 8 semesters",
    overview: [
      "The Bachelor of Arts in Journalism and Mass Communication (Hons. with Research) program at SGT University offers students the choice of a 3-year or a 4-year honors degree with research. This program provides a strong foundation for aspiring media professionals.",
      "The program combines theoretical knowledge with practical skills in journalism, digital media, and communication. It includes a research component that enhances students’ understanding and engagement with the field.",
      "The program prepares students for dynamic careers in media and communication through hands-on experience and comprehensive training.",
    ],
    outcomes: [
      { title: "Master core media skills", text: "Develop strong writing, reporting, editing, and production abilities across print, broadcast, and digital platforms." },
      { title: "Understand media theories and ethics", text: "Gain conceptual clarity on communication models, media laws, ethics, and societal impact of mass media." },
      { title: "Build cross-platform content expertise", text: "Learn storytelling for TV, radio, web, podcasts, and social media using industry-standard tools and techniques." },
      { title: "Develop strategic communication skills", text: "Create impactful campaigns in advertising, public relations, and digital marketing with data-driven insights." },
      { title: "Enhance critical thinking and analysis", text: "Evaluate media messages and trends through socio-political, cultural, and economic lenses." },
      { title: "Cultivate leadership and teamwork", text: "Manage real-world media projects, work in teams, and lead assignments to build organizational skills." },
      { title: "Undertake independent media research", text: "Design and execute a research project in journalism, digital media, or communication studies using qualitative and/or quantitative methods." },
      { title: "Contribute to media innovation", text: "Explore emerging media technologies and contribute to knowledge creation through academic writing and presentations." },
      { title: "Prepare for higher studies or careers", text: "Be ready for roles in media, academia, research, or postgraduate studies with a solid academic and professional foundation." },
    ],
    eligibility: "10+2 education or equivalent, in any stream, with a minimum score of 55% marks with English as one of the subjects.",
    fee: [{ amount: "₹75,000", per: "per semester" }, { amount: "₹1,50,000", per: "per year" }],
    scholarship: "Up to 100% merit-based scholarships available.",
    careers: mediaCareers,
    asks: [
      whatIs,
      { q: "How much salary does one get after pursuing BAJMC?", a: "Depending upon the years of experience and nature of the job, the salary ranges from 4 to 15 LPA after pursuing BAJMC." },
      { q: "What is the scope of BAJMC?", a: "The scope of BAJMC is wide and diverse, as journalism covers a wide range of topics, issues, and fields." },
      { q: "Who is eligible for mass communication?", a: "Anyone who has passed 10+2 education or equivalent in any stream with a minimum score of 55% marks with English as one of the subjects can apply for BAJMC at SGT University." },
    ],
  },
  "masscomm-mjmc-master-in-arts-journalism-and-mass-communication": {
    title: "MA in Journalism and Mass Communication",
    photo: ma, alt: "Students and their teacher looking at pictures on a camera",
    span: [4, 4], terms: "4 semesters",
    overview: [
      "The Master of Arts in Journalism and Mass Communication (MAJMC) at SGT University is a dynamic two-year postgraduate program designed to build future media professionals, content strategists, and research scholars. The program blends advanced theoretical knowledge with applied skills in journalism, broadcasting, digital communication, and public engagement.",
      "MAJMC emphasizes technological integration, media research, and hands-on training. Students learn to harness tools like AI, analytics platforms, and multimedia production suites to create, analyze, and distribute impactful content.",
      "The course also includes a dissertation/research project, fostering a strong academic foundation for those aspiring to pursue M.Phil. or Ph.D. in communication and media studies.",
      "Graduates emerge as tech-savvy, critically aware, and ethically grounded communication experts ready to thrive in journalism, corporate communication, digital strategy, and academic fields.",
    ],
    subjects: ["Advanced News Reporting and Editing", "Broadcast Media Production", "Media Laws, Ethics & Policy", "Development Communication", "Digital Journalism & AI in Media", "Public Relations & Corporate Communication", "Communication Theories and Research Methodology", "Advertising and Brand Communication", "Data-Driven Storytelling and Analytics", "Dissertation / Project Work"],
    outcomes: [
      { title: "Advanced media knowledge", text: "Understand complex media ecosystems, policies, and the role of journalism in democracy and society." },
      { title: "Tech and AI integration in media", text: "Use AI tools, data analytics, and digital platforms for content creation and strategic communication." },
      { title: "Communication research proficiency", text: "Conduct independent research using both qualitative and quantitative methodologies to explore media impact." },
      { title: "Professional writing and multimedia production", text: "Produce high-quality multimedia content for traditional and digital platforms." },
      { title: "Strategic thinking and media planning", text: "Design and execute public relations, advertising, and social impact campaigns with measurable outcomes." },
      { title: "Leadership and team collaboration", text: "Exhibit leadership and collaborative skills essential for managing media projects and teams." },
      { title: "Ethical and critical awareness", text: "Analyze and address ethical challenges in journalism and mass communication using critical thinking." },
      { title: "Readiness for higher studies and research", text: "Build a strong foundation for doctoral studies or research-oriented careers in communication." },
      { title: "Prepare for higher studies or careers", text: "Be ready for roles in media, academia, research, or postgraduate studies with a solid academic and professional foundation." },
    ],
    eligibility: "Bachelor degree in Journalism, Mass Communication, or a related field, with 50% minimum aggregate marks.",
    fee: [{ amount: "₹60,000", per: "per semester" }, { amount: "₹1,20,000", per: "per year" }],
    scholarship: "Up to 100% merit-based scholarships. Terms and conditions apply.",
    careers: mediaCareers,
    asks: [
      { q: "What is the MA in Journalism and Mass Communication program at SGT University?", a: "The MA Journalism and Mass Communication program at SGT University is a two year postgraduate degree that combines media studies with hands-on training and research. The program is designed to equip students with the skills needed for careers in journalism, digital media, public relations, and communication research." },
      { q: "What are the eligibility criteria for admission?", a: "To be eligible, candidates must have completed a bachelor’s degree in journalism, mass communication, or a related field with a minimum of 50 percent aggregated marks." },
      { q: "What are the key subjects taught in this journalism and mass communication course?", a: "Key subjects include: News Reporting and Editing, Digital Journalism, Media Laws and Ethics, Public Relations and Advertising, Media Research Methods, Multimedia Production, Communication Theories." },
      { q: "Does the university provide placement support?", a: "Yes, SGT University has a dedicated placement cell, the ‘Centre for Career Advancement,’ that connects students with top media houses, communication agencies, and corporate firms." },
    ],
  },
  "masscomm-phd-in-jmc-journalism-and-mass-communication": {
    title: "Ph.D. in Journalism & Mass Communication",
    photo: phd, alt: "Two scholars working together at a laptop",
    overview: [
      "The Doctor of Philosophy (PhD) in Journalism and Mass Communication program at SGT University is designed to develop scholars and researchers with advanced expertise in media, journalism, and communication studies.",
      "This research-intensive program integrates theoretical frameworks with critical analysis, focusing on areas such as media ethics, digital communication, journalism studies, public relations, and media policy. Scholars engage in independent research, interdisciplinary collaborations, and academic discourse, contributing to the evolving landscape of mass communication.",
      "With a strong emphasis on academic rigor and scholarly contributions, the program prepares graduates for careers in academia, media research, policy-making, and consultancy.",
    ],
    outcomes: [
      { title: "Demonstrate advanced research competency", text: "Formulate, design, and conduct original research in journalism, digital media, PR, or communication studies." },
      { title: "Critically engage with media theories", text: "Analyze and apply advanced theoretical frameworks to media, communication, and cultural phenomena." },
      { title: "Publish in peer-reviewed journals", text: "Produce high-quality research papers and contribute to scholarly discourse through national and international publications." },
      { title: "Apply interdisciplinary research methods", text: "Use both qualitative and quantitative approaches to address complex media and communication issues." },
      { title: "Address contemporary media challenges", text: "Investigate emerging issues like fake news, media ethics, political communication, AI in media, and audience behavior." },
      { title: "Present research at academic forums", text: "Communicate findings effectively through conferences, symposia, and workshops at national and global levels." },
      { title: "Contribute to knowledge and policy", text: "Offer research-based insights that influence academia, media practices, and communication policies." },
      { title: "Pursue leadership in academia or industry", text: "Prepare for roles as university faculty, media consultants, policy advisors, or think tank researchers." },
    ],
    eligibility: "Postgraduate in the concerned specialization with at least 55% marks.",
    fee: [{ amount: "₹1,50,000", per: "per year" }],
    careers: ["Professor / Assistant Professor", "Academic Researcher", "Academic Administrator", "Curriculum Developer", "Postdoctoral Fellow / International Research Scholar", "Media Consultant", "Content Strategist / Communication Director", "Policy Analyst / Media Policy Advisor", "Media Research Head (TRP / Audience Insight)", "Editor / Senior Journalist"],
    asks: [
      whatIs,
      { q: "How much salary does one get after pursuing a PhD in mass communication?", a: "Depending upon the years of experience and nature of the job, the salary ranges from 4 to 15 LPA after pursuing mass communication." },
      { q: "What is the scope of journalism?", a: "The scope of journalism is wide and diverse, as journalism covers a wide range of topics, issues, and fields." },
      { q: "Who is eligible for the PhD?", a: "Anyone who has passed post-graduation or an equivalent in the related stream with a minimum score of 55% marks can apply for a PhD in Mass Communication at SGT University." },
    ],
  },
  "masscomm-professional-certificate-drone-media-production": {
    ...certificate, title: "Drone Media Production",
    photo: drone, alt: "A student flying a drone in the campus garden",
    overview: [
      "This program introduces learners to the creative and technical aspects of drone-based media production. It covers drone operations, aerial photography, videography, safety regulations, and storytelling techniques.",
      "Students gain hands-on experience in capturing cinematic aerial visuals for journalism, filmmaking, advertising, and digital content creation, preparing them for emerging opportunities in the drone media industry.",
    ],
    outcomes: list("Understand drone technology, components, and safety protocols", "Learn aerial photography and videography techniques", "Gain knowledge of drone regulations and ethical usage", "Develop skills in camera movement and cinematic aerial shots", "Perform basic editing of drone footage for media production", "Planning aerial shoots for news, documentaries, and films", "Understanding weather, lighting, and flight planning", "Hands-on practice with drone operation and controls"),
    careers: ["Drone Videographer / Aerial Cinematographer", "News Media Drone Operator", "Documentary Filmmaking Assistant", "Real Estate Aerial Photographer", "Event Drone Coverage Specialist", "Social Media Content Creator (Aerial Content)", "Freelance Drone Media Professional", "Production House Drone Technician", "Digital Marketing & Tourism Content Creator"],
    asks: [
      { q: "What is the eligibility for this course?", a: "Candidates who have completed 10+2 in any stream are eligible to apply." },
      { q: "What is the duration of the program?", a: "The course is offered in two formats: 3 months and 6 months." },
      { q: "What is the fee structure?", a: "The fee is ₹35,000 for the 3-month program and ₹60,000 for the 6-month program." },
      { q: "Will practical drone training be provided?", a: "Yes, the program includes hands-on training in drone handling, aerial photography, and videography." },
      { q: "What career opportunities are available after completion?", a: "Students can work in aerial videography, filmmaking, news media, event coverage, and digital content production." },
    ],
  },
  "masscomm-professional-certificate-graphics-animation": {
    ...certificate, title: "Graphics and Animation",
    photo: photoEditing, alt: "A student editing at a computer, with a camera on the desk",
    overview: [
      "This program provides a strong foundation in graphic design and animation principles. Learners explore visual communication, digital illustration, motion graphics, and 2D/3D animation tools.",
      "The course focuses on creativity, design thinking, and industry-relevant software skills, enabling students to create engaging visual content for media, advertising, gaming, and digital platforms.",
    ],
    outcomes: list("Understanding the fundamentals of design and visual communication", "Learning typography, color theory, and layout design", "Creating digital illustrations and graphics", "Introduction to 2D animation techniques", "Logo design and branding fundamentals", "Motion graphics basics for digital platforms", "Editing images for social media and marketing", "Working with graphic design software tools"),
    careers: ["Graphic Designer", "Motion Graphics Designer", "Social Media Creative Designer", "Advertising Agency Designer", "Animation Assistant (2D)", "UI Visual Designer (Entry Level)", "Freelance Graphic Artist", "YouTube Thumbnail & Content Designer", "Digital Marketing Creative Executive"],
    asks: [
      { q: "Who can apply for this program?", a: "Students who have completed 10+2 in any stream can apply." },
      { q: "How long is the course?", a: "The program duration is 3 months or 6 months." },
      { q: "What is the course fee?", a: cost },
      { q: "What skills will I learn in this course?", a: "Students learn graphic design, digital illustration, motion graphics, and the fundamentals of animation." },
      { q: "What career paths are available after this course?", a: "Graduates can work in graphic design or in animation studios, advertising agencies, and digital media companies." },
    ],
  },
  "masscomm-professional-certificate-acting-theatre-arts": {
    ...certificate, title: "Acting & Theatre Arts",
    photo: theatre, alt: "Performers in costume on a lit stage",
    overview: [
      "This program is designed to develop acting skills and stage performance techniques. It covers voice modulation, body language, character development, improvisation, and theatre production basics.",
      "Through practical workshops and performances, students build confidence, creativity, and communication skills for careers in theatre, film, television, and digital media.",
    ],
    outcomes: list("Understanding basics of acting and performance", "Voice modulation and dialogue delivery", "Body language and stage presence development", "Script reading and character analysis", "Improvisation and theatre exercises", "Stage acting and performance techniques", "Camera acting fundamentals", "Confidence building and communication skills"),
    careers: ["Theatre Actor", "Film & TV Actor (Entry Level)", "Voice Over Artist", "Stage Performer", "Acting Coach Assistant", "YouTube/Short Video Performer"],
    asks: [
      { q: "Who is eligible to enroll in this program?", a: who },
      { q: "What is the duration of the course?", a: long },
      { q: "What is the course fee?", a: cost },
      { q: "Does the course include practical performance training?", a: "Yes, the program includes acting exercises, stage performance, and theatre workshops." },
      { q: "What opportunities are available after completing the course?", a: "Students can pursue careers in theatre, film, television, anchoring, and digital media content creation." },
    ],
  },
  "masscomm-professional-certificate-digital-media-generative-ai": {
    ...certificate, title: "Digital Media and Generative AI",
    photo: about["masscomm-professional-certificate-digital-media-generative-ai"].photo, alt: "Students at work in a computer lab",
    overview: [
      "This program explores the intersection of digital media and emerging generative AI technologies. Students learn content creation, AI-assisted writing, image and video generation, social media production, and ethical considerations.",
      "The course prepares learners to use AI tools effectively for storytelling, marketing, journalism, and multimedia production in the evolving digital ecosystem.",
    ],
    outcomes: list("Understanding digital media ecosystem", "Introduction to Generative AI tools for content creation", "AI-based image, video, and text generation", "Social media content planning using AI", "AI tools for journalism and media production", "Ethical use of AI in media", "Prompt writing and AI content optimization", "Digital storytelling using AI platforms"),
    careers: ["AI Content Creator", "Digital Media Executive", "Social Media Manager", "AI-Assisted Journalist", "Digital Marketing Specialist", "Content Strategist using AI tools", "YouTube & Podcast Content Creator", "AI Media Consultant (Entry Level)", "Freelance AI Content Producer"],
    asks: [
      { q: "Who is eligible to enroll in this program?", a: who },
      { q: "What is the duration of the course?", a: long },
      { q: "What is the course fee?", a: cost },
      { q: "What topics are covered in this program?", a: "The course covers digital content creation, AI tools, social media production, and generative AI applications." },
      { q: "What are the career benefits of this course?", a: "Students can explore roles in digital marketing, AI content creation, social media management, and media production." },
    ],
  },
  "masscomm-professional-certificate-film-production-techniques": {
    ...certificate, title: "Film Production Techniques",
    photo: film, alt: "Students on a film set with an SGT University clapperboard",
    overview: [
      "This program offers comprehensive training in the fundamentals of film production. It covers pre-production planning, script development, camera techniques, lighting, sound recording, and post-production editing.",
      "Students gain practical experience in filmmaking workflows, enabling them to produce short films, documentaries, and professional video content.",
    ],
    outcomes: list("Understand the film production workflow", "Basics of cinematography and camera operation", "Shot composition and visual storytelling", "Sound recording fundamentals", "Lighting techniques for film production", "Script breakdown and production planning", "Editing basics and post-production workflow", "Team roles in film production"),
    careers: ["Assistant Director", "Camera Assistant", "Production Assistant", "Video Editor (Entry Level)", "Short Film Maker", "YouTube Video Producer", "Documentary Production Assistant", "Television Production Assistant", "Freelance Video Content Creator"],
    asks: [
      { q: "What is the eligibility for this course?", a: who },
      { q: "What is the duration of the course?", a: long },
      { q: "What is the course fee?", a: cost },
      { q: "What topics are covered in this program?", a: "Students learn scripting, camera handling, lighting, sound recording, and video editing." },
      { q: "What career options are available after completion?", a: "Students can work in filmmaking, video production, digital media, advertising, and content creation." },
    ],
  },
};

export type Page = Programme & Details & { slug: string; path: string; award: string; short: [string, string][] };

export const programmePages: Page[] = ours.map((p) => {
  const d = details[p.id];
  if (!d) throw new Error(`No page content for ${p.id}`);
  const path = own(p.href);
  return { ...p, ...d, path, slug: path.slice(PROGRAMMES.length + 1), award: p.level === "short" ? "Professional certificate" : levelName[p.level], short: keyFacts[p.id].facts };
});

export const levels = [
  { id: "ug", title: "Undergraduate" }, { id: "pg", title: "Postgraduate" }, { id: "phd", title: "Doctoral" }, { id: "short", title: "Professional certificates" },
].map((l) => ({ ...l, items: programmePages.filter((p) => p.level === l.id) }));

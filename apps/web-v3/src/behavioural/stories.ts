/** News and events, from sgtuniversity.ac.in/bhs/events, read 29 Dec 2026. Written from each event’s own page, its poster and, for the 2026 conclave and the 2024 conference, their brochures. */
import type { ImageMetadata } from "astro";
import { live } from "@/data/site";
import { pic } from "./pic";

type Photo = { src: ImageMetadata; alt: string; poster?: boolean };
export type Kind = "workshop" | "talk" | "campus" | "conference";
export const kinds: { id: Kind; label: string }[] = [
  { id: "conference", label: "Conferences" }, { id: "workshop", label: "Workshops" }, { id: "talk", label: "Talks" }, { id: "campus", label: "On campus" },
];
export type Story = { slug: string; title: string; when: string; iso: string; kind: Kind; summary: string; facts: { term: string; text: string }[]; text: (string | { ul: string[] })[]; photos: Photo[]; links?: { label: string; href: string }[] };
const p = (key: string, alt: string, poster = false): Photo => ({ src: pic(`news/${key}`), alt, poster });

export const stories: (Story & { href: string; year: string })[] = ([
  {
    slug: "school-mental-health-conclave-2026", title: "School Mental Health Conclave 2026", when: "9 July 2026", iso: "2026-07-09", kind: "conference",
    summary: "A day at the India Habitat Centre on how schools can look after young minds.",
    facts: [{ term: "Where", text: "India Habitat Centre, Lodhi Road, New Delhi" }, { term: "Time", text: "9 am to 4 pm" }, { term: "Theme", text: "Perception to Performance: Schools as Catalysts of Change" }, { term: "With", text: "Expressions India and the Institute of Mental Health and Life Skills Promotion, Moolchand Medcity" }],
    text: [
      "Emotional, behavioural and psychological concerns among school-going children have risen, with academic pressure, social change and life online among the causes. The conclave was planned as a place for the people who can act on that to meet: school leaders, counsellors, mental health professionals, researchers and policymakers.",
      "Its programme set out to close the gap between awareness and practice, through successful school-based work, the views of school leaders and new evidence on child and adolescent mental health.",
      "Schools were invited to send a short account, of about 1,000 words, of what they had tried and learnt. Selected ones were to be published in the conclave’s white paper. An award ceremony was planned for school leaders who have made a difference to well-being.",
      "The conveners were Prof. (Dr) Monika Srivastava, Dean of the faculty, and Dr Jitendra Nagpal of Moolchand Medcity and Expressions India. Prof. (Dr) Amra Ahsan was co-convener.",
    ],
    photos: [p("smhc-1", "Poster for the School Mental Health Conclave 2026, with drawings of cheering schoolchildren", true)],
    links: [{ label: "Conclave brochure (PDF)", href: live("/bhs/docs/smhc-brochure.pdf") }],
  },
  {
    slug: "family-therapy", title: "Family Therapy: Systemic and Integrative Approach", when: "December 2025", iso: "2025-12-05", kind: "workshop",
    summary: "Five days on the family as a system, with genograms, case analysis and interviews in role play.",
    facts: [{ term: "Length", text: "Five days" }, { term: "Practised", text: "Case conceptualisation, client interviewing and therapeutic intervention" }],
    text: [
      "The workshop asked participants to stop looking at one person and start looking at a family: how it sees itself, how it changes from one stage of life to the next, and how a difficulty in one member belongs to all of them.",
      "It covered narrative therapy, biopsychosocial and systemic models, genograms, family identity, family life cycles and the phasic model of family therapy.",
      "Discussion led into case analysis, role play and experiential exercises. Participants left with practice in conceptualising a case, interviewing a client and choosing an intervention.",
    ],
    photos: [p("family-1", "Faculty, guests and participants of the family therapy workshop outside the building"), p("family-2", "A visiting therapist speaks to participants seated around tables"), p("family-3", "Three people on stage hold up a certificate at the workshop"), p("family-4", "A speaker at a podium decorated with marigolds")],
  },
  {
    slug: "world-suicide-prevention-day", title: "World Suicide Prevention Day", when: "10 September 2025", iso: "2025-09-10", kind: "campus",
    summary: "Students marched across the campus with messages of hope, and stopped to perform street plays.",
    facts: [{ term: "Route", text: "E Block to B Block, then A Block" }, { term: "Performed", text: "Nukkad Natak at B Block and near reception" }],
    text: [
      "The day began with students and faculty gathering in front of E Block for a photograph together. From there they walked to B Block and on to A Block, carrying messages of hope, support and awareness.",
      "On the way they stopped to perform Nukkad Natak, street theatre with no stage and no distance from its audience. The plays were about noticing when somebody is struggling, and about asking for help.",
      "The campaign set out to reduce stigma, and to teach early warning signs and what can be done about them.",
    ],
    photos: [p("suicide-1", "Students stand in a wide circle outdoors, watching a street play"), p("suicide-2", "Students and faculty hold the World Suicide Prevention Day banner"), p("suicide-3", "Students sit and stand around the performers on the campus road"), p("suicide-4", "The rally in front of the university gate with its banner")],
  },
  {
    slug: "national-debate-competition", title: "Robots or human feeling? A national debate", when: "August 2025", iso: "2025-08-31", kind: "campus",
    summary: "“Robotics: Science of Precision vs Human Emotion”, argued over four sessions.",
    facts: [{ term: "Motion", text: "Robotics: Science of Precision vs Human Emotion" }, { term: "Sessions", text: "Four" }, { term: "Guest of honour", text: "Mr Sudhir D, Chief Operating Officer, Fourth Square" }],
    text: [
      "One side spoke for precision: robots in healthcare, in disaster management and in vaccine development, and fewer lives lost in war.",
      "The other spoke for what a machine does not have: empathy, morality, consciousness and human judgement.",
      "In the finale the judges joined in, with real ethical problems involving artificial intelligence, and the participants argued back. The guest of honour, Mr Sudhir D of Fourth Square, closed the programme by asking for technology and human values to be kept in balance.",
    ],
    photos: [p("debate-1", "Speakers and guests stand together at the National Debate Competition"), p("debate-2", "The audience seated in the hall during the debate")],
  },
  {
    slug: "preventive-psychology-in-action-careers-that-make-a-difference-before-crisis", title: "Preventive Psychology in Action", when: "12 May 2025", iso: "2025-05-12", kind: "talk",
    summary: "More than 35 career paths for psychologists who would rather prevent a crisis than treat one.",
    facts: [{ term: "Speaker", text: "Ms Gagandeep Kaur, Director and Clinical Psychologist, Unique Psychological Services" }],
    text: [
      "Ms Gagandeep Kaur, Director of Unique Psychological Services, took students through the parts of psychology that work before anything goes wrong, from Garbh Sanskar to vocational and educational psychology.",
      "She introduced over 35 career paths, along with graphology and the international certifications that shape practice around the world.",
      "Students asked a good many questions, and left with a wider view of what preventive mental health can be.",
    ],
    photos: [p("preventive-1", "Faculty members present a plant to the visiting speaker")],
  },
  {
    slug: "applications-of-trauma-informed-therapy", title: "Applications of Trauma-Informed Therapy", when: "9 April 2025", iso: "2025-04-09", kind: "workshop",
    summary: "Safety, trust, choice, collaboration and empowerment, learnt by doing.",
    facts: [{ term: "Led by", text: "Ms Pallavi Singh, Trauma and Grief Therapist, I AM Wellbeing Organisation" }, { term: "Organised with", text: "PSYCA, the students’ academic club" }, { term: "Coordinator", text: "Dr Akshita, Assistant Professor" }],
    text: [
      "The workshop worked through the five principles of trauma-informed care:",
      { ul: ["Safety", "Trustworthiness", "Choice", "Collaboration", "Empowerment"] },
      "Ms Pallavi Singh taught them through practice: grounding techniques, the use of the voice, deep breathing and reflective work in groups. Participants tried each one on themselves before thinking about a client.",
      "The session also laid the ground for a future agreement between I AM Wellbeing Organisation and the university, covering training, research and internships in trauma-informed care.",
    ],
    photos: [p("trauma-1", "The therapist talks to a full room of students seated on the floor"), p("trauma-2", "A faculty member presents a plant to the visiting therapist")],
  },
  {
    slug: "empathy-in-action-a-day-of-caring", title: "Empathy in Action: a Day of Caring and Sharing", when: "20 March 2025", iso: "2025-03-20", kind: "campus",
    summary: "A flash mob, posters, extempore speeches and a happiness index for the whole campus.",
    facts: [{ term: "Speaker", text: "Prof. (Dr) Abha Singh" }, { term: "Marked", text: "The International Day of Happiness" }],
    text: [
      "Prof. (Dr) Abha Singh opened the day with a talk on the power of empathy and on emotional well-being. After that the campus joined in.",
      { ul: ["Poster making and slogan writing, on happiness and kindness", "A flash mob", "An extempore challenge, with short speeches on well-being", "A happiness index: a questionnaire for students, faculty and staff, to understand well-being on campus", "Prizes for the winners"] },
    ],
    photos: [p("empathy-1", "Students and faculty stand together after the day’s events"), p("empathy-2", "The guest speaker at a lectern beside the screen")],
  },
  {
    slug: "inspire-your-heart-with-art-therapy", title: "Inspire Your Heart with Art Therapy", when: "30 January 2025", iso: "2025-01-30", kind: "workshop",
    summary: "Paint and paper used for saying what words could not.",
    facts: [{ term: "Led by", text: "Dr Ashima Narula, Expressive Art Therapist, Therapy Palette Organisation" }, { term: "Organised by", text: "Department of Psychology" }],
    text: [
      "Dr Ashima Narula of Therapy Palette Organisation led a workshop on self-expression and healing through art.",
      "Participants worked with colour to find feelings they had not put into words, and new ways of looking at them. As the department wrote afterwards: “A canvas may dry, but the experience stays alive within us.”",
    ],
    photos: [p("art-1", "Participants with art materials on their tables in the auditorium"), p("art-2", "The visiting art therapist speaks at the podium"), p("art-3", "Faculty members present a plant to the visiting art therapist")],
  },
  {
    slug: "mental-health-week", title: "Mental Health Week", when: "7 to 11 October 2024", iso: "2024-10-07", kind: "campus",
    summary: "Five days for World Mental Health Day, from a digital detox to a camp for the whole university.",
    facts: [{ term: "Theme of the year", text: "It is Time to Prioritize Mental Health in the Workplace" }, { term: "Organised by", text: "Department of Clinical Psychology" }],
    text: [
      "World Mental Health Day falls on 10 October. The Department of Clinical Psychology gave it a week.",
      { ul: ["7 October: a digital detox workshop, Unplug to Thrive", "8 October: a guest lecture by Dr Natasha Khullar, Consultant Neuropsychologist, Medanta, Gurugram", "9 October: community outreach", "10 October: a mental health camp at the university", "11 October: a panel discussion on mindfulness at the workplace"] },
    ],
    photos: [p("mental-1", "Poster for the Mental Health Camp", true), p("mental-2", "Poster for the digital detox workshop, Unplug to Thrive", true), p("mental-3", "Poster for the expert talk on work life balance", true), p("mental-4", "Poster for the panel on mindfulness at the workplace", true)],
  },
  {
    slug: "international-conference-hherw2024", title: "Holistic Health: ten years, four days, one conference", when: "16 to 19 September 2024", iso: "2024-09-16", kind: "conference",
    summary: "The faculty’s tenth anniversary, with an international conference at the heart of it.",
    facts: [{ term: "Full title", text: "Holistic Health: Exploring Interconnected Realms of Well-Being (HHERW2024)" }, { term: "Partners", text: "Universiti Teknologi Malaysia; Keele University, UK; Palestra College of Physical Education and Sport, Czech Republic" }, { term: "Marked", text: "Ten years of the faculty" }],
    text: [
      "The first day belonged to the faculty itself: the lighting of the lamp, Saraswati Vandana, and a meeting of alumni. Prof. Amra Ahsan, then Dean, told the story of its ten years, and Prof. Waheeda Khan honoured people who had helped to build it, among them Prof. S. P. K. Jena and Dr Milada.",
      "The conference opened on 17 September. Prof. Matt Perelstein and Prof. Nandita Babu gave keynotes on the connected realms of well-being, and the plenary sessions moved from psychosocial health to mental health care that fits its culture.",
      "On the 18th, Dr Huseyin Cakal spoke on mental health where resources are scarce, Prof. Manas Kumar Mandal on what a campus can do for student happiness, Prof. Romate John on communication at work, and Dr Claudia Pineda-Marin on resilience in conflict zones.",
      "The last day was for workshops: Dr Aqeel Khan on publishing in high-impact journals, Ms Mehreen Fatima on ethical research with children, and Dr Sramana Mazumdar on critical thinking in research. Performances from across India closed the four days.",
    ],
    photos: [p("hherw-1", "Five dancers in red and green on stage at the anniversary"), p("hherw-2", "Guests receive a memento on stage"), p("hherw-3", "Speakers and organisers stand in a row on stage")],
    links: [{ label: "Conference brochure (PDF)", href: live("/bhs/docs/HHERW-2024.pdf") }],
  },
  {
    slug: "sustainable-development-goals-and-a-better-tomorrow", title: "Sustainable Development Goals and a Better Tomorrow", when: "17 May 2024", iso: "2024-05-17", kind: "conference",
    summary: "A national student research poster conference on the 17 goals.",
    facts: [{ term: "Speakers", text: "Prof. Anil Kumar Haritash, Delhi Technological University, and Dr Gunjan Sharma, Dr B. R. Ambedkar University Delhi" }, { term: "Format", text: "Student research posters" }],
    text: [
      "Students from several institutions brought research posters on the Sustainable Development Goals. Prof. Anil Kumar Haritash spoke on environmental challenges, and Dr Gunjan Sharma on the global goals for education.",
      "Prizes went to the three best research posters:",
      { ul: ["First: Sinu Kataria, SGT University", "Second: Nitish Kumar Minz, K. R. Mangalam University", "Third: Varsha Sangwan, Behavioural Sciences, SGT University"] },
    ],
    photos: [p("sdg-1", "A speaker addresses the conference from a podium with marigolds"), p("sdg-2", "Speakers and faculty stand on stage with a memento"), p("sdg-3", "Faculty members in the front row of the audience"), p("sdg-4", "Students listening in the auditorium")],
  },
  {
    slug: "from-synapses-to-system", title: "From Synapses to System", when: "28 March 2024", iso: "2024-03-28", kind: "talk",
    summary: "How machines learn from the structure of a brain, and whether they can be taught morals.",
    facts: [{ term: "Speaker", text: "Dr Maharaj Singh, Professor, Marquette University, USA" }, { term: "Subject", text: "The convergence of human cognition and machine learning" }],
    text: [
      "Dr Maharaj Singh of Marquette University, USA, explained how machine learning borrows from the structure and function of the human brain to make predictions from data.",
      "The questions afterwards went further: where is artificial intelligence going, and is it right, or even possible, to teach a machine morals?",
    ],
    photos: [p("synapses-1", "Students and faculty fill the stage with the visiting speaker"), p("synapses-2", "Students listening in the auditorium"), p("synapses-3", "The visiting speaker receives a memento from faculty members"), p("synapses-4", "A faculty member introduces the talk from a podium with marigolds")],
  },
] as Story[]).map((s) => ({ ...s, href: `/bhs/events/${s.slug}`, year: s.iso.slice(0, 4) }));
export type Event = (typeof stories)[number];
export const years = [...new Set(stories.map((s) => s.year))].map((year) => ({ year, list: stories.filter((s) => s.year === year) }));

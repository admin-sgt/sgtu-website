import type { ProgrammeDetail } from "./types";

/** Source: sgtuniversity.ac.in/engineering/programmes/b-tech-in-mechanical-engineering (read 29 Dec 2026). */
export const programme: ProgrammeDetail = {
  slug: "b-tech-in-mechanical-engineering",
  degree: "B.Tech.",
  subject: "Mechanical Engineering",
  name: "Bachelor of Technology in Mechanical Engineering (Robotics / Electric Vehicle / Digital Manufacturing)",
  level: "Undergraduate",
  hue: "cyan",

  duration: "4 years · 8 semesters",
  mode: "Full-time, on-campus",
  intake: "Open for 2026-27",
  fees: "₹1,90,000 / year (₹70,000 / semester)",

  tagline:
    "A four-year degree that builds a strong theoretical foundation and hands-on expertise in high-tech manufacturing, automation and smart systems, with specialisations in Robotics, Electric Vehicle and Digital Manufacturing.",
  overview: [
    "The B.Tech in Mechanical Engineering equips students with a strong theoretical foundation and hands-on expertise in high-tech manufacturing, automation and smart systems.",
    "The programme combines coursework with industry projects and mentorship from internationally trained faculty, including former BMW and Honda engineers, and gives students access to on-campus industry labs established by Hella and Mankind.",
  ],
  eligibility: [
    "Standard entry: 10+2 with Physics and Mathematics as compulsory subjects, along with Chemistry, Computer Science, Electronics, IT, Biology or another approved subject, with a minimum of 60% marks (55% for reserved categories).",
    "Lateral entry (into the 2nd year): diploma holders or B.Sc. graduates with a minimum of 60% marks (55% for reserved categories).",
    "JEE is not required; admission is based on 10+2 merit and CUET scores.",
  ],
  scholarships:
    "Merit-based scholarships of up to 100% are available, decided on 10+2 marks, CUET percentile or sports achievements.",

  specialisations: ["Robotics", "Electric Vehicle", "Digital Manufacturing"],
  curriculum: [
    "Year 1: engineering mechanics, thermodynamics, CAD and engineering drawing fundamentals.",
    "Year 2: fluid dynamics, manufacturing, component design and automation basics.",
    "Year 3: robotics, thermal systems, industrial design and live industry projects.",
    "Year 4: emerging fields such as nanotechnology and green energy, capstone projects and certifications.",
    "Robotics track: robotic systems, control mechanisms, machine vision and industrial automation.",
    "Electric Vehicle track: EV technology, battery systems, electric drives and hybrid solutions.",
    "Digital Manufacturing track: additive manufacturing, IIoT, simulation and cyber-physical systems.",
  ],
  careers: [
    "Design & Simulation Engineer",
    "Manufacturing Engineer",
    "EV Systems Engineer",
    "HVAC Specialist",
    "Robotics & Automation Engineer",
    "Maintenance & Reliability Engineer",
    "Product Development Associate",
  ],
  partners: ["Hella", "Mankind", "Amber Enterprises"],

  faqs: [
    {
      q: "Is JEE required for admission?",
      a: "No. Admission is based on 10+2 merit and CUET scores.",
    },
    {
      q: "Why choose B.Tech Mechanical Engineering at SGT University?",
      a: "The programme offers industry-relevant specialisations and strong placement connections with partners such as Amber Enterprises.",
    },
    {
      q: "What are the core subjects?",
      a: "Engineering Mechanics, Thermodynamics, Fluid Mechanics, Machine Design, Manufacturing Processes and Robotics.",
    },
    {
      q: "What salary can graduates expect?",
      a: "Entry-level salaries typically range from ₹4–7 LPA.",
    },
  ],
};

import type { ProgrammeDetail } from "./types";

/** Source: sgtuniversity.ac.in/engineering/programmes/m-tech-in-mechanical-engineering (read 29 Dec 2026). */
export const programme: ProgrammeDetail = {
  slug: "m-tech-in-mechanical-engineering",
  degree: "M.Tech.",
  subject: "Mechanical Engineering",
  name: "Master of Technology in Mechanical Engineering",
  level: "Postgraduate",
  hue: "magenta",

  duration: "2 years · 4 semesters",
  mode: "Full-time, on-campus",
  intake: "Open for 2026-27",
  fees: "₹1,20,000 / year (₹50,000 per semester)",

  tagline:
    "A future-forward, research-intensive postgraduate programme covering Industry 5.0, sustainable design, nanotechnology and robotics, backed by industry-funded projects.",
  overview: [
    "The M.Tech in Mechanical Engineering is a two-year, research-intensive postgraduate programme that emphasises Industry 5.0, sustainable design, nanotechnology and robotics.",
    "The department has secured ₹2.3 crore in industry-funded research from partners such as Hella and Mankind, contributing to the university's portfolio of 280+ patents. Lab-based and industry projects are integral to the curriculum, alongside research with faculty and industry partners.",
  ],
  eligibility: [
    "Bachelor's degree or equivalent with a minimum of 50% marks (45% for reserved category candidates).",
    "The programme is primarily for mechanical or allied backgrounds; students from related domains may be considered.",
    "GATE is not mandatory.",
  ],

  outcomes: [
    "Year 1: a foundation in CFD, advanced manufacturing, smart materials and thermal systems, with early-stage research.",
    "Year 2: specialisation in Industry 5.0, EVs, nanotechnology and robotics, with live funded projects and patent filing.",
  ],
  specialisations: [
    "CFD and Thermal Systems",
    "Smart Materials and Nanotech",
    "Automation and Robotics",
    "Sustainable Manufacturing",
    "CAD/CAM Design",
    "EV Powertrain Systems",
  ],
  curriculum: [
    "Software training in ANSYS, SolidWorks, AutoCAD, MATLAB and Creo.",
    "Lab-based and industry projects built into the curriculum.",
    "Advanced R&D labs in automation, materials science and thermal engineering.",
    "Research with faculty and industry partners, with opportunities to contribute to patents.",
  ],
  careers: [
    "Design Engineer",
    "R&D Engineer",
    "Automation & Robotics Engineer",
    "Thermal Systems Engineer",
    "EV Powertrain Engineer",
    "Manufacturing Process Engineer",
  ],
  partners: ["Hella", "Mankind", "Maruti Suzuki"],

  faqs: [
    {
      q: "What is the M.Tech Mechanical fee?",
      a: "The fee is ₹50,000 per semester, or ₹1,20,000 per year as published.",
    },
    {
      q: "What are the subjects in M.Tech Mechanical Engineering?",
      a: "Subjects include CFD, Smart Materials, Automation, Sustainable Manufacturing and Nanotech, along with hands-on R&D projects.",
    },
    {
      q: "Does M.Tech Mechanical require GATE?",
      a: "No, GATE is not mandatory.",
    },
    {
      q: "What is the expected salary after M.Tech in Mechanical Engineering?",
      a: "Around ₹6–10 LPA depending on the role. SGT graduates have placements at Maruti Suzuki, Hella and Mankind Pharma.",
    },
    {
      q: "Can students from non-mechanical backgrounds apply?",
      a: "The programme is primarily for mechanical or allied fields; students from related domains may be considered.",
    },
    {
      q: "Are lab-based and industry projects part of the curriculum?",
      a: "Yes, with live funded projects in CAD/CAM, robotics, thermal systems and more.",
    },
    {
      q: "What kind of software training is included?",
      a: "Training in ANSYS, SolidWorks, AutoCAD, MATLAB, Creo and other tools used in R&D and design.",
    },
    {
      q: "Does the programme include research opportunities?",
      a: "Yes. Research with faculty and industry, patent contributions and innovation projects are integral to the programme.",
    },
  ],
};

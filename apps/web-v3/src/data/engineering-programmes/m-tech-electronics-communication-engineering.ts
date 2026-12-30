import type { ProgrammeDetail } from "./types";

/** Source: sgtuniversity.ac.in/engineering/programmes/m-tech-electronics-communication-engineering (read 29 Dec 2026). */
export const programme: ProgrammeDetail = {
  slug: "m-tech-electronics-communication-engineering",
  degree: "M.Tech.",
  subject: "Electronics & Communication Engineering",
  name: "Master of Technology in Electronics & Communication Engineering",
  level: "Postgraduate",
  hue: "magenta",

  duration: "2 years · 4 semesters",
  mode: "Full-time, on-campus",

  tagline:
    "A two-year postgraduate programme that builds advanced knowledge and research skills across communication systems, VLSI design, signal processing and embedded systems.",
  overview: [
    "The M.Tech in Electronics & Communication Engineering equips students with advanced knowledge and research skills in modern electronics, communication systems, VLSI design, signal processing, embedded systems and wireless communication.",
    "The programme prepares graduates for R&D, academia, industry leadership and entrepreneurial roles, with industry-oriented projects that emphasise innovation and patent-driven research.",
  ],
  eligibility: [
    "Pass in B.Tech/B.E. or equivalent in Electronics & Communication Engineering or a related field.",
    "Minimum 50% marks (45% for reserved-category candidates) in the qualifying examination.",
  ],
  scholarships:
    "The university offers scholarships; details are available in the Scholarship Policy 2026-27.",

  specialisations: [
    "VLSI",
    "IoT & Embedded Systems",
    "Microwave Engineering",
    "Wireless Communication",
  ],
  curriculum: [
    "Four-semester structure with core courses across both years, plus electives.",
    "Dissertation component in Semesters 3 and 4.",
    "Advanced training in communication, signal processing and IC design.",
    "Hands-on exposure to tools such as MATLAB, HFSS, Xilinx and Cadence.",
    "Access to ACIC for projects, startups and R&D labs.",
  ],
  careers: [
    "VLSI Design Engineer (Intel, Qualcomm, Cadence, Synopsys)",
    "Embedded Systems Engineer (Bosch, Texas Instruments, Honeywell)",
    "Communication System Engineer (ISRO, DRDO, BSNL, Airtel, Ericsson)",
    "RF & Microwave Engineer (BEL, HAL, Anritsu)",
    "Signal Processing Engineer (Philips, GE Healthcare, Samsung R&D)",
  ],

  brochureUrl: "https://sgtuniversity.ac.in/assets/brochures-2026/ece-eng-brochure-ii.pdf",
};

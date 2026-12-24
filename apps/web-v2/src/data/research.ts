/**
 * Research and Development Cell, from sgtuniversity.ac.in/research/introduction
 * (read 1 Dec 2026). Blocks the live page has commented out (the Director's
 * biography, the IPR and UGC-RDC introductions, the Pharmacovigilance
 * Committee, the Extramural Grants Policy) are left out here too.
 */

const R = "https://sgtuniversity.ac.in/research/";
/** Live-site URL for a path relative to /research/ (file names contain spaces). */
const doc = (path: string) => encodeURI(`${R}${path}`);

export const source = `${R}introduction.html`;

export const intro = [
  "The Research and Development (R&D) Cell is a cornerstone of the University’s commitment to academic excellence, innovation and knowledge creation. It promotes high-quality research, fosters interdisciplinary collaboration and nurtures a culture of scientific inquiry among students, faculty members and researchers.",
  "The Cell strengthens the University’s research ecosystem by encouraging undergraduate, postgraduate, doctoral and faculty-led research across diverse and emerging fields. Through research mentoring, capacity-building programmes, funded projects, workshops, seminars, conferences and collaborative initiatives, it develops research competencies and scholarly engagement.",
  "It promotes national and international collaborations with academic institutions, research organisations, industry and funding agencies, and supports innovation, entrepreneurship, technology development, intellectual property creation and translational research that address societal and industrial challenges.",
  "Committed to the highest standards of research integrity and ethics, the Cell regularly reviews its policies, guidelines and practices in line with global research trends and best practice.",
];

/** Key figures as published on the live page. */
export const figures = [
  { value: "10,000+", label: "Research publications" },
  { value: "50+", label: "Extramural projects" },
  { value: "670+", label: "Intellectual property rights" },
  { value: "150+", label: "Industry collaborations" },
  { value: "100+", label: "Consultancy projects" },
  { value: "₹13 Cr+", label: "Research funding" },
  { value: "286+", label: "Designs" },
  { value: "40+", label: "Copyrights" },
  { value: "26", label: "Patents granted" },
  { value: "100+", label: "Start-ups incubated" },
];

export const vision =
  "To be a globally recognised research-driven institution fostering excellence in research, innovation and education for scientific advancement and societal impact.";

export const mission = [
  "Encourage innovation, entrepreneurship and knowledge creation for the betterment of society.",
  "Support robust infrastructure and resources for interdisciplinary and transdisciplinary research.",
  "Strengthen academic and research collaborations with reputed national and international institutions.",
  "Expand the scope, quality and impact of undergraduate and postgraduate research.",
  "Promote ethical research practices and high-quality research among students, faculty members and innovators.",
  "Promote interdisciplinary research that addresses the SDGs, national priorities and global societal challenges.",
];

export const director = {
  name: "Dr. Shalini Kapoor",
  role: "Director, Research and Development Cell",
  photo: "/media/research/shalini-kapoor.jpg",
  message: [
    "Research and innovation are the key enablers of academic excellence and societal progress. At the Research and Development Cell, we are committed to fostering a vibrant research ecosystem that nurtures curiosity, creativity, critical thinking and interdisciplinary collaboration.",
    "Our objective is to empower faculty members, researchers, scholars and students to pursue high-quality, impactful research that addresses contemporary challenges and contributes to national development and global knowledge.",
    "The Cell promotes research excellence through funded research projects, quality publications, patents and intellectual property, consultancy, technology transfer, entrepreneurship and industry–academia collaboration. Through research mentoring, capacity-building programmes and collaborative engagement, we encourage innovation-driven, application-oriented research aligned with national priorities, global challenges and the Sustainable Development Goals.",
    "Our vision is to establish the University as a nationally and globally recognised hub of research, innovation and knowledge exchange. We will strengthen international collaborations, build interdisciplinary research capability, facilitate translational and socially impactful research, and continue to focus on emerging technologies and frontier research areas that benefit industry, communities and the nation.",
  ],
};

export const team = [
  { name: "Dr. Chandra Mouli Pandey", role: "Associate Dean", photo: "/media/research/chandra-mouli-pandey.webp" },
  { name: "Dr. Kunal", role: "Deputy Dean", photo: "/media/research/kunal.jpg" },
  { name: "Dr. Renuka Sharma", role: "Deputy Dean", photo: "/media/research/renuka-sharma.webp" },
  { name: "Dr. Navjot Kaur", role: "Deputy Dean", photo: "/media/research/navjot-kaur.webp" },
  { name: "Dr. Kusum Yadav", role: "Assistant Professor", photo: "/media/research/kusum-yadav.webp" },
  { name: "Ms. Shruti Ahlawat", role: "Assistant Professor", photo: "/media/research/shruti-ahlawat.webp" },
  { name: "Ms. Jyoti", role: "Assistant Professor", photo: "/media/research/jyoti.webp" },
];

export const advisoryBoard = [
  { name: "Dr. Daman Saluja", role: "Senior Professor", affiliation: "Dr. B. R. Ambedkar Centre for Biomedical Research, University of Delhi", photo: "/media/research/daman-saluja.webp" },
  { name: "Dr. Vimal Kumar Varun", role: "Former Head (IT and NRDC)", affiliation: "Department of Scientific and Industrial Research, Ministry of Science and Technology", photo: "/media/research/vimal-kumar-varun.webp" },
  { name: "Dr. Prashant M. Vishwanath", role: "Dean, Research", affiliation: "JSS Academy of Higher Education and Research, Mysuru", photo: "/media/research/prashant-m-vishwanath.webp" },
  { name: "Dr. Ajay Soni", role: "Founder and Head of Medicinal Chemistry", affiliation: "Presude Life Sciences, Manesar, Gurugram", photo: "/media/research/ajay-soni.jpg" },
  { name: "Dr. Tapas Kundu", role: "Professor, Molecular Biology and Genetics Unit", affiliation: "Transcription and Disease Laboratory, JNCASR, Bengaluru", photo: "/media/research/tapas-kundu.jpg" },
  { name: "Dr. Ashok Sharma", role: "Additional Professor, Department of Biochemistry", affiliation: "AIIMS, New Delhi", photo: "/media/research/ashok-sharma.png" },
  { name: "Dr. P. C. Gupta", role: "Retired Joint Director and Scientist", affiliation: "INMAS, DRDO", photo: "/media/research/pc-gupta.png" },
  { name: "Dr. Rahul Taneja", role: "Registered patent and trademark agent", affiliation: "Scientist", photo: "/media/research/rahul-taneja.jpeg" },
];

/** Research offices and facilities. Medical Cobotics has its own microsite here; the rest are on the live site. */
export const explore = [
  { name: "Research projects", kind: "Funded research", text: "Extramural and intramural projects, with funding agencies and investigators.", href: `${R}projects.html` },
  { name: "Publications", kind: "Output", text: "Journal articles, books and conference papers by SGT researchers.", href: `${R}publications.html` },
  { name: "Central Scientific Instrumentation Facility", kind: "Research labs", text: "Shared high-end instruments for analysis and characterisation.", href: `${R}research-labs.html` },
  { name: "Medical Cobotics Centre", kind: "Centre of excellence", text: "Medical robotics and simulation, with IIT Delhi’s I-Hub Foundation.", href: "/centres/medical-cobotics" },
  { name: "IPR Cell", kind: "Intellectual property", text: "Patents, designs, copyrights and trademarks, from filing to commercialisation.", href: `${R}ipr.html` },
  { name: "Ph.D. Cell", kind: "Doctoral research", text: "Ph.D. admissions, entrance examination, regulations and coursework.", href: `${R}phd.html` },
  { name: "Book a lab or facility", kind: "For researchers and industry", text: "Request time on a University laboratory or instrument.", href: `${R}book-a-lab.html` },
  { name: "Atal Community Innovation Centre", kind: "Incubation", text: "Incubation and support for start-ups and community innovators.", href: "https://www.acicsgtu.xyz/" },
];

export type Download = { title: string; href: string; meta: string; text?: string };

export const internships: Download[] = [
  { title: "Analytical Techniques", href: doc("docs/analytical.pdf"), meta: "Summer internship 2026 · Brochure (PDF)" },
  { title: "Cell Culture", href: doc("docs/cell-culture.pdf"), meta: "Summer internship 2026 · Brochure (PDF)" },
  { title: "AI and ML in Bioinformatics", href: doc("docs/bioinformatics.pdf"), meta: "Summer internship 2026 · Brochure (PDF)" },
  { title: "Design Thinking and Innovation with Robotics", href: doc("docs/mcc-summer-camp-2026.pdf"), meta: "Summer camp 2026 · Brochure (PDF)" },
];

const notification = "Constitution notification (PDF)";
const C = "docs/committees/new/";

export const ugcCommittees: Download[] = [
  { title: "Finance and Infrastructure Committee", text: "Manages research funding and budgets, and ensures infrastructure support for research.", href: doc(`${C}Notification - Re-constitute Finance & Infrastructure Committee - 11.07.2025.pdf`), meta: notification },
  { title: "Research Program Policy Development Committee", text: "Formulates the policies and guidelines that govern research programmes.", href: doc(`${C}Notification - Re-constitution of Research Program Policy Development Committee - 30.03.2026.pdf`), meta: notification },
  { title: "Collaboration and Community Committee", text: "Builds partnerships with industry, government and community organisations.", href: doc(`${C}Notification - Re-constitute Collaboration & Community Committee - 11.07.2025.pdf`), meta: notification },
  { title: "Product Development, Monitoring and Commercialization Committee", text: "Oversees the development, tracking and commercialisation of research outputs.", href: doc(`${C}Notification - Re-constitution of Product Development, Monitoring, and Commercialization Committee - 30.03.2026.pdf`), meta: notification },
  { title: "IPR, Legal and Ethical Committee", text: "Protects intellectual property and ensures legal and ethical compliance in research.", href: doc(`${C}Notification - Re-constitution of IPR, Legal & Ethical Committee - 30.03.2026.pdf`), meta: notification },
];

export const otherCommittees: Download[] = [
  { title: "Research Advisory Committee", text: "Guides research directions and priorities, and oversees quality.", href: doc(`${C}Notification - Re-constitution of Research Advisory Committee.pdf`), meta: notification },
  { title: "Research Incentive Committee", text: "Recommends incentives and recognition for outstanding research by faculty and students.", href: doc(`${C}Notification - Re-constitution of Research Incentive Committee - 30.03.2026.pdf`), meta: notification },
  { title: "Intramural Research Committee", text: "Evaluates and supports internal research projects funded by the University.", href: doc(`${C}Notification - Re-constitution of Intramural Research Committee - 30.03.2026.pdf`), meta: notification },
  { title: "Ph.D. Committee", text: "Monitors Ph.D. programmes and ensures compliance with academic and research standards.", href: doc(`${C}Notification - Re-constitution of Ph.D. Committee - 30.03.2026.pdf`), meta: notification },
  { title: "Consultancy Cell and Committee", text: "Facilitates industry collaboration and expert consultancy.", href: doc(`${C}Notification - Re-constitution of Consultancy Cell Committee - 30.03.2026.pdf`), meta: notification },
  { title: "Technology Transfer Cell", text: "Promotes the commercialisation of research, patents and technology.", href: doc(`${C}Notification - Re-constitution of Technology Transfer Cell (TTC) - 30.03.2026.pdf`), meta: notification },
];

export const policies: Download[] = [
  { title: "Research Promotion Policy", text: "Supports and rewards faculty and students who undertake high-quality research.", href: doc("docs/Research-Promotion-Policy-2025.pdf"), meta: "2025 · PDF" },
  { title: "Code of Ethics for Research", text: "Ethical standards and responsible conduct in all research.", href: doc("docs/Research code of ethics (2025).pdf"), meta: "2025 · PDF" },
  { title: "Consultancy Policy", text: "Encourages industry cooperation and knowledge transfer, and regulates academic consultancy.", href: doc("docs/Consultancy-Policy-2025.pdf"), meta: "2025 · PDF" },
  { title: "IPR Policy", text: "Protects intellectual property and promotes the commercialisation of discoveries.", href: doc("docs/IPR-Policy-2025.pdf"), meta: "2025 · PDF" },
  { title: "Ph.D. Regulations 2022", text: "Admission, progression and evaluation of Ph.D. candidates.", href: doc("docs/PhD-Regulations-2022.pdf"), meta: "2022 · PDF" },
  { title: "First Amendment (2024) to the Ph.D. Regulations 2022", text: "Amendments to the Ph.D. regulations.", href: doc("docs/First-Amendment-2024-of-PhD-Regulations-2022.pdf"), meta: "2024 · PDF" },
  { title: "Anti-Plagiarism Policy", text: "Safeguards research integrity and addresses academic misconduct.", href: doc("docs/Anti-Plagiarism-Policy.pdf"), meta: "PDF" },
  { title: "Innovation and Startup Policy", text: "Promotes entrepreneurship, innovation and the incubation of start-ups.", href: doc("docs/Innovation-and-Startup-Policy.pdf"), meta: "PDF" },
];

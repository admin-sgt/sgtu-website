/** The faculty, as listed on sgtuniversity.ac.in/science/about and each person's profile, read 29 Dec 2026. */
import type { DeptId } from "./content";

/** `slug` is the profile page's name on the live site; `photo` a file in media/people. */
export type Person = { slug: string; photo: string; name: string; role: string; dept: DeptId; interests: string[] };
const p = (dept: DeptId, photo: string, slug: string, name: string, role: string, interests: string[]): Person => ({ dept, photo, slug, name, role, interests });

export const people: Person[] = [
  p("physics", "mukesh-kumar", "dr-mukesh-kumar", "Dr. Mukesh Kumar", "Associate Professor and Head", ["Thin films", "Magnetic hyperthermia", "2D materials"]),
  p("physics", "sunanda", "dr-sunanda", "Dr. Sunanda", "Associate Professor and Deputy Dean, External Affairs", ["Materials science", "Atomic and molecular physics"]),
  p("chemistry", "chandra-mouli-pandey", "dr-chandra-mouli-pandey", "Dr. Chandra Mouli Pandey", "Associate Professor and Associate Dean, R&D Cell", ["Nanomaterials", "Biosensors", "Point-of-care diagnostics", "Microfluidics"]),
  p("chemistry", "sneh-lata", "dr-sneh-lata", "Dr. Sneh Lata", "Associate Professor", ["Drug discovery", "API process development", "Custom synthesis"]),
  p("chemistry", "nutan-sharma", "dr-nutan-sharma", "Dr. Nutan Sharma", "Associate Professor and Head, IARC", ["Heterocyclic chemistry", "Green chemistry", "Medicinal chemistry"]),
  p("chemistry", "divya-sareen", "dr-divya-sareen", "Dr. Divya Sareen", "Assistant Professor", ["Molecular probes", "Switches and sensors", "Fluorescent imaging"]),
  p("chemistry", "navjot-kaur", "dr-navjot-kaur", "Dr. Navjot Kaur", "Assistant Professor", ["Computational nanoscience"]),
  p("mathematics", "pradeep-malik", "dr-pradeep-malik", "Dr. Pradeep Malik", "Associate Professor and Head", ["Special functions", "Fractional calculus", "Operator theory"]),
  p("mathematics", "ritavan", "mr-ritavan", "Mr. Ritavan", "Professor of Practice", ["AI for business", "Predictive analytics"]),
  p("mathematics", "ashish-tiwari", "dr-ashish-tiwari", "Dr. Ashish Tiwari", "Assistant Professor", ["Nonlinear differential equations", "Shock wave theory", "Conservation laws"]),
  p("mathematics", "sonu-mehla", "dr-sonu-mehla", "Dr. Sonu Mehla", "Assistant Professor", ["Shock wave dynamics", "Partial differential equations"]),
  p("mathematics", "rekha", "dr-rekha", "Dr. Rekha", "Assistant Professor", ["Computational fluid dynamics"]),
  p("mathematics", "manisha-yadav", "dr-manisha-yadav", "Dr. Manisha Yadav", "Assistant Professor", ["Mathematical modelling", "Dynamical systems", "Chaos theory"]),
  p("mathematics", "lalit-mohan-joshi", "dr-lalit-mohan-joshi", "Dr. Lalit Mohan Joshi", "Assistant Professor", ["Statistical modelling", "Survey data", "Machine learning"]),
  p("mathematics", "amit", "dr-amit", "Dr. Amit Kumar", "Assistant Professor", ["Fractal theory", "Chaos theory", "Cryptography", "Image processing"]),
  p("mathematics", "deepika-kapoor", "ms-deepika-kapoor", "Ms. Deepika Kapoor", "Assistant Professor", ["Functional analysis", "Real analysis", "Metric spaces"]),
  p("environment", "vikram-mor", "dr-vikram-mor", "Dr. Vikram Mor", "Assistant Professor and Deputy Proctor", ["Air pollution", "Aerosol optics", "Climate change"]),
  p("environment", "archana-chaudhary", "dr-archana-chaudhary", "Dr. Archana Chaudhary", "Associate Professor", ["Environmental toxicology", "Pesticides and health", "Environmental ethics"]),
  p("environment", "niladri-sekhar-roy", "mr-niladri-sekhar-roy", "Mr. Niladri Sekhar Roy", "Teaching Assistant", ["Biodiversity", "Forest conservation", "Solid waste management"]),
  p("forensic", "bhoopesh-kumar-sharma", "prof-dr-bhoopesh-kumar-sharma", "Prof. (Dr.) Bhoopesh Kumar Sharma", "Professor and Dean", ["AI in forensics", "Ballistics", "Questioned documents", "Fingerprinting"]),
  p("forensic", "mandeep-kaur", "dr-mandeep-kaur", "Dr. Mandeep Kaur Purba", "Assistant Professor and Head", ["Questioned documents", "Food adulteration"]),
  p("forensic", "vineeta-saini", "dr-vineeta-saini", "Dr. Vineeta Saini", "Associate Professor", ["Forensic anthropology", "Forensic odontology", "Explosives analysis"]),
  p("forensic", "bhawana-joshi", "dr-bhawana-joshi", "Dr. Bhawana Joshi", "Assistant Professor", ["DNA fingerprinting", "Population genetics"]),
  p("forensic", "megha-walia", "ms-megha-walia", "Dr. Megha Walia", "Assistant Professor and Central Head, SVSP", ["Latent fingerprints", "Eco-friendly forensic techniques", "Nanotechnology"]),
  p("forensic", "neha", "dr-neha", "Dr. Neha", "Assistant Professor", ["Cancer biomarkers", "Biosensors", "Drug repurposing"]),
  p("forensic", "naveen", "dr-naveen", "Dr. Naveen", "Assistant Professor", ["Document examination", "Handwriting analysis"]),
  p("forensic", "kanika-chhikara", "dr-kanika-chhikara", "Dr. Kanika Chhikara", "Assistant Professor", ["Forensic anthropology", "Forensic toxicology"]),
  p("forensic", "vaishalli", "dr-vaishalli", "Dr. Vaishalli", "Assistant Professor", ["Forensic toxicology", "Forensic chemistry"]),
  p("forensic", "anuradha", "dr-anuradha", "Dr. Anuradha", "Assistant Professor", ["Trace evidence", "Forensic nanotechnology", "Materials science"]),
  p("forensic", "megha-upadhyay", "dr-megha-upadhyay", "Dr. Megha Upadhyay", "Assistant Professor", ["DNA profiling", "Forensic genetics", "Population genetics"]),
  p("forensic", "akanksha-behl", "dr-akanksha-behl", "Dr. Akanksha Behl", "Assistant Professor", ["Forensic chemistry", "Forensic toxicology"]),
  p("forensic", "gunjan-chauhan", "ms-gunjan-chauhan", "Ms. Gunjan Chauhan", "Teaching Assistant", ["Questioned documents", "Fingerprints", "Ballistics"]),
];

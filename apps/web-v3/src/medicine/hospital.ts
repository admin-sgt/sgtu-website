/**
 * SGT Hospital, from its own site (sgthospital.org/about.html, department.html and service.html), read 29 Dec 2026: what helps a student or a
 * patient to know it. Spelling put right. Left out: the discounts of its pharmacy, its notes on the coronavirus of 2020, and on one of its pages a
 * telephone number that is not in India.
 */
import { words } from "@/lib/cms";
export const services: { title: string; text: string; items?: string[] }[] = words("medicine/hospital", "Hospital", [
  { title: "Emergency", text: "Round the clock, throughout the year, on the right side of the main entrance with an entry of its own. Whoever requires urgent care gets it before any paperwork.", items: ["25 beds", "Monitors, ventilator, defibrillator and ECG", "Specialists on call for every kind of emergency"] },
  { title: "Outpatients", text: "Registration is in front of the main entrance, 9 am to 4 pm, Monday to Saturday.", items: ["General Medicine, Pediatrics, Respiratory Medicine", "Dermatology, Psychiatry, General Surgery", "Obstetrics and Gynecology, Orthopedics", "Ophthalmology, ENT, Dentistry"] },
  { title: "Inpatients", text: "One attendant with a valid pass can stay with the patient. A dietician prescribes the meals, which are prepared in house.", items: ["Visiting hours 10 to 11 am and 4 to 5 pm"] },
  { title: "Imaging", text: "What the radiology department is equipped with.", items: ["Digital X-ray and ultrasonography", "CT and MRI", "Mammography and DEXA", "Digital subtraction angiography"] },
  { title: "Blood bank", text: "Licensed and open 24 hours a day, for donation, storage and the issue of blood and its components, tested to prevent any blood-borne infection." },
  { title: "Day care", text: "For operations that require minimal access and a shorter hospital stay.", items: ["Dialysis", "Laparoscopic surgery", "Endoscopies"] },
]);
export const icus = words("medicine/hospital", "Hospital", ["Medicine", "Cardiac", "Neonatal", "Paediatric", "Surgical", "Burn", "Respiratory"]);
export const phones = words("medicine/hospital", "Hospital", [{ label: "Hospital", text: "0124-2278187", href: "tel:+911242278187" }, { label: "Emergency", text: "Extension 3017" }, { label: "Outpatient reception", text: "Extension 3000" }, { label: "Blood bank", text: "Extension 5055" }]);
/** Clinics of the hospital that belong to no department of the faculty. */
export const further = words("medicine/hospital", "Hospital", ["Burn, plastic and reconstructive surgery", "Dentistry", "Urology"]);
export const rights = words("medicine/hospital", "Hospital", [
  "To be informed about the expected outcomes of treatment, and to give consent for it", "To receive counselling on the estimated cost of treatment and how it is paid", "To receive information in a language that patients understand", "To participate in the care process, and to refuse or discontinue treatment",
  "To care that is respectful of the patient’s personal values and beliefs", "To personal dignity and privacy while receiving care", "To confidentiality about medical information", "To access and receive a copy of their clinical records",
  "To protection from physical assault, neglect and additional vulnerabilities", "To seek a second opinion on their medical condition",
]);

/**
 * The hospital and the faculty's papers: from sgtuniversity.ac.in/ims/hospital.html, its four documents, the page of the outreach campus and
 * the NCISM page, read 29 Dec 2026. Spelling put right. For the faculty to settle: the hospital page says outpatients are seen six days a week,
 * its OPD document says weekdays from 9 am to 4 pm. The page here gives neither the six days nor a booking line, which is "coming soon" there.
 */
import { words } from "@/lib/cms";
import type { Link } from "@/data/schools/types";
import { live } from "@/data/site";
const doc = (name: string) => live(`/ims/docs/${encodeURIComponent(name)}`), page = (p: string) => live(`/ims/${p}`);

export const intro = words("ayurveda/hospital", "Hospital", "Ayurveda deals elaborately with measures for healthy living during the entire span of life and its various phases. Besides dealing in areas for maintenance of health, it has a wide range of therapeutic measures to combat illness, which makes Ayurveda one of the oldest systems of health care, dealing with both the preventive and curative aspects of life in a most comprehensive way. It presents a close similarity to the WHO's concept of health propounded in the modern era.");

export const tests = words("ayurveda/hospital", "Hospital", [
  "ESR", "Haemoglobin", "Bleeding time and clotting time", "Urine routine", "Urine microscopic", "Blood group", "Malaria card test", "Typhoid card test", "HIV card test", "HCV card test", "HBsAg card test",
  "Random blood sugar", "Fasting blood sugar", "Post-prandial blood sugar", "Stool examination, routine", "Semen analysis", "VDRL rapid card test",
]);
export const therapies = words("ayurveda/hospital", "Hospital", [
  "Abhyanga", "Raktamokshana", "Ayurvedic facial therapy", "Lepana", "Bashpa Swedana", "Shirodhara", "Leech therapy", "Avagahana", "Vamana", "Specialised head massage", "Pizhinchil", "Upanaha therapy", "Virechana",
  "Shiropichu", "Shastika Shalipinda Sweda", "Cupping therapy", "Basti", "Shirobasti", "Patrapinda Sweda", "Nasya", "Talapothichil", "Udvartana",
]);
export const surgery = words("ayurveda/hospital", "Hospital", [
  { name: "Agni Karma", of: ["Corn", "Plantar fasciitis", "Mole and skin tag", "Wart", "Frozen shoulder"] },
  { name: "Kshara Karma", of: ["Internal haemorrhoids", "Rectal prolapse", "Chronic ulcer", "Pilonidal sinus"] },
  { name: "Anorectal surgery", of: ["Kshara sutra in fistula in ano", "Fistulectomy", "Fistulotomy", "Haemorrhoidectomy", "Plication of haemorrhoid", "Fissure in ano: lateral internal sphincterotomy, anal dilatation, sentinel tag excision"] },
  { name: "Excision and other procedures", of: ["Pilonidal sinus", "Sebaceous cyst", "Dermoid cyst", "Lipoma", "Breast abscess", "Breast fibroadenoma", "Hydrocele", "Post-fracture pain management"] },
]);
export const outreach: Link[] = words("ayurveda/hospital", "Hospital", [
  ...["2014-15", "2015-16", "2016-17", "2017-18", "2018-19", "2019-20"].map((y) => ({ label: `Outreach activities ${y}`, href: doc(`medical-health-care-out-reach-activities-${y}.pdf`) })),
  { label: "Other activities 2019-20", href: doc("other-activities-2019-20.pdf") }, { label: "Plantation", href: doc("plantation.pdf") }, { label: "Yoga", href: doc("yoga.pdf") },
]);

export const credentials: { title: string; items: Link[] }[] = words("ayurveda/ncism_credentials", "NCISM credentials", [
  { title: "Recognition and affiliation", items: [
    { label: "Recognition 2025-26", href: doc("reco-2025-26.pdf") }, { label: "Recognition 2024-25", href: doc("reco-2024-25.pdf") }, { label: "Recognition 2023-24", href: doc("reco-2023-24.pdf") },
    { label: "Status of recognition", href: doc("Status-of-Recognition.pdf") }, { label: "Affiliation", href: doc("Affiliation.pdf") },
  ] },
  { title: "Teachers and staff", items: [
    { label: "Teaching staff", href: doc("Teaching Staff AYU0355_09.05.2026.pdf") }, { label: "Non-teaching staff", href: doc("Non Teaching List_College.pdf") }, { label: "Hospital staff", href: doc("hospital-staff-25-26.pdf") },
  ] },
  { title: "Publications", items: [
    { label: "2026", href: doc("Publications 26.pdf") }, { label: "2025", href: doc("Publications 2025.pdf") }, { label: "2024", href: doc("Publications 2024.pdf") }, { label: "2022-23", href: doc("Publications22-23.pdf") }, { label: "2021", href: doc("Publications-Indian-Medical-System.pdf") },
  ] },
  { title: "Students", items: [
    { label: "Sanctioned intake", href: doc("sanctioned-seats.pdf") }, { label: "Students admitted", href: doc("Admitted-Student-Details.pdf") }, { label: "Attendance", href: page("attendance/index.html") }, { label: "Results", href: page("result.html") },
    { label: "Academic time table", href: page("time-table/index.html") }, { label: "Circulars", href: page("circulars/index.html") },
  ] },
  { title: "Hospital and committees", items: [
    { label: "Clinical material in the hospital", href: doc("Details-of-clinical-material-in-the-hospital-1.pdf") }, { label: "College council", href: doc("College Council Committee.pdf") }, { label: "Committees of the faculty", href: doc("Reconstituted Committees FIMS_July 2025.pdf") },
  ] },
]);

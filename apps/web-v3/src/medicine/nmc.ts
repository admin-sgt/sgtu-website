/**
 * What the sub-pages of sgtuniversity.ac.in/medical/nmc.html hold, read 29 Dec 2026: students admitted, timetables and results of examinations.
 * The documents listed on the page itself are in data/schools/medicine-details.ts (`nmc`).
 */
import { words } from "@/lib/cms";
import { asset } from "@/data/schools/format";
import type { Link } from "@/data/schools/types";
import { live } from "@/data/site";
const A = "/assets/docs/faculty/medical/nmc-information/";

export const admitted: { title: string; items: Link[] }[] = words("medicine/nmc", "NMC", [
  { title: "MBBS", items: ["2025", "2024", "2023"].map((y) => ({ label: y, href: asset(`${A}list-of-admitted-students-details/MBBS ${y}.pdf`) })) },
  // The file of 2025 has two spaces in its name.
  { title: "Postgraduates", items: ["2025", "2024", "2023"].map((y) => ({ label: y, href: asset(`${A}list-of-admitted-students-details/PG students ${y === "2025" ? " " : ""}${y}.pdf`) })) },
]);
export const timetable: Link[] = words("medicine/nmc", "NMC", [
  { label: "First MBBS", href: asset(`${A}curriculum-timetable/1st  MBBS curriculum time table.pdf`) },
  { label: "Second MBBS, batch of 2024", href: asset(`${A}curriculum-timetable/2nd MBBS curriculum time table Batch 2024 Colour coded.pdf`) },
]);

const M = "Bachelor of Medicine and Bachelor of Surgery";
/** The label is made from the file's own name: batch, kind of examination, month. */
const exam = (folder: string) => ([no, part, batch, kind, month, year, tail = ""]: string[]): Link => ({
  label: `${/P-I$|Part-?I$|Part 1/.test(part) ? "Part 1, " : /Part-2/.test(part) ? "Part 2, " : ""}batch of ${batch}, ${kind === "Regular" ? "regular" : "supplementary"}, ${month} ${year}${no.includes("-1") ? " (second list)" : ""}`,
  href: asset(`${A}mbbs-results/${folder}/${no} - ${M},${part},${batch},${kind},${month},${year}${tail}.pdf`),
});
const speciality = (no: string, name: string, degree: string, stage = "Final Year", label = name.trim()): Link => ({ label, href: asset(`${A}md-ms-results/2022/${no} - ${degree} (${name.trim()})${name.endsWith(" ") ? " " : ""},${stage},2022,Regular,October,2025.pdf`) });
const MS = "Master of Surgery", MD = "Doctor of Medicine";
export const results: { title: string; note?: string; items: Link[] }[] = words("medicine/nmc", "NMC", [
  { title: "First professional MBBS", items: [["12225", "1st Prof.", "2025", "Supplementary", "October", "2026"], ["12072", "1st Prof.", "2025", "Regular", "July", "2026", "-1"], ["10431", "1st Prof.", "2024", "Regular", "August", "2025"]].map(exam("1st-professional")) },
  { title: "Second professional MBBS", items: [["12171", "2nd Prof.", "2024", "Regular", "September", "2026"], ["12152", "2nd Prof.", "2023", "Supplementary", "September", "2026"], ["12151", "2nd Prof.", "2022", "Supplementary", "September", "2026"], ["12150", "2nd Prof.", "2020", "Supplementary", "September", "2026"], ["12170", "2nd Prof.", "2017", "Supplementary", "September", "2026"], ["10440", "2nd Prof.", "2023", "Regular", "August", "2025"], ["10439", "2nd Prof.", "2022", "Supplementary", "August", "2025"], ["10435", "2nd Prof.", "2020", "Supplementary", "August", "2025"]].map(exam("2nd-professional")) },
  { title: "Third professional MBBS", items: [["12217", "3rd Prof.Part-I", "2023", "Supplementary", "October", "2026"], ["12216", "3rd Prof.Part-I", "2022", "Supplementary", "October", "2026"], ["12022", "3rd Prof. Part 1(1st Year)", "2023", "Regular", "July", "2026"], ["12017", "3rd Prof. Part 1 (1 Year)", "2022", "Regular", "July", "2026"], ["11225", "3rd Prof. Part-2", "2021", "Regular", "March", "2026"], ["11224", "3rd Prof. Part-2", "2020", "Supplementary", "March", "2026"], ["11224-1", "3rd Prof.Part-2", "2020", "Supplementary", "March", "2026"], ["10647", "3rd Prof. P-I", "2022", "Regular", "October", "2025"]].map(exam("3rd-professional")) },
  { title: "MD and MS", note: "Batch of 2022, October 2025", items: [
    speciality("10568", "Dermatology,Venereology & Leprosy", MD, "3rd Year", "Dermatology, Venereology and Leprosy"), speciality("10573", "General Medicine", "Doctor Of Medicine"), speciality("10565", "General Surgery ", MS), speciality("10578", "Microbiology", MD),
    speciality("10566", "Obstetrics & Gynecology", MS, "Final Year", "Obstetrics and Gynaecology"), speciality("10572", "Ophthalmology", MS), speciality("10571", "Orthopaedics", MS), speciality("10564", "Oto-Rhino-Laryngology", MS, "Final Year", "Oto-rhino-laryngology"),
    speciality("10575", "Pathology", MD), speciality("10577", "Psychiatry", MD), speciality("10576", "Radio-Diagnosis", MD, "Final Year", "Radio-diagnosis"), speciality("10569", "Respiratory Medicine", MD),
  ] },
  { title: "MPH", items: [{ label: "Batch I, third semester, September 2025", href: asset(`${A}mph-results/batch-i/MPH 3rd semester Result dated 17.09.2025.pdf`) }, { label: "Batch II, second semester, September 2025", href: asset(`${A}mph-results/batch-ii/Result MPH 2nd semester dated 17.09.2025.pdf`) }] },
]);
export const leaders: Link[] = words("medicine/nmc", "NMC", [
  { label: "SGT University", href: live("/about/our-university.html") }, { label: "The Chancellor", href: live("/about/our-chancellor.html") }, { label: "The Vice Chancellor", href: live("/about/our-vice-chancellor.html") },
]);

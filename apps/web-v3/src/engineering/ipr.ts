/**
 * Patents and designs of the School of Engineering & Technology, and the university's IPR Cell.
 * Sources, read 31 Dec 2026: sgtuniversity.ac.in/research/ipr and the file it links, research/docs/Patents-2024.xlsx;
 * for how the office works, also sgtuniversity.ac.in/research/introduction.
 *
 * Only rows whose faculty column includes FEAT (engineering) are here. All are from 2024: the 2021, 2022 and
 * 2023 files have no faculty column, so their rows cannot be told apart. The university's totals are not the
 * school's and are not repeated.
 *
 * "Published" means the Patent Office has published the application. It is not a grant: no engineering row
 * has a date of grant.
 */
import { live } from "@/data/site";

export const iprHref = live("/research/ipr");
export const iprSheetHref = live("/research/docs/Patents-2024.xlsx");
export const iprPolicyHref = live("/research/docs/IPR-Policy-2025.pdf");

/** From the IPR Cell page, "Function of IPR Cell". */
export const iprCell = {
  intro: "The university’s IPR Cell looks after the intellectual property that its faculty, staff and students create: patents, designs, copyright, trademarks and more.",
  functions: [
    "Raises awareness of intellectual property rights and guides faculty, staff and students",
    "Puts the university’s IP policy into practice",
    "Manages the university’s intellectual property",
    "Shares knowledge of patents, patent rules in India and abroad, and registration",
    "Supports technology transfer and the commercial use of granted rights",
    "Encourages innovators to come forward with ideas, and helps them to protect those ideas",
    "Runs workshops, seminars and training courses",
  ],
  /** The engineering member of the Cell's advisory committee. */
  member: { name: "Dr. Vivek Srivastava", role: "Professor, School of Engineering & Technology" },
};

/** Forms on the IPR Cell page. */
export const iprForms = [
  { label: "Patent disclosure form", href: live("/assets/docs/research/ipr/SGT%20Patent%20IDF.docx") },
  { label: "Provisional patent form", href: live("/research/docs/Provisional-patent-form.docx") },
  { label: "Design disclosure form", href: live("/assets/docs/research/ipr/SGT%20DESIGN%20IDF.docx") },
  { label: "Copyright form", href: live("/assets/docs/research/ipr/Copyright%20form.doc") },
  { label: "Trademark form", href: live("/assets/docs/research/ipr/TRADE%20MARK%20FORM.docx") },
];

export type Ipr = {
  title: string; number: string; type: "Patent application" | "Design";
  status: "Published" | "Registered"; year: number;
  /** Departments, as the sheet gives them. */ departments?: string[];
  /** SGT University's inventors, as published. */ inventors: string[];
  /** Other faculties on the row. */ sharedWith?: string[];
  /** False where the sheet says it was not filed through the university. */ viaUniversity: boolean;
};

const dental = "Dental Sciences", ayurveda = "Indian Medical System (Ayurveda)", education = "Education";

/** Published applications, in the order they were filed. Not granted patents. */
export const patentApplications: Ipr[] = [
  { title: "Modular water tank cleaning system", number: "202411046912", type: "Patent application", status: "Published", year: 2024, departments: ["Computer Science & Engineering", "Mechanical Engineering"], inventors: ["Soni Chaurasia", "Sakshi Mittal", "Harsh", "Dr. Atul Babbar"], viaUniversity: true },
  { title: "Automated teeth and gums cleaning device", number: "202411046910", type: "Patent application", status: "Published", year: 2024, departments: ["Computer Science & Engineering"], inventors: ["Sidhant Katyal", "Dr. Amit Bhardwaj", "Dr. Shalini Kapoor"], sharedWith: [dental], viaUniversity: true },
  { title: "AI-based approach for detecting, quantifying and visualising the evolution of any research field using deep learning algorithms", number: "202441049749", type: "Patent application", status: "Published", year: 2024, departments: ["Computer Science & Engineering"], inventors: ["Mr. Vinod Kumar"], viaUniversity: false },
  { title: "Medicated thread preparation device", number: "202411057499", type: "Patent application", status: "Published", year: 2024, departments: ["Mechanical Engineering"], inventors: ["Dr. Vivek Srivastava", "Dr. Avnish Pathak", "Mr. Dinesh Deshwal", "Dr. Supriya Gupta", "Dr. Sandeep Bansal", "Dr. Atul Raj Sharma", "Amit Jangir"], sharedWith: [ayurveda], viaUniversity: true },
  { title: "Smart crop field barricade system", number: "202411057500", type: "Patent application", status: "Published", year: 2024, departments: ["Computer Science & Engineering"], inventors: ["Dr. Aarti Chugh", "Dr. Ashima Rani", "Mr. Sidhant Katyal"], viaUniversity: true },
  { title: "Medicine dispensing device for visually impaired", number: "202411059129", type: "Patent application", status: "Published", year: 2024, departments: ["Computer Science & Engineering"], inventors: ["Priyanjali", "Sidhant Katyal", "Ritu", "Dr. Karuna Deshmukh", "Dr. Anjali Sanjeev"], sharedWith: [ayurveda], viaUniversity: true },
  { title: "Wearable animal attack protective device", number: "202411070190", type: "Patent application", status: "Published", year: 2024, inventors: ["Sidhant Katyal", "Dr. Ashima Gambhir", "Dr. Shalini Kapoor"], sharedWith: [dental], viaUniversity: true },
  // The sheet says "Published" but gives no date of publication.
  { title: "Local anaesthesia simulation device", number: "202411075323", type: "Patent application", status: "Published", year: 2024, inventors: ["Sidhant Katyal", "Dr. Drishti Palwankar", "Dr. Shivani Kumari", "Dr. Pardeep Kumar"], sharedWith: [dental], viaUniversity: true },
  { title: "Vehicle barricading device for restricted area", number: "202411086219", type: "Patent application", status: "Published", year: 2024, inventors: ["Dr. Vivek Srivastava", "Dr. Anshul Chandra", "Tanish Bansal", "Dr. Madhavi Laxmidhar Sharma"], sharedWith: [education], viaUniversity: true },
];

/** Registered designs, which protect how a thing looks. Not patents. */
export const registeredDesigns: Ipr[] = [
  { title: "Riot shield", number: "420866-001", type: "Design", status: "Registered", year: 2024, departments: ["Mechanical Engineering"], inventors: ["Dinesh Deshwal", "Monika Deshwal", "Vivek Srivastava", "Atul Raj", "Asad Habeeb", "Mayank Choubey", "Amit Jangir"], viaUniversity: true },
  { title: "Electric bike", number: "420865-001", type: "Design", status: "Registered", year: 2024, departments: ["Mechanical Engineering"], inventors: ["Dinesh Deshwal", "Monika Deshwal", "Vivek Srivastava", "Sunny Misra", "Deepika Singh Singraur", "Amit Jangir", "Yatharth Bhardwaj"], viaUniversity: true },
];

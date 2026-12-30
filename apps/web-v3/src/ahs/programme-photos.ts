/** The photograph on each programme's page: SGT students, from the programme's page on the live site or its department. */
import type { Photo } from "./departments";
const p = (f: string, alt: string): Photo => ({ src: `/ahs/img/${f}`, alt });

const emergency = p("programmes/emergency.webp", "Students examining a child’s arm at a treatment table");
const anaesthesia = p("programmes/msc-anaesthesia.webp", "Students in white coats taught beside an operating table");
const biochemistry = p("programmes/phd-biochemistry.webp", "Students and a teacher comparing samples in the laboratory");
const microscopes = p("programmes/msc-biotechnology.webp", "Students working at a row of microscopes");

export const programmePhotos: Record<string, Photo> = {
  "bsc-in-neuro-physiology-technology": p("programmes/bsc-neuro.webp", "Two students carrying out a nerve conduction test on a volunteer"),
  "bsc-in-medical-laboratory-technology": p("programmes/bsc-mlt.webp", "A student examining a sample tube in the laboratory"),
  "bsc-in-anaesthesia-and-operation-theater-technology": p("programmes/bsc-anaesthesia.webp", "Three students in theatre caps and masks at a patient’s bedside"),
  "bsc-in-microbiology": p("programmes/bsc-microbiology.webp", "A student at a microscope"),
  "bsc-in-nutrition-and-dietetics": p("programmes/bsc-nutrition.webp", "A student advising a visitor while others observe"),
  "bachelor-in-optometry": p("programmes/bachelor-optometry.webp", "Optometry students with a visitor at a slit lamp"),
  "bsc-in-radio-imaging-technology": p("programmes/bsc-radio-imaging.webp", "Students at the scanner with a patient under a sheet"),
  "bsc-in-cardiac-care-technology": p("programmes/bsc-cardiac.webp", "Students in theatre dress around a patient in the catheterisation laboratory"),
  "bsc-in-perfusion-technology": p("programmes/bsc-perfusion.webp", "Three students in theatre dress talking outside an operating room"),
  "bsc-in-renal-dialysis-technology": p("programmes/bsc-dialysis.webp", "Students at the bedside of a patient connected to a dialysis machine"),
  "baslp-bachelor-in-audiology-and-speech-language-pathology": p("programmes/baslp.webp", "A student fitting headphones for a hearing test"),
  "bsc-in-biotechnology": p("programmes/bsc-biotechnology.webp", "Two students handling reagents at the bench"),
  "bsc-in-respiratory-therapy": p("prog/respiratory.jpg", "Patients in a ward with bedside monitoring equipment"),
  "bsc-emergency-trauma-care-technology": emergency,
  "bsc-endoscopy-laparoscopy-technology": p("programmes/bsc-endoscopy.webp", "Students taking notes while an instrument is demonstrated"),
  "bsc-health-information-management": p("prog/health-info-ug.jpg", "A man at a desk reviewing medical images and records on two screens"),
  "bsc-physician-associate-studies": p("prog/physician-ug.jpg", "Two students attending to a patient in bed"),
  "msc-in-nutrition-and-dietetics": p("programmes/msc-nutrition.webp", "Two students using an incubator"),
  "msc-in-medical-laboratory-technology": p("programmes/msc-mlt.webp", "Students at a laminar flow cabinet with a teacher"),
  "msc-in-biochemistry": p("lab-biochem.jpg", "Students and a teacher at work in the biochemistry laboratory"),
  "msc-in-radio-imaging-technology": p("programmes/msc-radio-imaging.webp", "A student at the control room console of a scanner"),
  "msc-in-microbiology": p("programmes/msc-microbiology.webp", "Two students in gloves at the laboratory bench"),
  "msc-in-biotechnology-and-bioinformatics": microscopes,
  "msc-in-neurosciences-and-neurotechnology": p("programmes/msc-neurosciences.webp", "Students and a teacher studying a film of brain scans"),
  "master-of-optometry": p("programmes/master-optometry.webp", "A student fitting a trial frame for a patient"),
  "msc-in-anaesthesia-and-operation-theater-technology": anaesthesia,
  "msc-cardiac-care-technology": p("programmes/msc-cardiac.webp", "Four students in theatre dress under operating lights"),
  "msc-dialysis-therapy": p("programmes/msc-dialysis.webp", "Two students attending to a patient on an examination couch"),
  "msc-in-audiology": p("departments/audiology-4.webp", "Two students testing a man’s hearing through the window of a sound-treated room"),
  "msc-in-speech-language-pathology": p("departments/audiology-5.webp", "Two students in a speech therapy session with a child"),
  "msc-emergency-trauma-care-technology": emergency,
  "msc-endoscopy-laparoscopy-technology": p("prog/endoscopy-pg.jpg", "An operating theatre prepared for surgery"),
  "msc-health-information-management": p("prog/health-info-pg.jpg", "Two people in white coats reviewing records on a computer"),
  "msc-physician-associate-studies": p("prog/physician-pg.jpg", "A student with a clipboard in a hospital ward"),
  "phd-in-microbiology": p("programmes/phd-microbiology.webp", "Two students at a laminar flow cabinet"),
  "phd-in-biotechnology": microscopes,
  "phd-in-nutrition-and-dietetics": p("programmes/phd-nutrition.webp", "A student placing samples in a laboratory oven"),
  "phd-in-neuro-sciences-and-neurotechnology": p("programmes/phd-neurosciences.webp", "Students beside a volunteer at the scanner"),
  "phd-in-radio-imaging-technology": p("lab-radio.jpg", "Students reading radiographs on screen"),
  "phd-in-biochemistry": biochemistry,
  "phd-in-medical-laboratory-technology": biochemistry,
  "phd-in-audiology": p("programmes/baslp.webp", "A student fitting headphones for a hearing test"),
  "phd-in-speech-language-pathology": p("lab-audio.jpg", "Students with a patient in the speech and hearing clinic"),
  "phd-in-optometry": p("lab-opto.jpg", "A student at a microscope while three others take notes"),
  "phd-in-anaesthesia-and-operation-theater-technology": anaesthesia,
};

/** Sample campus photos for demos (from the current website's media library). */
import type { ImageRef } from "@sgtu/design-system/lib/types.ts";
import campusAerial from "../assets/photos/campus-aerial.jpg";
import campusQuad from "../assets/photos/campus-quad.jpg";
import campusTower from "../assets/photos/campus-tower-sunrise.jpg";
import computerLab from "../assets/photos/computer-lab.jpg";
import convocation from "../assets/photos/convocation.jpg";
import cultural from "../assets/photos/cultural-portrait.jpg";
import dance from "../assets/photos/dance.jpg";
import football from "../assets/photos/football.jpg";
import labChemistry from "../assets/photos/lab-chemistry.jpg";
import labPractical from "../assets/photos/lab-practical.jpg";
import lectureHall from "../assets/photos/lecture-hall.jpg";
import library from "../assets/photos/library.jpg";
import studentEvening from "../assets/photos/student-evening.jpg";
import studentsWalking from "../assets/photos/students-walking.jpg";

export const photos = {
  campusAerial: { src: campusAerial, alt: "Aerial view of the SGT University campus in Gurugram" },
  campusQuad: { src: campusQuad, alt: "Students crossing the central quadrangle" },
  campusTower: { src: campusTower, alt: "Campus tower at sunrise" },
  computerLab: { src: computerLab, alt: "Students working in a computer lab" },
  convocation: { src: convocation, alt: "Graduates at convocation" },
  cultural: { src: cultural, alt: "A student in costume at a cultural event", position: "top" },
  dance: { src: dance, alt: "Students performing a dance on stage" },
  football: { src: football, alt: "A football match on the campus ground" },
  labChemistry: { src: labChemistry, alt: "A student measuring a solution in the chemistry lab" },
  labPractical: { src: labPractical, alt: "Students during a lab practical" },
  lectureHall: { src: lectureHall, alt: "A lecture in progress in a tiered hall" },
  library: { src: library, alt: "Students reading in the library" },
  studentEvening: { src: studentEvening, alt: "A student on campus in the evening light" },
  studentsWalking: { src: studentsWalking, alt: "Students walking between classes" },
} satisfies Record<string, ImageRef>;

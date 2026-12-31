/** The dean, from sgtuniversity.ac.in/nursing/meet-the-dean and /professors/dr-sunil-kumar-dular (read 31 Dec 2026). The two pages are one page here. */
import { deanQuote, people } from "./content";
export const dean = {
  ...people[0],
  email: "skdular@sgtuniversity.org",
  qualification: "Ph.D. Nursing, M.Sc. (Nursing)",
  /* the page's box says 30 recent publications, its text "over 40 research papers" */
  facts: [["Experience", "18+ years"], ["Patents", "4"], ["Books", "3"]],
  message: [
    `I am delighted to welcome you to the School of Nursing at SGT University. ${deanQuote} It is a profession with high scope of employability nationally and internationally. At SGT the focus is on activity-based learning: learners take part in a variety of activities which give them an opportunity to explore, think critically and use problem solving.`,
    "Nurses are now expected to perform an extended and expanded role and work in a variety of settings, including as nurse practitioners and nurse entrepreneurs.",
    "Our faculty members are experts in their fields, with rich clinical, teaching, and research experience. They are passionate about nursing and are committed to helping you develop the knowledge, skills, and competencies needed for success in this rewarding profession. The mentor-mentee sessions let learners express themselves and take remedial measures as required.",
    "Our School of Nursing focuses on an outcome-based educational framework and excellent resources for preparing nurse graduates to meet the needs of the expanding health services in hospital, community and society at large. The guidelines of the new National Education Policy (NEP) are incorporated in the curriculum to make it more holistic.",
    "We provide you with ample opportunities to gain practical experience in our accredited parent hospital, affiliated community health centres and other top hospitals. We also encourage you to participate in research activities and community outreach programs, enabling you to make a positive impact on society while advancing your nursing career.",
    "I invite you to make the most of your time at SGT University and to take advantage of the resources and opportunities available to you. Our faculty and staff are here to support you at every step.",
  ],
  bio: [
    "Prof. (Dr.) Sunil Kumar Dular is the Dean and Professor at the School of Nursing. He is also Secretary of the TNAI Haryana State Branch, Programme In-Charge of the IGNOU Study Centre for the BPCCHN course, and an advisor to the Wellbeing Association (WBA) at SGT University.",
    "He completed his post-graduation in Community Health Nursing from RGUHS, Karnataka, and his undergraduate studies at BLDEA’s Shri B.M. Patil Institute of Nursing Sciences, Vijapura, Karnataka. He is a lifetime member of the Trained Nurses Association of India (TNAI), the Nursing Research Society of India (NRSI) and the International Society for Research and Development (ISRD).",
    "He has published over 40 research papers in national and international journals indexed in SCOPUS, WOS, PubMed, and UGC-CARE.",
    "At SGT University he serves on the Board of Management, the Institute Ethical Committee, the Research Committee, and more. He is also an editorial and review board member for numerous national and international journals.",
    "His work focuses particularly on primary care, community, and public health.",
  ],
  awards: [["2014", "Distinguished Teacher Award, SGT University"], ["2017", "Rashtriya Gaurav Award, New Adarsh Shramjivi Patrakar Trust"], ["2019", "Felicitated by SGT University for his contributions towards the university’s development"], ["2020", "Outstanding Mentoring Award, Koshambi Foundation, India"], ["2021", "Research Excellence Award, Institute of Scholar, Bengaluru, Karnataka"], ["2022", "Appointed a member of the International Chair in Bioethics Haifa (UNESCO Bioethics) at SGT University"]],
  teaching: ["Community Health Nursing", "Nursing Administration & Management"],
  research: ["Public health and community-based systems of healthcare and social service delivery"],
};

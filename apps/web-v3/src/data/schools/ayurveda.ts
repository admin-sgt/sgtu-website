/**
 * Faculty of Indian Medical System (Ayurveda), /ims.
 *
 * Checked 29 Dec 2026 against the faculty's own pages, sgtuniversity.ac.in/ims (home, about, 14 departments, hospital and its
 * documents, NCISM, outreach, dean, BAMS, all 33 news pages). The words are the faculty's own; only slips of typing are put
 * right. What a School has no field for (departments' vision and mission, hospital, documents, albums) is in
 * ayurveda-details.ts, the 33 news entries in ayurveda-stories.ts.
 *
 * For the faculty to settle. Nothing here has been guessed:
 * - Dr. Ravi Kaushik is in the directory twice under Dravya Guna. The first entry (Associate Professor) has the photograph
 *   "Dr. Elleri Anup Kumar (Dravyaguna).jpeg" and links to a profile headed Dr. Elleri Anup Kumar, Associate Professor. Both
 *   entries are shown as the directory prints them.
 * - NCISM: the FAQ says the programme is approved; the faculty's NCISM page says it has conditional permission.
 * - Outpatients: the hospital page says six days a week in 18 specialties; its OPD document says weekdays, 9 am to 4 pm.
 * - Fees: the BAMS page prints "₹ 6,00,000 LPA", without saying whether that is for a year or for the programme.
 * - The brochure's address (assets/brochures-2026/ims.pdf) gives a 404, so it is not linked.
 * - There is no advisory board on the official pages, and no partner's logo of the faculty's own: the partners below are the
 *   university's. The faculty's agreement with UMA IVF and Fertility Solutions is in the news.
 */
import { live as fromCms } from "@/lib/cms";
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
import hero from "@/media/schools/ayurveda/photos/PHD-Ayurveda-Shalya-Tantra.webp";
import models from "@/media/schools/ayurveda/photos/ims-events1.webp";
import jars from "@/media/schools/ayurveda/photos/ims-events3.webp";
import mortars from "@/media/schools/ayurveda/photos/PHD-Ayurveda-Kayachikitsa.webp";
import microscope from "@/media/schools/ayurveda/photos/PHD-Ayurveda-Dravya-Guna.webp";
import clinic from "@/media/schools/ayurveda/stories/Ims-event-2008.jpg";
import hospital from "@/media/schools/ayurveda/photos/banner-12.jpg";
import camp from "@/media/schools/ayurveda/photos/ims-outreach-3.jpg";
import dean from "@/media/schools/ayurveda/faculty/Dr.-Geeta-Singal.jpg";
import iirf from "@/media/schools/ayurveda/accreditations/IIRF.webp";
import ugc from "@/media/schools/ayurveda/accreditations/Gyan-Vigyan-Vimuktey.webp";
import haryana from "@/media/schools/ayurveda/accreditations/Govt-of-Haryana.webp";
import aiu from "@/media/schools/ayurveda/accreditations/AIU.webp";
import ccim from "@/media/schools/ayurveda/accreditations/CCIM.webp";
import iso from "@/media/schools/ayurveda/accreditations/ISO.webp";
import qs from "@/media/schools/ayurveda/accreditations/Qs-I-Gauge.webp";
import ncism from "@/media/schools/ayurveda/accreditations/NCISM.webp";

const page = (p: string) => live(`/ims/${p}`);
/** A teacher as the directory lists them: name, designation, photograph, profile. The photograph is found by its file name in media/schools/ayurveda/faculty. */
const t = (area: string, name: string, role: string, file: string, profile: string) => ({ name, role, area, photo: { src: asset(`/assets/images/faculty/ims/about/professors/${file}`), alt: "" }, href: page(`professors/${profile}.html`) });

export const ayurvedaSchool: School = fromCms({
  slug: "ayurveda",
  name: "Faculty of Indian Medical System (Ayurveda)",
  shortName: "Ayurveda",
  legacyPath: "/ims/index.html",
  hue: "mint",
  hero: {
    title: "Indian Medical System (Ayurveda)",
    text: "Classical Ayurveda, modern diagnostics and a teaching hospital, on its own campus since 2015.", // two lines at most in the hero: a phone leaves out the part from ", on"
    photo: { src: hero, alt: "Students in white coats stirring a decoction in a large iron pan with their teacher" },
  },
  sections: [
    {
      kind: "careers",
      id: "companies",
      title: "Companies and institutions our students have gone to",
      /** Largest company first (its own yearly revenue, looked up in December 2026; small private firms by estimate). The row under the hero shows them in this order. */
      recruiters: ["Himalaya", "Jiva Ayurveda", "Bijapur Educational Association", "Ayurveda College Coimbatore", "California College of Ayurveda", "Astanga Wellness Pvt Ltd", "Union Yoga Ayurveda", "Association Ayurveda Academy"],
    },
    {
      kind: "intro",
      id: "about",
      title: "About the Faculty",
      // The first is always shown; the rest opens.
      paragraphs: [
        "Keeping in mind the usefulness and importance of Ayurveda, SGT University established the Faculty of Indian Medical System in the year 2015. Promoting the Ayurvedic discipline to create a holistic and healthy world is our primary objective.",
        "Ayurveda is a medical specialty which caters to the preventive and curative aspects of health as a whole. This system of medicine has an age-old heritage which survived the tests of time gracefully owing to its eternal principles and concepts. It describes the well-being of an individual at physical, mental, social and spiritual levels through its eight branches, popularly known as Ashtanga Ayurveda.",
        "The college is functioning at its permanent building in a sprawling campus of 2 acres. The buildings are architecturally designed and built as per the CCIM/NCISM norms.",
        "The college is attached to a teaching hospital, which offers healthcare facilities including Panchakarma procedures and classical Ayurveda therapies like Ksharsutra, Agnikarma, Snehan, Swedan and Raktmokshan.",
      ],
      // Each has its place in the composition: see components/ayurveda/About.astro.
      stats: [
        { value: "22", label: "therapies", note: "At the teaching hospital, from Shirodhara to leech therapy" },
        { value: "18", label: "outpatient specialties", note: "Where students learn with patients" },
        { value: "2015", label: "established" },
        { value: "14", label: "departments" },
        { value: "4½ + 1", label: "years", note: "Study, then a compulsory internship" },
      ],
      photo: { src: models, alt: "Students drawing and discussing anatomical models along a laboratory bench" },
    },
    {
      // The entries themselves are in ayurveda-stories.ts, which has the full text and all photographs of each.
      kind: "news",
      id: "student-life",
      title: "News, events and student life",
      items: [],
      links: [{ label: "All news and events", href: page("news-and-events/index.html") }, { label: "Ayurveda blog", href: page("blogs/index.html") }],
    },
    {
      kind: "programmes",
      id: "bams",
      title: "Bachelor of Ayurvedic Medicine and Surgery",
      text: "The curriculum has an extensive focus on the Ayurvedic texts, diagnostic techniques, treatment interventions and the formulation of herbal drugs. It is based on indigenous systems and incorporates conventional medical practices for quicker diagnosis and curing of diseases.",
      schools: ["ims"],
    },
    {
      kind: "chapters",
      id: "learning",
      title: "Learning, laboratories and hospital",
      items: [
        { title: "Medicinal plants", text: "Students have a herbal garden of the faculty's own to learn from. The Department of Dravya Guna Vigyan teaches Ayurvedic pharmacology and materia medica, and works for the preservation of endangered medicinal plants and herbs.", photo: { src: jars, alt: "Two students examining a dried drug in front of shelves of labelled specimen jars" } },
        { title: "Practical preparation", text: "Students learn to prepare Ayurvedic medicines by hand, following standard operating procedures and good manufacturing practices. The laboratory has instruments, charts, models and geologically identified specimens.", photo: { src: mortars, alt: "Students grinding ingredients in white mortars along a laboratory bench" } },
        { title: "Laboratory education", text: "The faculty has well-equipped laboratories, and workshops in the departments teach advanced treatment skills. Students learn to diagnose with Ayurvedic and contemporary methods.", photo: { src: microscope, alt: "A student at a microscope, with others along the bench and their teacher behind them" } },
        { title: "Clinical training", text: "Practical training takes place in the attached teaching hospital, with hands-on work in kshara sutra and other surgical and parasurgical techniques. One year of compulsory internship completes the degree.", photo: { src: clinic, alt: "Doctors examining a patient at the surgical camp in SGT Ayurveda Hospital while students look on" } },
        { title: "SGT Ayurveda Hospital", text: "Outpatient services in 18 specialties, inpatient care round the clock, a Panchakarma theatre with a separate one for children, and a laboratory with sections for pathology, biochemistry and microbiology.", photo: { src: hospital, alt: "The entrance of SGT Ayurveda Hospital" }, link: { label: "The hospital", href: page("hospital.html") } },
        { title: "Care in the villages", text: "The hospital offers additional medical services and preventive care in rural areas. Medical camps were held in Harsaru, Farrukhnagar, Dhankot, Iqbalpur and Kapashera in 2024 and 2025.", photo: { src: camp, alt: "Doctors and students seeing patients at the medical camp in Kapashera" }, link: { label: "Reports of the camps", href: page("outreach-campus/index.html") } },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      title: "SGT University's partner universities",
      groups: [{ title: "Partner universities", items: ["AIMST University", "Ajman University", "BHMS Business & Hotel Management School", "Binawan University", "Budapest Metropolitan University", "Hungarian University of Fine Arts", "Keele University", "Manipal University College Malaysia", "Polonia University", "The Hebrew University of Jerusalem", "The University of Queensland", "Universiti Sains Malaysia", "Universiti Teknologi MARA", "University of Kent", "University of Plymouth", "Vilnius Tech"].map((name) => ({ name })) }],
    },
    {
      kind: "leader",
      id: "dean",
      title: "Message from the Dean",
      name: "Prof. (Dr.) Geeta Singal",
      role: "Additional Dean and Dean (Officiating), Faculty of Indian Medical System",
      photo: { src: dean, alt: "Prof. (Dr.) Geeta Singal" },
      quote: "Ayurveda, India's ancient science of life and wellness, offers timeless wisdom for holistic healthcare, disease prevention and healthy living. At FIMS, our endeavour is to preserve this rich heritage while integrating it with modern scientific knowledge, research and clinical practices.",
      // The message word for word; the page shows the quotation and opens the whole.
      paragraphs: [
        "It gives me immense pleasure to welcome you to the Faculty of Indian Medical System (FIMS), SGT University, Gurugram.",
        "Ayurveda, India's ancient science of life and wellness, offers timeless wisdom for holistic healthcare, disease prevention and healthy living. At FIMS, our endeavour is to preserve this rich heritage while integrating it with modern scientific knowledge, research and clinical practices.",
        "We are committed to providing quality education, practical clinical training and ethical values to prepare competent, compassionate and skilled Ayurvedic professionals. We also encourage innovation, entrepreneurship and professional development, enabling our graduates to explore opportunities in healthcare, research, academics and independent practice.",
        "Our vision is to make Ayurveda a globally recognised system of healthcare through excellence in education, research and patient care.",
        "I warmly welcome all students, faculty members and stakeholders to join us in our journey towards learning, innovation and service to humanity.",
      ],
      link: { label: "The Dean's page", href: page("meet-the-dean.html") },
    },
    {
      // Everyone in the directory on ims/about.html, in its order and with its designations: 50 entries in 14 departments (`area`).
      kind: "people",
      id: "faculty",
      title: "Our teachers",
      people: [
        t("Samhita Siddhanta", "Dr. Geeta Singal", "Professor", "Dr. Geeta Singal.jpg", "dr-geeta-singal"),
        t("Samhita Siddhanta", "Dr. Vineeth George", "Professor & HOD", "Dr-Vineeth-George-Samita-Sidhanth.webp", "dr-vineeth-george"),
        t("Samhita Siddhanta", "Dr. Konica Gera", "Associate Professor", "Dr-Konica-Gera-Samhita-Sidhanth.webp", "dr-konica-gera"),
        t("Samhita Siddhanta", "Dr. Kusum", "Associate Professor", "Dr. Kusum.jpg", "dr-kusum"),
        t("Samhita Siddhanta", "Dr. Sakshi Garg", "Assistant Professor", "Sakshi-Garg.webp", "dr-sakshi-garg"),
        t("Samhita Siddhanta", "Mr. Sachhidanand Vyas", "Assistant Professor", "Sachhidanand vyas.jpg", "mr-sachidanand-vyas"),
        t("Kriya Sharir", "Dr. Anupam Sharma", "Professor & HOD", "Dr.Anupam.jpg", "dr-anupam-sharma"),
        t("Kriya Sharir", "Dr. Karuna Deshmukh", "Associate Professor", "Dr. Karuna.jpg", "dr-karuna-deshmukh"),
        t("Kriya Sharir", "Dr. Sakshi", "Assistant Professor", "Dr.Sakshi.jpg", "dr-sakshi"),
        t("Rachana Sharir", "Dr. Annapurna. R", "Professor & HOD", "Dr-Annapurna-R-Rachana-Sharir.webp", "dr-annapurna-r"),
        t("Rachana Sharir", "Dr. Jagjeet Singh", "Assistant Professor", "Dr. Jagjeet.jpg", "dr-jagjeet-singh"),
        t("Rachana Sharir", "Dr. Monika Sharma", "Assistant Professor", "Dr. Monika Sharma (Rachna Sharir).jpg", "dr-monika-sharma"),
        t("Dravya Guna", "Dr. Vidyawati Hiremath", "Professor & HOD", "Dr. Vidyawati Hiremath.jpg", "dr-vidyavati-v-hiremath"),
        // As printed in the directory: see the note at the top about this entry and the next.
        t("Dravya Guna", "Dr. Ravi Kaushik", "Associate Professor", "Dr. Elleri Anup Kumar (Dravyaguna).jpeg", "dr-elleri-anup-kumar"),
        t("Dravya Guna", "Dr. Ravi Kaushik", "Assistant Professor", "Dr. Ravi Kaushik.jpg", "dr-ravi-kaushik"),
        t("Rasashastra & Bhaisajya Kalpana", "Dr. Chithra G Nair", "Professor & HOD", "Dr-Chithra-G-Nair-Rasashastra.webp", "dr-chithra-g-nair"),
        t("Rasashastra & Bhaisajya Kalpana", "Dr. Vikash Sharma", "Associate Professor", "Dr. Vikash Sharma.jpg", "dr-vikash-sharma"),
        t("Rasashastra & Bhaisajya Kalpana", "Dr. Remya Rajan", "Assistant Professor", "remya-rajan.webp", "dr-remya-rajan"),
        t("Roga Nidan", "Dr. Satish Garg", "Professor", "Dr. Satish Garg.jpg", "dr-satish-garg"),
        t("Roga Nidan", "Dr. Swati Sharma", "Associate Professor", "Dr. Swati.jpg", "dr-swati-sharma"),
        t("Roga Nidan", "Dr. Renu Yadav", "Assistant Professor", "Dr. Renu Yadav (Rog Nidan).jpg", "dr-renu-yadav"),
        t("Agada Tantra", "Dr. Ashish Mishra", "Professor & HOD", "Dr-Ashish-Mishra-Agada-Tantra.webp", "dr-ashish-mishra"),
        t("Agada Tantra", "Dr. Anjali Sanjeev", "Assistant Professor", "Dr. Anjali Sanjeev.jpeg", "dr-anjali-sanjeev"),
        t("Kaumarbhritya", "Dr. Hemalatha N Potti", "Professor and Head", "Hemalatha.webp", "dr-hemalatha-n-potti"),
        t("Kaumarbhritya", "Dr. Monica Dhiman", "Assistant Professor", "Dr-Monica-Dhiman.webp", "dr-monica-dhiman"),
        t("Kaumarbhritya", "Dr. Sonam Malik", "Assistant Professor", "Dr. Sonam Malik (Kaumarbhritya).jpeg", "dr-sonam-malik"),
        t("Kaumarbhritya", "Dr. Krishna Sharma", "Assistant Professor", "Dr. Krishna Sharma.jpeg", "dr-krishna-sharma"),
        t("Prasuti Tantra & Stree Roga", "Dr. Jyoti Kumbar", "Professor & HOD", "Dr-Jyoti-Kumbar.webp", "Dr-jyoti-kumbar"),
        t("Prasuti Tantra & Stree Roga", "Dr. Himani Gupta", "Associate Professor", "Dr-Himani-Gupta-Prasuti-Tantra.webp", "dr-himani-gupta"),
        t("Prasuti Tantra & Stree Roga", "Dr. Seema Yadav", "Assistant Professor", "Dr-Seema-Yadav-Prasuti-Tantra.webp", "dr-seema-yadav"),
        t("Prasuti Tantra & Stree Roga", "Dr. Kanchan", "Assistant Professor", "Dr. kanchan-dept-prasuti.jfif", "dr-kanchan"),
        t("Swastha Vritta", "Dr. Bharat Vats", "Professor & HOD", "Dr. Bharat.jpg", "dr-bharat-vats"),
        t("Swastha Vritta", "Dr. Akshatha Rao K I", "Assistant Professor", "Dr. Akshatha.jpg", "dr-akshatha-rao-k-l"),
        t("Swastha Vritta", "Dr. Krishma", "Assistant Professor", "Dr. Karishma.jpeg", "Dr-krishma"),
        t("Kayachikitsa", "Dr. Rekha Phull", "Professor & HOD", "Dr. Rekha Phull.jpg", "prof-dr-rekha-phull"),
        t("Kayachikitsa", "Dr. Deepika Yadav", "Professor", "Dr-Deepika-Yadav-Kayachikitsa.webp", "Dr-deepika-yadav"),
        t("Kayachikitsa", "Dr. Parveen Kumar", "Associate Professor", "Dr-Parveen-Kumar-Kayachikitsa.webp", "dr-parveen-kumar"),
        t("Kayachikitsa", "Dr. Lokesh Kumar", "Associate Professor", "Dr. Lokesh.jpg", "dr-lokesh-kumar"),
        t("Kayachikitsa", "Dr. Sunidhi Kaundal", "Assistant Professor", "Dr. Sunidhi Kaundal.jpg", "dr-sunidhi-kaundal"),
        t("Panchakarma", "Dr. Avinash Chaudhary", "Professor & HOD", "Dr. Avinash.jpg", "dr-avinash-chaudhary"),
        t("Panchakarma", "Rajni Sharma", "Associate Professor", "Dr. Rajani .jpg", "dr-rajani"),
        t("Panchakarma", "Dr. Laveena", "Assistant Professor", "Dr. Laveena (Panchakarma).jpg", "dr-laveena"),
        t("Panchakarma", "Dr. Surbhi", "Assistant Professor", "Dr. Surbhi (Panchakarma).jpg", "dr-surbhi"),
        t("Shalya Tantra", "Dr. Avnish Pathak", "Professor & HOD", "Dr-Avnish-Pathak-Shalya-Tantra.webp", "dr-avnish-pathak"),
        t("Shalya Tantra", "Dr. Supriya Gupta", "Associate Professor", "Dr-Supriya-Shalya-Tantra.webp", "dr-supriya-gupta"),
        t("Shalakya Tantra", "Dr. Siva Kumar Dande", "HOD and Professor", "Dr ShivKUMAR.jpeg", "dr-siva-kumar-dande"),
        t("Shalakya Tantra", "Dr. Poonam Bamola", "Professor", "Dr-Poonam-Bamola-Shalkya-Tantra.webp", "dr-poonam-bamola"),
        t("Shalakya Tantra", "Dr. Divyarani Kathad", "Assistant Professor", "Dr. Divya Rani.jpg", "dr-divyarani-kathad"),
        t("Shalakya Tantra", "Dr. Swati Chauhan", "Assistant Professor", "swati.jpeg", "dr.swati"),
        t("Shalakya Tantra", "Dr. Samhitha Hegde", "Assistant Professor", "samhitha.jpeg", "dr-samhitha-hegde"),
      ],
      links: [{ label: "All teachers by department", href: page("about.html#faculty") }, { label: "Teaching staff, May 2026 (PDF)", href: page("docs/Teaching%20Staff%20AYU0355_09.05.2026.pdf") }],
    },
    {
      // Word for word; the official page gives no batch or post except where the quotation does.
      kind: "cards",
      id: "alumni",
      title: "Hear from our alumni",
      items: [
        { title: "Dr. Chanchal Soni", text: "I am immensely grateful for my enriching educational journey at SGT University, where I pursued my Bachelor's in Ayurveda (BAMS). The dedicated faculty members not only imparted comprehensive knowledge but also instilled in me a deep appreciation for the principles of Ayurveda. SGT University provided a nurturing environment that fostered my academic and personal growth, preparing me for a fulfilling career in the field. I wholeheartedly recommend SGT University for its commitment to excellence in Ayurvedic education." },
        { title: "Dr. Ashu Chaudhry", text: "The most best 4 years of life where the years spend in SGT university. I will cherish these years for the rest of my life. Not just helped me becoming wonderful doctor but also helped in self-grooming and developing good interpersonal skills. They have always guided us and helped me reach where i am today not academics but did overall grooming. Special thanks to Placement cell that have guided me to reach this platform. Huge love and respect to our FIMS department and this beautiful university in nurturing futures of many." },
        { title: "Dr. Mohit Kumar", text: "From the moment I stepped onto campus, the vibrant and inclusive community at FIMS, SGT University embraced me. The diverse student body, passionate faculty, and supportive staff create an environment that fosters not only academic growth but personal development as well. I've had the privilege of forming lifelong friendships and engaging in thought-provoking discussions that have expanded my perspectives." },
        { title: "Dr. Arti", text: "What sets Faculty of Indian Medical System, SGT University apart is the commitment to holistic education. Beyond the classroom, there are countless opportunities for extracurricular involvement, community service, and leadership development. The campus facilities at are state-of-the-art, providing an optimal environment for learning and growth. The library, laboratories, and recreational spaces are equipped with the latest technology, creating an inspiring atmosphere for both academic pursuits and personal relaxation. I can confidently say that SGT University not only provided me with a world-class education but has also shaped me into a well-rounded individual ready to face the challenges of the professional world." },
        { title: "Dr. Manisha Yadav", meta: "2016 batch. Founder, Soham Holistic Ayurveda and Yoga Center", text: "Reflecting on my journey at FIMS, SGT University fills me with immense gratitude. The transformative experience equipped me with knowledge, skills, and compassion essential for a career in Ayurveda.\nThe exemplary faculty fostered academic excellence, while diverse courses, clinical training, and research opportunities provided a well-rounded education beyond textbooks. Ethics and community engagement were emphasized, instilling a deep sense of responsibility.\nMoving forward in my medical career, I carry the values instilled during my time at SGT University. Thank you for providing a platform for growth, learning, and excellence." },
      ],
    },
    {
      kind: "faq",
      id: "faq",
      title: "Questions about BAMS",
      items: [
        { q: "What is the duration of the BAMS course at SGT University?", a: "The BAMS program spans 5.5 years, including 4.5 years of academic study and 1 year of mandatory internship." },
        { q: "What makes SGT University one of the best for BAMS in India?", a: "With modern labs, experienced faculty, Panchakarma centre, international exposure, and a well-balanced curriculum, SGT offers a comprehensive learning environment for aspiring Ayurvedic professionals." },
        { q: "Is the BAMS degree recognized by medical authorities?", a: "Yes. The BAMS program is approved by the National Commission for Indian System of Medicine (NCISM) and adheres to all national education and licensing standards." },
        { q: "What are the career opportunities after BAMS?", a: "Graduates can become Ayurvedic doctors, pursue MD/MS (Ayurveda), work in research, open private clinics, or explore careers in pharmaceuticals, wellness tourism, or teaching." },
        { q: "Does SGT University provide internships and placements for BAMS students?", a: "Yes. The university offers compulsory internships, and its industry tie-ups help students get placements in Ayurvedic hospitals, wellness centres, and research institutes." },
      ],
    },
    {
      // The eight marks under "Our Accreditations, For Indian Medical System (Ayurveda)", in the official order. CCIM was the regulator before NCISM.
      kind: "partners",
      id: "accreditations",
      title: "Our accreditations",
      groups: [{
        title: "For Indian Medical System (Ayurveda)",
        items: [
          { name: "IIRF University Ranking", logo: iirf },
          { name: "University Grants Commission", logo: ugc },
          { name: "Government of Haryana", logo: haryana },
          { name: "Association of Indian Universities", logo: aiu },
          { name: "Central Council of Indian Medicine", logo: ccim },
          { name: "ISO certification", logo: iso },
          { name: "QS I-GAUGE Diamond rating", logo: qs },
          { name: "National Commission for Indian System of Medicine", logo: ncism },
        ],
      }],
      links: [{ label: "All accreditations and rankings", href: live("/about/accreditations-ranking.html") }, { label: "NCISM credentials", href: page("ncism_credentials.html") }],
    },
  ],
  contact: {
    title: "Talk to the School",
    text: "We're here to help you shape the future.",
    email: "admissions@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
  },
  updated: "29 Dec 2026",
  seo: {
    title: "Best Ayurveda College in Gurgaon, Haryana & Delhi NCR",
    description: "Study BAMS at the Faculty of Indian Medical System (Ayurveda), SGT University, Gurugram: 14 departments and a teaching hospital with 18 outpatient specialties and 22 therapies.",
  },
});

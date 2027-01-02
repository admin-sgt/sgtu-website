/**
 * What each programme page says. Keyed by id in data/programmes.ts, which gives the degree, subject and address.
 *
 * Sources, read 29 Dec 2026:
 * - Each programme's page, sgtuniversity.ac.in/fashion/programmes/. Facts unchanged; the text is shortened where it repeats itself.
 * - Scholarship Policy 2026-27, version 1.0, valid from 4 Dec 2025. Design has its own scale in it for bachelor's degrees.
 * - Admission procedure 2026-27 and, for the Ph.D., the Ph.D. Regulations 2022 with their amendment.
 *
 * To confirm with the school:
 * - No semester-wise syllabus is published for any design degree, so none is shown.
 * - The live site lists no subjects for Animation and VFX, the M.Des. in Furniture and Interior Design or the MBA. Theirs are the
 *   areas their own overview, outcomes and questions name.
 * - The master's degrees ask for 55% as on their own official pages.
 */
import { words, wordsOfEach } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import type { FaqBlock, Photo } from "@/data/schools/types";
import { formFor, type FormId } from "@/components/design/forms";
import { programmes } from "@/data/programmes-live";
import { article } from "./articles";
import { room } from "./rooms";
import hero from "@/media/schools/design/hero-fitting.jpg";
import patternCutting from "@/media/schools/design/pattern-cutting.jpg";
import textileWork from "@/media/schools/design/textile-work.jpg";
import merchandising from "@/media/schools/design/lab-visual-merchandising.jpg";

type Named = { term: string; text: string };
type Work = { title: string; text: string; photo: ImageMetadata; href: string; label: string };
type Page = {
  name: string; overview: string; length: string; fee: string; feePer: string; year: string; total?: string;
  /** The top picture: a photograph, or the subject's piece at two stages of its making. */
  top: { photo: Photo; sketch?: boolean; at?: string } | { from: "drawn" | "model" };
  studyTitle: string; study: string; subjects: string[]; tools?: string[];
  outcomes: string[]; work: Work[];
  entry: string; apply: string[]; lateral?: boolean;
  scale: "bachelor" | "master" | "phd";
  careers: string[]; graduates?: string[]; faq: FaqBlock["items"];
  stages?: Named[]; steps?: Named[];
};

const event = (slug: string, title: string, text: string): Work => {
  const a = article(slug);
  return { title, text, photo: a.photo!, href: a.href, label: "Read the story" };
};
const lab = (name: string, text: string): Work => ({ title: name, text, photo: room(name).photo, href: "/fashion/labs", label: "See the labs" });

const bachelor = { length: "4 years, 8 semesters", fee: "₹90,000", feePer: "a semester", year: "₹1,80,000", total: "₹7,20,000", scale: "bachelor" as const, lateral: true, entry: "10+2, any stream, 50%", apply: ["10+2 completed, in any stream", "50% in aggregate", "English as one of the main subjects"] };

const pages: Record<string, Page> = wordsOfEach<Page>("design/programmes", {
  "fashion-b-des-bachelor-in-design": {
    ...bachelor,
    name: "Bachelor of Design (Hons.) in Fashion Design",
    overview: "Four years in both the creative and the technical side of fashion: illustration, textile science, pattern making, garment construction, fashion history and business, with projects, industrial training and internships.",
    top: { photo: { src: hero, alt: "Two design students measuring and fitting a white dress on a stand" }, sketch: true, at: "72% 40%" },
    studyTitle: "From the first sketch to the finished garment",
    study: "The course also covers fashion communication, sustainability and photography.",
    subjects: ["Apparel Design and Construction", "Fashion Illustration and Styling", "Design Fundamentals and Principles", "Fabric Science and Technology", "Pattern Making and Garment Construction", "Fashion Marketing and Merchandising", "Textile Science and Technology", "Computer-Aided Design (CAD) and Fashion Technology"],
    outcomes: ["Demonstrate strong foundational and advanced skills in design thinking, sketching, draping and garment construction.", "Create industry-ready fashion collections by integrating research, creativity and technical expertise.", "Apply sustainable practices and eco-conscious materials in design and production.", "Use digital tools and CAD software for garment and textile development."],
    work: [
      event("paridhanam-2026-annual-fashion-show", "Your own collection on the runway", "Final-year students showed original collections at Paridhanam 2026, the annual fashion show."),
      event("workshop-on-advanced-draping", "Cloth, straight on the stand", "A workshop on advanced draping with Mr. Julferkar Ali Bhutto, from basic folds to experimental shapes."),
      lab("Garment Construction Lab", "Industrial sewing machines for cutting, stitching and finishing."),
    ],
    careers: ["Fashion Designer", "Fashion Stylist", "Textile Designer", "Fashion Merchandiser", "Fashion Marketing Manager", "Fashion Buyer", "Visual Merchandiser", "Fashion Journalist", "Fashion Entrepreneur", "Fashion Consultant", "Garment Pattern Maker", "Quality Control Manager"],
    graduates: ["Sweety", "Kirti Bhardwaj", "Tanya", "Pratibha"],
    faq: [
      { q: "What is the eligibility for admission?", a: "10+2 (any stream) with a minimum of 50% marks and English as a core subject. Lateral entry options are available for diploma holders in relevant fields." },
      { q: "Is a background in arts or fashion required?", a: "No. Students from any stream with a creative mindset are encouraged to apply. However, a background in design, arts, or media may provide a head start." },
      { q: "What kind of internships can I expect?", a: "Students intern with reputed fashion designers, export houses, apparel manufacturers, e-commerce brands, and fashion labels for hands-on experience." },
      { q: "Are scholarships available?", a: "Yes, up to 100% scholarships are offered based on merit (academic scores, CUET performance, and sports achievements)." },
      { q: "Does the university host fashion shows or exhibitions?", a: "Yes, annual fashion shows, exhibitions, and industry-student collaborations are a key part of the curriculum." },
    ],
  },
  "fashion-b-des-communication-design": {
    ...bachelor,
    name: "Bachelor of Design (Hons.) in Communication Design",
    overview: "Four years of visual communication that join creativity with technology: graphic design, digital media, branding and UI/UX design, with hands-on projects that build a professional portfolio.",
    top: { from: "drawn" },
    studyTitle: "Ideas people can see, read and use",
    study: "You learn to conceptualise, create and put to work visual communication across many platforms.",
    subjects: ["User Experience Design (UX Design)", "User Interface Design (UI Design)", "Visual Communication", "Design Thinking and Problem-Solving", "Digital Illustration", "Information Design", "Package Design", "Interactive Media Design", "Advertising Design", "Editorial Design", "Design Research Methods", "Professional Practice and Ethics"],
    tools: ["Photoshop", "Illustrator", "InDesign", "After Effects", "Figma"],
    outcomes: ["Apply design thinking and visual storytelling to real-world challenges.", "Create compelling communication strategies across print, digital and multimedia platforms.", "Develop professional portfolios showcasing a range of design skills.", "Use industry-standard design software and tools effectively."],
    work: [
      event("design-portfolio-management-val-palmer-ual", "A portfolio that tells your story", "Ms. Val Palmer of Central Saint Martins, University of the Arts London, on showing the process as well as the result."),
      event("2-day-photography-workshop-at-sgt-university", "Light, angles and composition", "Two days with photographer Ms. Deeksha Bansal, from the exposure triangle to shoots around campus."),
      lab("CAD Lab", "Digital drawing, pattern and 3D modelling software."),
    ],
    careers: ["Graphic Designer", "Web Designer", "Multimedia Artist", "Art Director", "Communications Designer", "Interaction Designer", "Service Designer", "Creative Director", "Advertising Manager", "Visual Designer"],
    faq: [
      { q: "What is Communication Design?", a: "Communication Design is the practice of crafting visual content to convey messages and ideas. It includes graphic design, digital media, branding, advertising, and more." },
      { q: "What software will I learn during this program?", a: "Students will learn industry-standard tools such as Adobe Creative Suite (Photoshop, Illustrator, InDesign, After Effects), Figma, and more." },
      { q: "Are internships part of the curriculum?", a: "Yes, students are encouraged and supported in securing internships in their final semesters to gain hands-on industry experience." },
      { q: "What are the eligibility criteria for admission?", a: "10+2 in any stream with English as a subject and a minimum of 50% marks. Lateral entry options are also available for diploma holders and students with prior relevant study." },
      { q: "What kind of portfolio will I graduate with?", a: "By graduation, students will have a strong, industry-ready portfolio showcasing their work in areas like branding, digital design, editorial layouts, UX/UI, and more." },
    ],
  },
  "fashion-b-des-furniture-and-interior-design": {
    ...bachelor,
    name: "Bachelor of Design (Hons.) in Furniture and Interior Design",
    overview: "Four years of balancing form and function in homes, workplaces and public spaces: design principles, colour theory, materials science, manufacturing processes and sustainable practice.",
    top: { from: "drawn" },
    studyTitle: "The room, and everything that stands in it",
    study: "Hands-on projects, industry collaborations and design software build the skills to transform a space.",
    subjects: ["Design theory and methodology", "Furniture design and construction", "Interior space planning", "Colour theory and application", "Technical drawing and documentation", "Digital rendering and visualisation", "Furniture and interior styling", "Exhibition and set design", "Residential and commercial interior design", "Furniture production and manufacturing", "Design business and entrepreneurship", "Portfolio development"],
    tools: ["AutoCAD", "SketchUp", "Rhino", "Adobe Creative Suite", "V-Ray", "Lumion"],
    outcomes: ["Design and execute interior and furniture solutions that balance aesthetics and functionality.", "Create sustainable and user-centric spaces using advanced design tools and techniques.", "Master materials, ergonomics, construction and design documentation.", "Use digital software for 3D modelling, rendering and technical drawings."],
    work: [
      event("workshop-elements-principles-design-fashion-interior", "Line, shape, colour, space", "Architect Swati Sharma’s workshop on the elements and principles of design, for fashion and interior students."),
      event("mou-signing-with-wall-art-pvt-ltd", "A partner in the industry", "An agreement with Wall Art Pvt. Ltd. for workshops, internships and live projects."),
      lab("CAD Lab", "Digital drawing, pattern and 3D modelling software."),
    ],
    careers: ["Furniture Designer", "Interior Designer", "Product Designer", "Set Designer", "Visual Merchandiser", "Exhibition Designer", "Kitchen Designer", "Lighting Designer", "Architectural Technologist", "Production Designer", "Healthcare Designer", "Corporate Designer", "Interior Decorator", "Bathroom Designer", "Universal Designer", "Sustainable Designer", "Industrial Designer"],
    graduates: ["Mahima"],
    faq: [
      { q: "What career options are available after completing BDes in Furniture and Interior Design?", a: "Graduates can work as Furniture Designers, Interior Designers, Space Planners, Product Designers, Set/Exhibition Designers, or even start their own design consultancy." },
      { q: "Is this course suitable for students without a design background?", a: "Yes, the program starts with design fundamentals and gradually progresses to advanced topics, making it accessible for beginners with a passion for creativity and spatial design." },
      { q: "What kind of software and tools will I learn during the course?", a: "Students are trained in tools like AutoCAD, SketchUp, Rhino, Adobe Creative Suite, and 3D rendering software like V-Ray and Lumion." },
      { q: "How does SGT University support student placements?", a: "The university partners with reputed interior design studios and architecture firms, providing internship opportunities and career placement support through its Corporate Resource Centre (CRC)." },
      { q: "What makes this program stand out from others in India?", a: "SGT’s emphasis on real-world learning, sustainability, entrepreneurship, and its modern infrastructure make it one of the top choices for BDes in Furniture and Interior Design." },
    ],
  },
  "fashion-b-des-product-design": {
    ...bachelor,
    name: "Bachelor of Design (Hons.) in Product Design",
    overview: "Four years that blend creativity, technology and business, and lead to industrial design, consumer product development and innovation.",
    top: { from: "drawn" },
    studyTitle: "Things made to be held, used and kept",
    study: "Live projects, internships, industry talks and mentoring by professionals are part of the course.",
    subjects: ["Design Fundamentals", "Digital Design Tools", "Product Sketching and Rendering", "Computer-Aided Design (CAD)", "Design Research Methods", "Product Engineering and Mechanics", "Design for Manufacturing", "Interaction Design"],
    outcomes: ["Master the design process from ideation to prototyping and production.", "Use digital and analog tools for 2D and 3D product visualization.", "Apply human-centered design principles in real-world projects."],
    work: [
      lab("Lifestyle Products Lab", "Where accessories and lifestyle products are made."),
      event("workshop-on-hand-pottery", "Shape it by hand", "A clay workshop with Ms. Shalini Tyagi, from first form to pattern and texture."),
      event("lines-to-life-beginners-sketching-journey", "See it, then draw it", "Artist Subrata De on linework, observation, proportion and expression."),
    ],
    careers: ["Product Designer", "UX/UI Designer", "Industrial Designer", "Design Consultant", "Project Design Analyst", "Advertising Director", "CAD Technician", "Exhibition Designer", "Furniture Designer", "Interior and Spatial Designer"],
    faq: [
      { q: "What is the duration of the product design course at SGT University?", a: "It is a 4-year full-time undergraduate program (8 semesters)." },
      { q: "Who is eligible to apply?", a: "Students who have completed 10+2 with at least 50% marks and have studied English. Lateral entry is available for diploma holders in design or related fields." },
      { q: "Are there scholarships available?", a: "Yes, students can avail up to 100% merit-based scholarships based on 10+2 marks, CUET scores, or sports achievements." },
      { q: "What facilities are available for product design students?", a: "State-of-the-art design studios, prototyping labs, CAD/CAM labs, digital fabrication tools, and library resources." },
      { q: "Is industry exposure part of the curriculum?", a: "Yes, the course includes live projects, internships, industry talks, and mentorship from professionals." },
    ],
  },
  "fashion-b-des-animation-and-vfx-design": {
    ...bachelor,
    name: "Bachelor of Design (Hons.) in Animation and VFX Design",
    overview: "Four years of creative and technical training for animated films, television, video games and visual effects.",
    top: { from: "drawn" },
    studyTitle: "Frame by frame, until it lives",
    study: "A strong foundation in both animation and VFX, with electives and project choices that let you lean towards one.",
    subjects: ["2D and 3D animation", "VFX for film and media", "Character and environment design", "Motion sequences", "Visual storytelling and cinematic language", "Editing and compositing"],
    tools: ["After Effects", "Maya", "Blender", "Nuke"],
    outcomes: ["Create compelling animations using 2D and 3D tools.", "Apply advanced VFX techniques for film and media production.", "Design believable characters, environments and motion sequences.", "Understand visual storytelling and cinematic language.", "Execute industry-level post-production processes, including editing and compositing."],
    work: [
      lab("Animation, Video & Gaming Lab", "Workstations for animation, video, gaming and comics."),
      event("lines-to-life-beginners-sketching-journey", "It starts with a line", "Artist Subrata De on linework, observation, proportion and expression."),
      event("5-day-photography-workshop", "Five days behind the camera", "Mr. C.M. Gupta on cameras, lenses, lighting, framing and depth."),
    ],
    careers: ["Animator", "VFX Artist", "Compositing Artist", "Rotoscoping Artist", "Motion Graphics Designer", "FX Technical Director", "Storyboard Artist", "Character Designer", "Lighting Artist", "Texture Artist", "Rigging Artist", "Matte Painter", "Concept Artist", "Layout Artist", "Simulation Artist", "Virtual Reality Designer"],
    faq: [
      { q: "Do I need a background in drawing to apply for animation and VFX design?", a: "A background in drawing or art is helpful but not mandatory. Passion, creativity, and a willingness to learn are key." },
      { q: "Will I get hands-on experience with industry tools?", a: "Yes. Students are trained on software like Adobe After Effects, Autodesk Maya, Blender, Nuke, and more." },
      { q: "What kind of internships can I expect?", a: "SGT University partners with animation studios, post-production houses, and gaming companies for internships and live projects." },
      { q: "Can I specialize in either animation or VFX?", a: "The program provides a strong foundation in both, with electives and project choices allowing partial specialization." },
      { q: "What are the career support services?", a: "Dedicated placement support, industry mentors, portfolio reviews, and soft skill training are provided." },
    ],
  },
  "fashion-m-des-master-in-design": {
    name: "Master of Design in Fashion Design",
    overview: "Two years of advanced design methods and tools that reach beyond fashion into graphic, interior, product and industrial design, with live projects, internships and workshops.",
    length: "2 years, 4 semesters", fee: "₹75,000", feePer: "a semester", year: "₹1,50,000", total: "₹3,00,000", scale: "master",
    top: { photo: { src: patternCutting, alt: "A teacher and three students working on paper patterns" }, at: "40% 50%" },
    studyTitle: "Research it, prototype it, lead it",
    study: "There is exposure to graphic, interior, product and industrial design, and a chance to specialise in the later semesters.",
    subjects: ["Design Research Methodologies", "Design Prototyping Techniques", "Design Management Principles"],
    outcomes: ["Conduct user research and apply human-centered design strategies.", "Develop and test prototypes using modern tools and techniques.", "Integrate aesthetic, functional and sustainable elements into design outcomes.", "Lead design projects with professionalism, creativity and innovation."],
    work: [
      event("colors-of-nature-natural-dyeing-project-synergy-2026", "Colour out of flowers and leaves", "A natural dyeing project by design students, recognised at the university’s Synergy 2026 fest."),
      event("draping-workshop-ritu-singh", "Two days of draping", "Senior draping designer Ritu Singh on bodice, sleeve, bias and sculptural draping."),
      lab("Design for Life", "The school's in-house brand, with live projects for students."),
    ],
    entry: "A related bachelor’s degree, 55%",
    apply: ["A bachelor’s degree in Fashion Design, Textile, Craft, Interior Design, Communication Design, Art, Fine Art, Mass Communication, Fashion Merchandising or any other related field", "55% in aggregate", "English as one of the main subjects"],
    careers: ["Product Designer", "Design Manager", "Interior Designer", "Industrial Designer", "Fashion Designer", "User Experience Designer", "Automotive Designer", "Graphic Designer", "Art Director", "Game Designer", "Multimedia Designer"],
    faq: [
      { q: "What is the duration of the M.Des (Fashion Design) program at SGT University?", a: "The program is a full-time, 2-year postgraduate course divided into four semesters." },
      { q: "Who can apply for the M.Des (Fashion Design) program?", a: "Graduates with a Bachelor's degree in Design (B.Des), Architecture (B.Arch), Fine Arts, or equivalent qualifications are eligible to apply." },
      { q: "What specializations are offered under M.Des (Fashion Design) at SGT University?", a: "The program offers exposure to graphic design, interior design, product design, and industrial design, with opportunities to specialize in the later semesters." },
      { q: "Are there any internship opportunities during the course?", a: "Yes, students are encouraged to undertake internships with design firms, startups, and organizations during their program to gain practical industry experience." },
      { q: "What career opportunities are available after completing the M.Des (Fashion Design) program?", a: "Graduates can pursue careers as UI/UX designers, product designers, interior designers, industrial designers, creative directors, or design strategists, or even launch their own design ventures." },
    ],
  },
  "fashion-m-des-furniture-and-interior-design": {
    name: "Master of Design in Furniture and Interior Design",
    overview: "Two years on interiors and furniture systems that weigh aesthetics, function, sustainability and technology together, through studio practice, industry collaborations and research-led projects.",
    length: "2 years, 4 semesters", fee: "₹75,000", feePer: "a semester", year: "₹1,50,000", total: "₹3,00,000", scale: "master",
    top: { from: "model" },
    studyTitle: "Materials, people and the space between",
    study: "Bridge courses and foundation modules help graduates of other fields adapt to the design curriculum.",
    subjects: ["Material exploration", "Ergonomic design", "Digital design tools", "Sustainable design", "Studio practice", "Research-led projects"],
    tools: ["AutoCAD", "SketchUp", "3ds Max", "Lumion", "Adobe Suite"],
    outcomes: ["Apply creative and sustainable design solutions in furniture and interior spaces.", "Utilize digital tools and material knowledge for innovative design development.", "Demonstrate effective visual communication and presentation skills.", "Exhibit research, critical thinking and professional competencies in design practice."],
    work: [
      event("mou-signing-with-wall-art-pvt-ltd", "A partner in the industry", "An agreement with Wall Art Pvt. Ltd. for workshops, internships, live projects and joint research."),
      event("workshop-elements-principles-design-fashion-interior", "Line, shape, colour, space", "Architect Swati Sharma’s workshop on the elements and principles of design, for fashion and interior students."),
      lab("CAD Lab", "Digital drawing, pattern and 3D modelling software."),
    ],
    entry: "A related bachelor’s degree, 55%",
    apply: ["A bachelor’s degree in Fashion Design, Textile, Craft, Interior, Communication Design, Art, Fine Art, Mass Communication, Fashion Merchandising or a related equivalent", "55% marks"],
    careers: ["Interior Designer", "Furniture Designer", "Product Designer", "Design Consultant", "Exhibition and Spatial Designer", "Sustainable Design Specialist", "3D Visualizer / CAD Expert", "Design Researcher / Academician", "Furniture Manufacturing and Production Manager", "Entrepreneur in Interior and Furniture Design"],
    faq: [
      { q: "What career opportunities are available after completing the M.Des in Furniture and Interior Design?", a: "Graduates can work as interior designers, furniture designers, design consultants, product designers, or pursue research and teaching roles in design institutions." },
      { q: "Is this program suitable for students without a design background?", a: "Yes, candidates from architecture, engineering, fine arts, or related fields with a keen interest in design can apply. Bridge courses and foundation modules help them adapt to the design curriculum." },
      { q: "What kind of software and tools will I learn during the course?", a: "Students gain proficiency in industry-relevant tools such as AutoCAD, SketchUp, 3ds Max and rendering software like Lumion and Adobe Suite for visualization and presentation." },
      { q: "How does SGT University support placements for M.Des students?", a: "The University offers dedicated placement assistance through industry collaborations, internships, live projects, and portfolio development workshops." },
      { q: "What makes this M.Des program unique at SGT University?", a: "The program stands out for its focus on sustainability, hands-on learning, material innovation, and strong industry connect that bridges academics with real-world practice." },
    ],
  },
  "fashion-mba-in-fashion-management": {
    name: "Master of Fashion Management",
    overview: "Two years of management for the global fashion industry, from marketing, retail and branding to visual merchandising and supply chains, with a strong focus on innovation, entrepreneurship and sustainability.",
    length: "2 years, 4 semesters", fee: "₹90,000", feePer: "a semester", year: "₹1,80,000", total: "₹3,60,000", scale: "master",
    top: { photo: { src: merchandising, alt: "The Visual Merchandising Lab, with dressed mannequins and garments on display" }, at: "50% 50%" },
    studyTitle: "The business behind the clothes",
    study: "Internships and live industry projects are integral to the course.",
    subjects: ["Core management principles", "Fashion marketing", "Retail management", "Branding", "Visual merchandising", "Supply chain operations"],
    outcomes: ["Develop business strategies tailored to fashion and lifestyle industries.", "Analyze fashion markets and consumer trends to support brand growth.", "Manage product lifecycle, from design to retail.", "Apply modern marketing techniques in digital and offline platforms."],
    work: [
      event("visit-to-bharat-tex-2025", "Out at the trade shows", "Students at Bharat Tex 2025, among the makers and buyers of the textile industry."),
      event("session-on-human-resource-management-by-hr-team", "People, as well as product", "MBA students on hiring, retention and managing creative talent, with the university’s HR department."),
      lab("Entrepreneur Lab", "Space for students to produce work of their own."),
    ],
    entry: "Any bachelor’s degree, 55%",
    apply: ["A bachelor’s degree in any discipline", "55% in aggregate", "English as one of the main subjects"],
    careers: ["Fashion Product Manager", "Fashion Market Manager", "Fashion Business Advisor", "Chief Merchandise Officer", "Retail Manager", "Brand Manager", "Apparel Merchandiser", "Design Manager", "Fashion Coordinator", "Technical Designer", "Fabric Designer", "Costume Designer", "Fashion Marketing Manager", "E-commerce Manager", "Supply Chain Manager", "Fashion Consultant", "Visual Merchandiser"],
    graduates: ["Sanjivani Soni", "Vaani Walecha", "Sameeksha"],
    faq: [
      { q: "Is a background in fashion necessary to apply for this MBA program?", a: "No. Applicants from any discipline with a passion for fashion management are welcome." },
      { q: "Are internships a part of the curriculum?", a: "Yes. Internships and live industry projects are integral to the learning experience." },
      { q: "What are the job prospects after completing the program?", a: "Graduates can pursue diverse roles in fashion marketing, retail, merchandising, e-commerce, brand management, and consultancy." },
      { q: "Can I start my own fashion label or brand after this MBA?", a: "Absolutely. The program encourages entrepreneurial ventures and equips students with tools to launch their own brand." },
      { q: "Is there a placement cell to assist students with job opportunities?", a: "Yes, the university offers placement support through strong industry connections and career services." },
    ],
  },
  "fashion-phd-in-fashion-design": {
    name: "Doctor of Philosophy in Fashion Design",
    overview: "Independent research in design, management and technology, on the challenges facing the fashion industry and the sectors around it.",
    length: "At least 3 years, full-time or part-time", fee: "₹1,50,000", feePer: "a year", year: "₹1,50,000", scale: "phd",
    top: { photo: { src: textileWork, alt: "Four students working on lengths of fabric, with dressed mannequins behind them" }, at: "45% 50%" },
    studyTitle: "Fields you can research",
    study: "The programme typically takes three to six years, depending on the research and the thesis.",
    subjects: ["Fashion theory and history", "Textile innovation", "Sustainable fashion practices", "Fashion communication", "Apparel design and technology", "Craft and cultural studies", "Consumer behaviour", "Fashion forecasting", "Digital fashion", "Design, art and society"],
    outcomes: ["Develop original research that contributes new knowledge to the field of fashion.", "Apply advanced design theories, technological tools and management principles to fashion research.", "Solve industry-relevant problems with critical thinking and innovation.", "Pursue careers in academia, R&D, high-level design consulting and fashion innovation leadership."],
    work: [
      event("a-workshop-on-intellectual-property-rights-ipr", "Protect what you find", "The Indian Patent Office on patents, trademarks, copyright and industrial designs."),
      event("fod-students-visit-nitra", "Inside a textile research centre", "Students at NITRA, Ghaziabad, for a close look at textile testing and research."),
      event("threads-of-innovation-reimagining-indias-handloom-heritage", "Craft, still at work", "Handloom weaving shown by expert Mr. Praveen Tiwari on National Handloom Day."),
    ],
    entry: "A relevant master’s degree, 55%",
    apply: ["A postgraduate degree in the relevant area of design, management or technology", "55% in aggregate", "If the master’s degree is not relevant to the research, at least 10 years of teaching or working in that area", "English as one of the main subjects"],
    careers: ["Fashion Researcher", "Fashion Educator", "Design Consultant", "Fashion Trend Analyst", "Creative Director", "Brand Strategist", "Fashion Marketing Specialist", "Textile Researcher", "Fashion Policy Advisor", "Sustainable Fashion Advocate"],
    steps: [
      { term: "Apply", text: "Applications close on the second Saturday of July for one batch and of December for the other." },
      { term: "Entrance test", text: "70 multiple-choice questions, half on your subject and half on research methodology. You need 50% to be called for interview. NET, JRF, SLET and M.Phil. holders are exempt." },
      { term: "Interview", text: "Present your research interest to the Research Advisory Committee. The test counts for 70% of the merit list and the interview for 30%." },
      { term: "Counselling", text: "Bring original marksheets, degrees and certificates, and a no-objection certificate if you are employed." },
    ],
    stages: [
      { term: "Course work", text: "At least one semester, 12 credits: research methodology and publication ethics, statistics and computing, and a subject paper." },
      { term: "A plan and a supervisor", text: "Submit your research plan within a month of finishing. The committee confirms your supervisor." },
      { term: "Research", text: "A progress report every six months, and training in teaching." },
      { term: "Pre-Ph.D. seminar", text: "Present the finished work, and correct the thesis in the light of what you hear." },
      { term: "Thesis and viva", text: "Your supervisor and at least two outside examiners read the thesis. You then defend it in public." },
    ],
    faq: [
      { q: "What is the duration of the PhD in Fashion Designing program?", a: "The program typically takes 3 to 6 years, depending on the research progress and completion of the thesis." },
      { q: "What are the eligibility criteria?", a: "Candidates must have a Master’s degree in Fashion Design or a related field with at least 55% marks. A valid entrance test and interview are also required." },
      { q: "Can I pursue this PhD part-time?", a: "Yes, SGT University offers both full-time and part-time PhD options, especially suited for working professionals." },
      { q: "What research areas can I choose from?", a: "Scholars can explore topics like sustainable fashion, digital fashion technology, fashion marketing, apparel innovation, textile science, and fashion forecasting." },
      { q: "Is there any financial support or scholarship?", a: "Yes, meritorious students may be eligible for scholarships, research grants, or teaching assistantships depending on availability and academic merit." },
    ],
  },
}, (_, id) => id, (p) => p.name);

const steps: Named[] = words("design/programmes/all", "All programmes: how to apply, scholarships", [
  { term: "Register", text: "Fill in the form on the admission portal, or at the admission cell on campus, and pay the ₹1,500 registration fee." },
  { term: "Interview", text: "A personal interview, over Zoom if you applied online or at the university if you applied in person." },
  { term: "Provisional admission", text: "If you are eligible, you get an offer. Pay the acceptance fee by the date in the offer letter." },
  { term: "Documents", text: "Bring original marksheets, degrees and certificates for verification." },
]);

export type Scale = { by: string; slabs: { marks: string; waiver: number }[]; note: string; others?: Named[] };
const once = [
  { term: "50%", text: "National-level achievement in sport, music, dance, theatre or the arts" },
  { term: "35%", text: "One of two siblings studying at SGT" },
  { term: "25%", text: "State-level achievement in sport or the arts" },
  { term: "25%", text: "In each later year, for 75% marks, every subject passed first time and 80% attendance" },
  { term: "5%", text: "Women, and children of defence and paramilitary personnel" },
  { term: "5%", text: "Every year, for students from north-eastern, southern and specified hill states" },
];
const limits = "It applies to tuition only, and it is reviewed every semester.";
export const scales: Record<Page["scale"], Scale> = words("design/programmes/all", "All programmes: how to apply, scholarships", {
  bachelor: {
    by: "Your Class 12 or CUET marks",
    slabs: [{ marks: "90% and above", waiver: 100 }, { marks: "75 to 89.99%", waiver: 50 }, { marks: "60 to 74.99%", waiver: 25 }],
    note: `The waiver is a total for the course: half of it in the first year, 20% in the second and 15% in each of the last two. ${limits}`,
    others: once,
  },
  master: {
    by: "Your marks in the qualifying degree",
    slabs: [{ marks: "90% and above", waiver: 100 }, { marks: "80 to 89.99%", waiver: 50 }, { marks: "70 to 79.99%", waiver: 25 }],
    note: `The waiver is a total for the course, half in each year. ${limits}`,
    others: [{ term: "+5%", text: "SGT’s own graduates, on top of the 50% and 25% waivers" }, { term: "20%", text: "SGT’s own graduates with 60 to 70%" }, ...once],
  },
  phd: {
    by: "Under the Ph.D. regulations",
    slabs: [{ marks: "Staff of SGT University", waiver: 50 }, { marks: "Bachelor’s and master’s degrees both from SGT", waiver: 25 }, { marks: "Master’s degree from SGT", waiver: 20 }],
    note: "The scholarship policy sets no merit waivers for the Ph.D. Ask admissions what is open this year.",
  },
});

export const programmePages = programmes.filter((p) => pages[p.id]).map((p) => {
  const page = pages[p.id], slug = p.href.split("/").pop()!.replace(/\.html$/, "");
  return { ...page, id: p.id, slug, href: `/fashion/programmes/${slug}`, degree: p.degree, subject: p.subject, level: p.level, form: formFor(p.subject) as FormId, steps: page.steps ?? steps, scholarship: scales[page.scale] };
});
export type Programme = (typeof programmePages)[number];

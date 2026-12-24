import { img } from "@/lib/media";
import type { Person, Testimonial } from "./types";

/** "Distinguished Personalities" and advisors, as introduced on the current homepage. */
export const distinguished: Person[] = [
  {
    name: "Prof. Najeeb Jung",
    title: "Former Lieutenant Governor of Delhi",
    bio: "Former Lt. Governor of Delhi and Vice-Chancellor of Jamia Millia Islamia University. He has served at the Asian Development Bank, driven energy research across Asia, and translated Mirza Ghalib.",
    image: img("/media/people/najeeb-jung.png", "Prof. Najeeb Jung"),
  },
  {
    name: "Sh. Indu Bhushan",
    title: "Former CEO, Ayushman Bharat",
    bio: "Former bureaucrat and economist who served as the first CEO of Ayushman Bharat, after senior positions at the World Bank and the Asian Development Bank.",
    image: img("/media/people/indu-bhushan.png", "Sh. Indu Bhushan"),
  },
  {
    name: "Ms. Sandhya Vasudevan",
    title: "Member of the Board",
    bio: "Independent director, mentor and scale-up ecosystem partner; a senior global executive in financial services with boards including Electronica Finance Limited and TTK Prestige.",
    image: img("/media/people/sandhya-vasudevan.png", "Ms. Sandhya Vasudevan"),
  },
  {
    name: "Sh. Rajat M. Nag",
    title: "Member of the Board",
    bio: "Development professional and former Managing Director-General of the Asian Development Bank, educated at IIT and the London School of Economics.",
    image: img("/media/people/rajat-m-nag.png", "Sh. Rajat M. Nag"),
  },
  {
    name: "Prof. Mohammad Sami",
    title: "Director, CCSP",
    bio: "Theoretical physicist and cosmologist known for his work on dark energy; recipient of the President of India Visitor's Award for research in cosmology and astrophysics (2015).",
    image: img("/media/people/mohammad-sami.png", "Prof. Mohammad Sami"),
  },
  {
    name: "Prof. (Dr.) Y.K. Gupta",
    title: "Advisor, SGT University",
    bio: "Pharmacologist with over four decades in medical education, formerly at AIIMS New Delhi, IITR Lucknow and PvPI; President of AIIMS Kalyani.",
    image: img("/media/people/yk-gupta.png", "Prof. (Dr.) Y.K. Gupta"),
  },
  {
    name: "Prof. Dr. Bulbul Sood",
    title: "Advisor, NRSC",
    bio: "Public health expert with over 45 years in maternal and reproductive health; former Country Director of Jhpiego India.",
    image: img("/media/people/bulbul-sood.webp", "Prof. Dr. Bulbul Sood"),
  },
  {
    name: "Prof. (Dr.) Gulshan Lal Khanna",
    title: "Advisor, SGT University",
    bio: "Sports scientist with over 40 years in high-performance physiology; former Project Director of NCSSR and member of the Prime Minister's Olympic Task Forces.",
    image: img("/media/people/gulshan-lal-khanna.png", "Prof. (Dr.) Gulshan Lal Khanna"),
  },
];

/** "Star Alumni" quotes from the current homepage, verbatim; ellipses mark cuts. */
export const alumni: Testimonial[] = [
  {
    quote:
      "SGT laid the foundation stone in my career … The campus has excellent infrastructure and facilities for students. There are many opportunities for research and innovation. The faculty members are supportive and accessible.",
    name: "Apoorva Mathur",
    role: "Scientist C (Medical)",
  },
  {
    quote:
      "As a student from the first batch, when it was just a dental college, I saw SGT grow bigger & bigger, turning into an educational hub. … I feel privileged to be an SGT alumnus.",
    name: "Dr. Monika Malik Vigarniya",
    role: "Senior Resident",
  },
  {
    quote:
      "The University opened up opportunities to explore and broaden my skills. … The learning environment motivates students to push boundaries. … SGT nurtures socially responsible leaders.",
    name: "Dr. Divya Tayal",
    role: "Consultant, IQVIA",
  },
  {
    quote:
      "Being a part of SGT University, Gurugram, has truly been a wonderful journey. I received immense support from the entire Psychology Department.",
    name: "Dr. Swati Saxena",
    role: "Associate Professor, School of Liberal Arts, GD Goenka University",
    school: "School of Behavioural Sciences",
  },
];

import hospitalImg from "../assets/projects/hospital-pro.webp";
import instituteImg from "../assets/projects/institute-pro.webp";
import supermarketImg from "../assets/projects/supermarket-pro.webp";
import restaurantImg from "../assets/projects/restaurant-pro.webp";
import maisonImg from "../assets/projects/maison-elegance.webp";
import notesImg from "../assets/projects/notes-pro.webp";

export interface Project {
  name: string;
  category: string;
  filter: string;
  text: string;
  features: string[];
  tags: string[];
  image: string;
  alt: string;
  liveUrl?: string;
  videoUrl?: string;
}

export const projects: Project[] = [
  {
    name: "Hospital PRO",
    videoUrl: "/videos/hospital-pro.mp4",
    category: "Healthcare System",
    filter: "Healthcare",
    text: "Patients, OPD queue, pharmacy, lab and billing — one dashboard a whole hospital team can run, online or offline.",
    features: ["Patient records & OPD queue", "Pharmacy & laboratory", "Billing with audit logs"],
    tags: ["Django", "React", "MySQL", "Android App"],
    image: hospitalImg,
    alt: "Hospital PRO management system interface",
  },
  {
    name: "Institute PRO",
    videoUrl: "/videos/institute-pro.mp4",
    category: "Education System",
    filter: "Education",
    text: "Students, courses, fees and attendance — collected and counted live, so nothing is lost in paper registers.",
    features: ["Student & course records", "Fees and payments", "Attendance tracking"],
    tags: ["Django", "React", "MySQL"],
    image: instituteImg,
    alt: "Institute PRO management system interface",
  },
  {
    name: "SuperMarket PRO",
    videoUrl: "/videos/supermarket-pro.mp4",
    category: "Retail System",
    filter: "Retail",
    text: "POS sales, stock and khata — from the till to the daily report, with backups you can trust.",
    features: ["Point of sale", "Stock & khata ledger", "Daily sales reports"],
    tags: ["Django", "React", "MySQL"],
    image: supermarketImg,
    alt: "SuperMarket PRO point of sale system interface",
  },
  {
    name: "Restaurant PRO",
    videoUrl: "/videos/restaurant-pro.mp4",
    category: "Hospitality System",
    filter: "Hospitality",
    text: "Tables, orders, kitchen and billing — the whole restaurant floor on one screen.",
    features: ["Table & order management", "Kitchen workflow", "Billing & reports"],
    tags: ["Django", "React", "MySQL"],
    image: restaurantImg,
    alt: "Restaurant PRO management system interface",
  },
  {
    name: "Maison Élégance",
    category: "Restaurant Website · Demo Brand",
    filter: "Websites",
    text: "A luxury fine-dining website concept — menu, story, gallery and reservations in a black-and-gold editorial design.",
    features: ["Editorial hero & menu", "Gallery and story pages", "Table reservation flow"],
    tags: ["Web Design", "UI/UX", "Responsive"],
    image: maisonImg,
    alt: "Maison Élégance fine dining website homepage",
    liveUrl: "https://maison-elegance-brown.vercel.app",
  },
  {
    name: "Notes PRO",
    category: "Mobile App · Pashto",
    filter: "Apps",
    text: "A Pashto notes and tasks app — quick notes, pinned items, templates for study, ideas and daily journal.",
    features: ["Pashto interface", "Notes, tasks & templates", "Pinned important notes"],
    tags: ["Flutter", "Android", "Pashto"],
    image: notesImg,
    alt: "Notes PRO Pashto mobile app home screen",
  },
];

export const projectFilters = [
  "All",
  "Healthcare",
  "Education",
  "Retail",
  "Hospitality",
  "Websites",
  "Apps",
];

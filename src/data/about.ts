export interface JourneyStep {
  label: string;
  title: string;
  text: string;
}

export interface FocusArea {
  title: string;
  text: string;
  stack: string;
}

export const flagshipSystems = [
  "Hospital PRO",
  "Institute PRO",
  "SuperMarket PRO",
  "Restaurant PRO",
];

export const journey: JourneyStep[] = [
  {
    label: "2023",
    title: "Started building software",
    text: "Began Computer Science studies at Kabul Polytechnic University and building real products and personal projects in January 2023.",
  },
  {
    label: "Education",
    title: "Bachelor of Computer Science — in progress",
    text: "Kabul Polytechnic University, 2023 – present. Final-year student, expected graduation 2027.",
  },
  {
    label: "2026",
    title: "Founded Wakhan Technologies",
    text: "Built the Wakhan Technologies PRO line — four flagship systems: Hospital PRO, Institute PRO, SuperMarket PRO and Restaurant PRO, each online & offline, bilingual, with an Android companion app.",
  },
  {
    label: "Now",
    title: "Open for projects worldwide",
    text: "Management systems, websites, mobile apps, databases and digital marketing for businesses worldwide — fully remote from Kabul, available immediately.",
  },
];

export const focusAreas: FocusArea[] = [
  {
    title: "Management Systems",
    text: "Custom PRO systems for hospitals, clinics, institutes, supermarkets and restaurants — online & offline, bilingual Pashto + English, PIN login, audit logs and reliable backups.",
    stack: "Django · React · MySQL",
  },
  {
    title: "Full Stack Web Development",
    text: "Fast, mobile-first websites and web applications for businesses — from elegant one-page sites to complete multi-page platforms, in Pashto, Dari and English.",
    stack: "React · TypeScript · Node.js",
  },
  {
    title: "Database Design & Development",
    text: "Properly designed databases — PostgreSQL, MySQL or SQLite — with backup, restore and reports built in, so records stay organised, safe and searchable.",
    stack: "PostgreSQL · MySQL · SQLite",
  },
  {
    title: "Mobile App Development",
    text: "Custom Android apps built to order with Flutter, connected to your system or database and delivered as a ready-to-install APK.",
    stack: "Flutter · Android",
  },
  {
    title: "UI/UX Design (Figma)",
    text: "Every screen designed and approved in Figma before a line of code is written — one design system, clickable prototypes you can try on your phone.",
    stack: "Figma · Prototyping",
  },
  {
    title: "Digital Marketing & AI",
    text: "Social media management, page design, short-form video and AI chatbots that serve your customers — practised daily on my own channels.",
    stack: "SMM · Video · AI Chatbots",
  },
];

export const languages = [
  { name: "Pashto", level: "Native" },
  { name: "Dari", level: "Fluent" },
  { name: "English", level: "Professional working" },
];

export interface ProcessStep {
  title: string;
  text: string;
}

export const processSteps: ProcessStep[] = [
  {
    title: "Message & discussion",
    text: "You describe what your business needs on WhatsApp or email. We talk it through — and where it helps, I show you a finished product that matches your business.",
  },
  {
    title: "Written quote, agreed scope",
    text: "You receive a clear written quote and scope before any work begins. No surprises later — the price and the deliverables are settled first.",
  },
  {
    title: "Design you approve first",
    text: "Screens are designed in Figma and approved by you before code is written, so the final product matches what you already saw and accepted.",
  },
  {
    title: "Build with live demos",
    text: "I build the system end to end — database, backend, interface, Android companion — showing live demos along the way, not a black box at the end.",
  },
  {
    title: "Install, train, support",
    text: "I install the system, train your team to run it from day one, and stay available for support after launch.",
  },
];

export const principles: ProcessStep[] = [
  {
    title: "Works offline, syncs online",
    text: "A business cannot stop because the internet did. Systems run on your own computer or local network, and on a server when you need reach.",
  },
  {
    title: "Security is not a feature",
    text: "PIN login, audit logs and reliable backups are built into every system from the first version — not added after something goes wrong.",
  },
  {
    title: "Your language, your team",
    text: "Interfaces speak Pashto and English and stay simple enough for any team to run — software people actually use beats software people avoid.",
  },
  {
    title: "One developer, end to end",
    text: "The person who designs your system builds it and supports it. Nothing is lost between teams, and accountability has one name.",
  },
];

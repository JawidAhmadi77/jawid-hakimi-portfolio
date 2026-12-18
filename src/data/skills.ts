export interface CoreTech {
  name: string;
  role: string;
  text: string;
  mark: string;
}

export const coreStack: CoreTech[] = [
  {
    name: "Django",
    role: "Backend · Business logic",
    text: "Secure backends and REST APIs with real business rules — permissions, audit logs, reporting — the engine behind every PRO system.",
    mark: "dj",
  },
  {
    name: "React",
    role: "Frontend · Interface",
    text: "Fast, precise interfaces with reusable components — the screens your team and customers touch every day.",
    mark: "react",
  },
  {
    name: "Node.js",
    role: "Services · Integration",
    text: "Lightweight services and integrations where they fit — chatbots, automation and real-time features alongside the core system.",
    mark: "node",
  },
  {
    name: "TypeScript",
    role: "Language · Reliability",
    text: "Typed code across the frontend, so whole classes of bugs are caught before your users ever see them.",
    mark: "TS",
  },
  {
    name: "Python",
    role: "Language · Automation",
    text: "The language behind Django — scripting, automation and data work that supports every system I ship.",
    mark: "Py",
  },
  {
    name: "Flutter",
    role: "Mobile · Android",
    text: "Custom Android apps built to order, connected to your system and delivered as a ready-to-install APK.",
    mark: "Fl",
  },
  {
    name: "PostgreSQL",
    role: "Database · Data",
    text: "Designed schemas with backup, restore and reports — records organised, safe and searchable.",
    mark: "Pg",
  },
  {
    name: "Figma",
    role: "Design · UI/UX",
    text: "Every screen designed and approved before code is written — clickable prototypes you try on your phone.",
    mark: "Fi",
  },
];

export interface SkillCategory {
  title: string;
  text: string;
  tools: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Engineering",
    text: "Mobile-first interfaces, component systems and premium UI polish.",
    tools: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Figma"],
  },
  {
    title: "Backend Engineering",
    text: "Application logic, authentication, permissions and reporting engines.",
    tools: ["Django", "Python", "Node.js", "REST APIs"],
  },
  {
    title: "Database & Data",
    text: "Designed schemas with backup, restore and reports built in.",
    tools: ["PostgreSQL", "MySQL", "SQLite", "Backup & Restore"],
  },
  {
    title: "Mobile Development",
    text: "Android companion apps connected to your system or database.",
    tools: ["Flutter", "Android", "APK Delivery"],
  },
  {
    title: "Systems Architecture",
    text: "Online & offline systems that keep working when the internet does not.",
    tools: ["Offline-First", "Local Network", "PIN Security", "Audit Logs"],
  },
  {
    title: "Creative & Marketing",
    text: "Design, video and social presence practised daily on my own channels.",
    tools: ["UI/UX Design", "Canva", "CapCut", "AI Video", "SMM"],
  },
];

export const capabilities = [
  {
    title: "Management systems",
    text: "Complete online & offline systems for hospitals, institutes, supermarkets, restaurants and pharmacies.",
  },
  {
    title: "Full-stack web applications",
    text: "Django backends with React frontends — one product, designed and delivered end to end.",
  },
  {
    title: "API-driven products",
    text: "REST APIs that connect web, mobile and third-party services into one working system.",
  },
  {
    title: "Bilingual interfaces",
    text: "Pashto, Dari and English interfaces your whole team can actually use.",
  },
];

export const workflow = [
  { title: "Understand", text: "Your business, your users, the real problem." },
  { title: "Plan", text: "Scope and written quote before work begins." },
  { title: "Architect", text: "Data model, system design, Figma screens you approve." },
  { title: "Develop", text: "Built end to end with live demos along the way." },
  { title: "Validate", text: "Tested against real daily workflows, not demos." },
  { title: "Improve", text: "Install, train, support — then refine from real use." },
];

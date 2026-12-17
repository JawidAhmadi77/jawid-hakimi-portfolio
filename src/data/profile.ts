import type { NavItem, ProfileFact, SocialLink, Technology } from "../types";

export const profile = {
  name: "JAWID HAKIMI",
  title: "Full Stack Web Developer",
  intro:
    "I build modern, scalable web applications, custom management systems, mobile apps and AI chatbots for businesses — working remotely from Kabul, Afghanistan, for clients worldwide.",
  location: "Kabul, Afghanistan · Remote worldwide",
  availability: "Available for freelance & remote work",
  whatsapp: "https://wa.me/93796959949",
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/JawidAhmadi77", external: true },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jawid-ahmadi-5a63793ab/",
    external: true,
  },
  { label: "WhatsApp", href: profile.whatsapp, external: true },
  { label: "Email", href: "mailto:ahmadijawid347@gmail.com", external: false },
];

export const technologies: Technology[] = [
  { name: "Django", mark: "dj", markClass: "django" },
  { name: "React", mark: "atom", markClass: "react" },
  { name: "Node.js", mark: "N", markClass: "node" },
  { name: "TypeScript", mark: "TS", markClass: "ts" },
];

export const profileFacts: ProfileFact[] = [
  { strong: "Founder", text: "Wakhan Technologies" },
  { strong: "Final-year CS", text: "Kabul Polytechnic University" },
  { strong: "Remote", text: "for clients worldwide" },
];

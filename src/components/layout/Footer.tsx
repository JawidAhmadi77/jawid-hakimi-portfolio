import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useKabulTime } from "../../hooks/useKabulTime";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Trust", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  { label: "AI Chatbot Product", href: "/products/ai-chatbot" },
];

export default function Footer() {
  const kabulTime = useKabulTime();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-monogram" aria-hidden="true">JH</p>
            <h2>
              Building digital experiences <em>that matter.</em>
            </h2>
            <p className="footer-tagline">
              Thoughtful engineering. Meaningful design. Powerful digital
              products.
            </p>
            <a className="btn btn-primary footer-cta" href="#contact">
              Start a Project <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <p className="section-label"><span>—</span> EXPLORE</p>
            <ul>
              {nav.map((item, index) => (
                <li key={item.href}>
                  <a href={item.href}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <p className="section-label"><span>—</span> CONNECT</p>
            <ul className="footer-socials">
              <li>
                <a href="https://github.com/JawidAhmadi77" target="_blank" rel="noreferrer" aria-label="GitHub — JawidAhmadi77">
                  <Github aria-hidden="true" /> GitHub
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/jawid-ahmadi-5a63793ab/" target="_blank" rel="noreferrer" aria-label="LinkedIn — Jawid Ahmadi">
                  <Linkedin aria-hidden="true" /> LinkedIn
                </a>
              </li>
              <li>
                <a href="https://wa.me/93796959949" target="_blank" rel="noreferrer" aria-label="WhatsApp — +93 79 695 9949">
                  <MessageCircle aria-hidden="true" /> WhatsApp
                </a>
              </li>
              <li>
                <a href="mailto:ahmadijawid347@gmail.com" aria-label="Email — ahmadijawid347@gmail.com">
                  <Mail aria-hidden="true" /> Email
                </a>
              </li>
            </ul>
            <p className="footer-location">
              Kabul, Afghanistan · Remote worldwide
              <span>34.5553° N, 69.2075° E — {kabulTime} KBL</span>
            </p>
          </div>
        </div>

        <p className="footer-name" aria-hidden="true">
          JAWID <span>HAKIMI</span>
        </p>

        <div className="footer-bottom">
          <p>© {year} Jawid Hakimi. All rights reserved.</p>
          <p>Full Stack Web Developer — Django · React · Node.js · TypeScript</p>
          <a className="footer-top-link" href="#home" aria-label="Back to top">
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

import { useRef, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Database,
  FlaskConical,
  PenTool,
  Rocket,
  Search,
  LayoutDashboard,
  Palette,
  Smartphone,
} from "lucide-react";
import { brandIcons } from "../../data/brandIcons";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

const wa = (service: string) =>
  `https://wa.me/93796959949?text=${encodeURIComponent(
    `Hello Jawid, I would like to discuss ${service}.`,
  )}`;

const services = [
  {
    icon: LayoutDashboard,
    title: "Management Systems",
    color: "linear-gradient(135deg,#7c3aed,#a855f7)",
    tools: ["Django","React","MySQL","Flutter"],
    featured: true,
    text: "Complete online & offline systems for hospitals, institutes, supermarkets, restaurants and pharmacies — the PRO line, built around your daily workflow.",
    points: ["Online & offline, bilingual", "PIN login, audit logs, backups", "Android companion app"],
    cta: "Discuss a management system",
  },
  {
    icon: Code2,
    title: "Full Stack Web Development",
    color: "linear-gradient(135deg,#0ea5e9,#2563eb)",
    tools: ["React","TypeScript","Django","Node.js"],
    text: "Complete web applications — React interfaces with Django backends, designed and delivered end to end.",
    points: ["Frontend + backend integration", "Responsive, mobile-first UI", "Live demos while building"],
    cta: "Discuss full stack development",
  },
  {
    icon: Palette,
    title: "UI/UX Design (Figma)",
    color: "linear-gradient(135deg,#ec4899,#a855f7)",
    tools: ["Figma","Canva"],
    text: "Screens designed and approved before code is written — clickable prototypes you try on your phone.",
    points: ["Design system & screens", "Clickable prototypes", "Approved before development"],
    cta: "Discuss UI/UX design",
  },
  {
    icon: Database,
    title: "Backend, APIs & Databases",
    color: "linear-gradient(135deg,#10b981,#059669)",
    tools: ["Django","Python","PostgreSQL","MySQL"],
    text: "Reliable server-side systems and REST APIs with designed databases, backup and restore built in.",
    points: ["Django & Node.js backends", "PostgreSQL · MySQL · SQLite", "Authentication & permissions"],
    cta: "Start an API project",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    color: "linear-gradient(135deg,#f97316,#ef4444)",
    tools: ["Flutter","Android"],
    text: "Custom Flutter Android apps connected to your system or database, delivered ready to install.",
    points: ["Flutter Android apps", "Connected to your system", "Ready-to-install APK"],
    cta: "Discuss a mobile app",
  },
  {
    icon: Bot,
    title: "Digital Marketing & AI",
    color: "linear-gradient(135deg,#8b5cf6,#06b6d4)",
    tools: ["Canva","CapCut"],
    text: "Social media management, short-form video and AI chatbots that serve your customers.",
    points: ["SMM & page design", "Short-form video", "AI chatbots for customers"],
    cta: "Discuss marketing & AI",
  },
];

const process = [
  { icon: Search, color: "#38bdf8", glow: "rgba(56,189,248,.55)", title: "Discover", text: "Your requirements, goals and scope." },
  { icon: PenTool, color: "#f472b6", glow: "rgba(244,114,182,.55)", title: "Plan", text: "Technical approach and written quote." },
  { icon: Code2, color: "#a78bfa", glow: "rgba(167,139,250,.6)", title: "Build", text: "Design approved, then built with live demos." },
  { icon: FlaskConical, color: "#34d399", glow: "rgba(52,211,153,.55)", title: "Test", text: "Validated against real daily workflows." },
  { icon: Rocket, color: "#facc15", glow: "rgba(250,204,21,.5)", title: "Deliver", text: "Install, train, and support after launch." },
];

export default function ServicesSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  return (
    <section id="services" className="services" ref={rootRef} aria-labelledby="services-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>07</span> / SERVICES
          </p>
          <h2 id="services-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>What I</span>
            </span>
            <span className="line">
              <span>
                <em>offer.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            Turning ideas into reliable digital solutions through modern
            technologies, thoughtful engineering, and clean architecture.
          </p>
          <div className="hero-ctas reveal" style={delay(".22s")}>
            <a className="btn btn-primary" href={wa("a new project")} target="_blank" rel="noreferrer">
              Start a Project <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#projects">
              View My Work
            </a>
          </div>
        </header>

        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`service-card reveal${service.featured ? " is-featured" : ""}`}
                style={delay(`${index * 0.07}s`)}
              >
                <div className="service-icon" style={{ background: service.color }}>
                  <Icon aria-hidden="true" />
                </div>
                <span className="core-index">{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul className="feature-list">
                  {service.points.map((point) => (
                    <li key={point}>
                      <Check aria-hidden="true" /> {point}
                    </li>
                  ))}
                </ul>
                <ul className="service-tools">
                  {service.tools.map((tool) => {
                    const brand = brandIcons[tool];
                    return (
                      <li key={tool}>
                        {brand && (
                          <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color: brand.color }}>
                            <path fill="currentColor" d={brand.path} />
                          </svg>
                        )}
                        {tool}
                      </li>
                    );
                  })}
                </ul>
                <a className="project-cta" href={wa(service.title)} target="_blank" rel="noreferrer">
                  {service.cta} <ArrowUpRight aria-hidden="true" />
                </a>
                {service.title === "Digital Marketing & AI" && (
                  <a className="project-cta service-product-link" href="/products/ai-chatbot">
                    See the AI Chatbot product <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>

        <div className="workflow">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> PROCESS
            </span>
            How we
            <br />
            work together
          </h3>
          <ol className="workflow-track service-process">
            {process.map((step, index) => {
              const StepIcon = step.icon;
              return (
              <li key={step.title} className="workflow-step reveal" style={{ ...delay(`${index * 0.08}s`), "--step-color": step.color, "--step-glow": step.glow } as CSSProperties}>
                <span className="workflow-icon"><StepIcon aria-hidden="true" /></span>
                <span className="workflow-num">{String(index + 1).padStart(2, "0")}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
              );
            })}
          </ol>
        </div>

        <div className="service-cta reveal">
          <div>
            <p className="section-label"><span>—</span> START</p>
            <h3>Have a project in mind?</h3>
            <p>
              Let's discuss your requirements and explore how I can help turn
              your idea into a working digital solution.
            </p>
          </div>
          <ul className="service-trust">
            <li><Check aria-hidden="true" /> Clear written quote first</li>
            <li><Check aria-hidden="true" /> Live demos while building</li>
            <li><Check aria-hidden="true" /> Install, train &amp; support</li>
          </ul>
          <a className="btn btn-primary" href={wa("my project")} target="_blank" rel="noreferrer">
            Discuss Your Project <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="about-next reveal">
          <span>Next — 08 / Trust & Feedback</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

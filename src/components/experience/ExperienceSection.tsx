import { useRef, type CSSProperties } from "react";
import ToolPills from "../ToolPills";
import { ArrowDownRight, Briefcase, Download, GraduationCap, Lightbulb } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

const experience = [
  {
    role: "Founder & Full Stack Developer",
    org: "Wakhan Technologies — Kabul",
    period: "2026 — Present",
    current: true,
    text: "Building the PRO line of management systems — Hospital, Institute, SuperMarket and Restaurant PRO — online & offline, bilingual, with Android companion apps. Design, development, installation, training and support, end to end.",
    tags: ["Django", "React", "MySQL", "Flutter"],
  },
  {
    role: "Freelance Full Stack Developer",
    org: "Remote — clients worldwide",
    period: "2024 — Present",
    current: true,
    text: "Websites, management systems, databases, mobile apps and AI chatbots for businesses, delivered with written quotes, live demos and support after launch. Working in Pashto, Dari and English.",
    tags: ["TypeScript", "Node.js", "Figma", "AI Chatbots"],
  },
];

const milestones = [
  { year: "2023", title: "Started building software", text: "Began Computer Science studies and building real products." },
  { year: "2026", title: "Founded Wakhan Technologies", text: "Launched the PRO management-system line." },
  { year: "Now", title: "Open for projects worldwide", text: "Fully remote from Kabul, available immediately." },
];

export default function ExperienceSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  return (
    <section id="experience" className="experience" ref={rootRef} aria-labelledby="experience-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>06</span> / PROFESSIONAL JOURNEY
          </p>
          <h2 id="experience-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Experience &amp;</span>
            </span>
            <span className="line">
              <span>
                <em>education.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            A professional journey shaped by continuous learning, technical
            exploration, and hands-on development.
          </p>
          <a className="btn btn-ghost exp-cv reveal" style={delay(".22s")} href="/jawid-hakimi-cv.pdf" download>
            <Download aria-hidden="true" /> Download Resume
          </a>
        </header>

        <div className="exp-grid">
          <div>
            <h3 className="exp-heading reveal">
              <Briefcase aria-hidden="true" /> Professional Experience
            </h3>
            <ol className="exp-timeline">
              {experience.map((item, index) => (
                <li key={item.role} className="exp-card reveal" style={delay(`${index * 0.1}s`)}>
                  <span className="exp-dot" aria-hidden="true" />
                  <div className="exp-meta">
                    {item.current && <span className="exp-current">Current</span>}
                    <span className="exp-period">{item.period}</span>
                  </div>
                  <h4>{item.role}</h4>
                  <p className="exp-org">{item.org}</p>
                  <p className="exp-text">{item.text}</p>
                  <ToolPills tools={item.tags} />
                </li>
              ))}
            </ol>

            <h3 className="exp-heading reveal">
              <GraduationCap aria-hidden="true" /> Education
            </h3>
            <ol className="exp-timeline">
              <li className="exp-card reveal">
                <span className="exp-dot" aria-hidden="true" />
                <div className="exp-meta">
                  <span className="exp-current">Ongoing</span>
                  <span className="exp-period">2023 — Present</span>
                </div>
                <h4>Bachelor of Computer Science</h4>
                <p className="exp-org">Kabul Polytechnic University</p>
                <p className="exp-text">
                  Final-year student, expected graduation 2027. Focused on
                  software engineering, databases and modern web development —
                  applied daily in real products.
                </p>
              </li>
            </ol>
          </div>

          <aside className="exp-side">
            <div className="exp-panel reveal">
              <p className="section-label"><span>—</span> MILESTONES</p>
              <ol className="milestone-list">
                {milestones.map((item) => (
                  <li key={item.title}>
                    <span className="milestone-year">{item.year}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="exp-panel reveal" style={delay(".1s")}>
              <p className="section-label"><span>—</span> CONTINUOUS LEARNING</p>
              <p className="exp-text">
                Always exploring new technologies and improving my skills —
                currently deepening AI automation, chatbots and modern
                frontend engineering.
              </p>
<ToolPills tools={["Django", "React", "Node.js", "TypeScript", "AI Automation"]} />
            </div>
          </aside>
        </div>

        <blockquote className="exp-philosophy reveal">
          <Lightbulb aria-hidden="true" />
          <div>
            <p className="section-label"><span>—</span> MY PHILOSOPHY</p>
            <p className="direction-text">
              Build meaningful solutions, write clean code, and create
              positive impact through technology.
            </p>
          </div>
          <span className="exp-signature" aria-hidden="true">JH</span>
        </blockquote>

        <div className="about-next reveal">
          <span>Next — 07 / Services</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

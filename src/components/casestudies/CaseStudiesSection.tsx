import { useRef, useState, type CSSProperties } from "react";
import ToolPills from "../ToolPills";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { caseStudies } from "../../data/caseStudies";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

const layers = [
  { title: "React Interface", text: "Pashto · English" },
  { title: "Django REST API", text: "Rules · Permissions" },
  { title: "Database", text: "MySQL · Backups" },
  { title: "Android App", text: "Companion access" },
];

export default function CaseStudiesSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);
  const [active, setActive] = useState(0);
  const study = caseStudies[active];

  return (
    <section id="case-studies" className="cases" ref={rootRef} aria-labelledby="cases-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>05</span> / PROJECT CASE STUDIES
          </p>
          <h2 id="cases-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Behind</span>
            </span>
            <span className="line">
              <span>
                the <em>build.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            A deeper look into the challenges, technical decisions,
            architecture, and solutions behind selected digital products.
          </p>
        </header>

        <div
          id="case-tabs"
          className="case-tabs reveal"
          role="tablist"
          aria-label="Case studies"
          onKeyDown={(event) => {
            const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
            if (!keys.includes(event.key)) return;
            event.preventDefault();
            const next =
              event.key === "Home"
                ? 0
                : event.key === "End"
                  ? caseStudies.length - 1
                  : (active +
                      (event.key === "ArrowRight" ? 1 : -1) +
                      caseStudies.length) %
                    caseStudies.length;
            setActive(next);
            document.getElementById(`case-tab-${next}`)?.focus();
          }}
        >
          {caseStudies.map((item, index) => (
            <button
              key={item.name}
              id={`case-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="case-panel"
              tabIndex={active === index ? 0 : -1}
              className={active === index ? "is-active" : ""}
              onClick={() => setActive(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span> {item.name}
            </button>
          ))}
        </div>

        <article
          key={study.name}
          id="case-panel"
          role="tabpanel"
          aria-labelledby={`case-tab-${active}`}
          className="case-panel"
        >
          <div className="case-media">
            <span className="browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>{study.name.toLowerCase().replace(" ", "-")} · case study</em>
            </span>
            <img src={study.image} alt={study.alt} width={1280} height={720} loading="lazy" />
          </div>

          <div className="case-grid">
            <div className="case-block">
              <p className="section-label"><span>—</span> THE CHALLENGE</p>
              <p>{study.challenge}</p>
              <p className="case-users">
                <strong>Users:</strong> {study.users}
              </p>
            </div>
            <div className="case-block">
              <p className="section-label"><span>—</span> MY ROLE</p>
              <p>{study.role}</p>
              <ToolPills tools={study.tags} />
            </div>
          </div>

          <div className="case-arch">
            <p className="section-label"><span>—</span> ARCHITECTURE</p>
            <ol className="arch-flow">
              {layers.map((layer, index) => (
                <li key={layer.title}>
                  <span className="arch-num">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{layer.title}</h4>
                  <p>{layer.text}</p>
                </li>
              ))}
            </ol>
            <p className="arch-note">
              Runs on the client's own computer or local network — offline
              first, online when a server is needed. PIN login, audit logs
              and backups in every layer that touches records.
            </p>
          </div>

          <div className="case-decisions">
            <p className="section-label"><span>—</span> KEY DECISIONS</p>
            <div className="decision-grid">
              {study.decisions.map((decision, index) => (
                <article key={decision.title} className="decision-card">
                  <span className="core-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{decision.title}</h4>
                  <p>{decision.text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="case-outcome">
            <p className="section-label"><span>—</span> OUTCOME</p>
            <p className="direction-text">{study.outcome}</p>
            <a
              className="project-cta"
              href={`https://wa.me/93796959949?text=${encodeURIComponent(
                `Hello Jawid, I would like a live demo of ${study.name}.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              See it live — request a demo <ArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="case-lesson">
            <p className="section-label"><span>—</span> LESSONS &amp; REFLECTION</p>
            <p>{study.lesson}</p>
          </div>

          <nav className="case-nav" aria-label="Case study navigation">
            <button
              type="button"
              onClick={() => setActive((active - 1 + caseStudies.length) % caseStudies.length)}
            >
              ← Previous
            </button>
            <span>
              {String(active + 1).padStart(2, "0")} / {String(caseStudies.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => setActive((active + 1) % caseStudies.length)}>
              Next →
            </button>
          </nav>

          <div className="case-back">
            <a href="#case-tabs">↑ All case studies</a>
            <a href="#projects">← Back to Projects</a>
          </div>
        </article>

        <div className="about-next reveal">
          <span>Next — 06 / Experience</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

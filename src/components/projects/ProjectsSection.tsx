import { useRef, useState, type CSSProperties } from "react";
import ToolPills from "../ToolPills";
import { ArrowDownRight, ArrowUpRight, Check, Play } from "lucide-react";
import { projectFilters, projects } from "../../data/projects";
import { caseStudies } from "../../data/caseStudies";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

const demoLink = (name: string) =>
  `https://wa.me/93796959949?text=${encodeURIComponent(
    `Hello Jawid, I would like a live demo of ${name}.`,
  )}`;

/* Only projects with a real case study get a detail-page link. */
const caseStudySlug = (name: string) =>
  caseStudies.some((study) => study.name === name)
    ? name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-")
    : null;

export default function ProjectsSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);
  const [filter, setFilter] = useState("All");
  const [featured, ...rest] = projects;
  const visible =
    filter === "All" ? rest : projects.filter((p) => p.filter === filter);

  return (
    <section id="projects" className="projects" ref={rootRef} aria-labelledby="projects-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>04</span> / SELECTED WORK
          </p>
          <h2 id="projects-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Selected</span>
            </span>
            <span className="line">
              <span>
                <em>projects.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            The Wakhan Technologies PRO line — real management systems built
            end to end, working online and offline, in Pashto and English,
            each with an Android companion app.
          </p>
        </header>

        <article className="featured-project reveal">
          <a
            className="featured-media"
            href={demoLink(featured.name)}
            target="_blank"
            rel="noreferrer"
            data-cursor="DEMO"
            aria-label={`Request a live demo of ${featured.name} on WhatsApp`}
          >
            <span className="browser-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <em>hospital-pro · live system</em>
            </span>
            <img src={featured.image} alt={featured.alt} width={1280} height={720} loading="lazy" />
            <span className="featured-badge">Featured — {featured.category}</span>
          </a>
          <div className="featured-body">
            <p className="core-role">01 · {featured.category} · Designed & built by me</p>
            <h3>{featured.name}</h3>
            <p className="featured-text">{featured.text}</p>
            <ul className="feature-list">
              {featured.features.map((feature) => (
                <li key={feature}>
                  <Check aria-hidden="true" /> {feature}
                </li>
              ))}
            </ul>
            <ToolPills tools={featured.tags} />
            <div className="project-actions">
              <a className="project-cta" href={demoLink(featured.name)} target="_blank" rel="noreferrer">
                Request live demo <ArrowUpRight aria-hidden="true" />
              </a>
              {featured.videoUrl && (
                <a className="project-cta watch-demo" href={`/projects/${caseStudySlug(featured.name)}#demo`}>
                  <Play aria-hidden="true" /> Watch demo
                </a>
              )}
              <a className="project-cta" href={`/projects/${caseStudySlug(featured.name)}`}>
                Read case study <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        <div className="project-filters reveal" role="group" aria-label="Filter projects">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "is-active" : ""}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {visible.map((project, index) => (
            <article
              key={project.name}
              className="project-card reveal is-visible"
              style={delay(`${index * 0.08}s`)}
            >
              <a
                className="project-media"
                href={demoLink(project.name)}
                target="_blank"
                rel="noreferrer"
                data-cursor="DEMO"
                aria-label={`Request a live demo of ${project.name} on WhatsApp`}
              >
                <img src={project.image} alt={project.alt} width={1280} height={720} loading="lazy" />
                <span className="featured-badge">{project.category}</span>
              </a>
              <div className="project-body">
                <p className="core-role">
                  {String(index + 2).padStart(2, "0")} · {project.category}
                </p>
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <ToolPills tools={project.tags} />
                <div className="project-actions">
                  <a className="project-cta" href={demoLink(project.name)} target="_blank" rel="noreferrer">
                    Request live demo <ArrowUpRight aria-hidden="true" />
                  </a>
                  {project.videoUrl && caseStudySlug(project.name) && (
                    <a className="project-cta watch-demo" href={`/projects/${caseStudySlug(project.name)}#demo`}>
                      <Play aria-hidden="true" /> Watch demo
                    </a>
                  )}
                  {caseStudySlug(project.name) && (
                    <a className="project-cta" href={`/projects/${caseStudySlug(project.name)}`}>
                      Read case study <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a className="project-cta" href={project.liveUrl} target="_blank" rel="noreferrer">
                      View live site <ArrowUpRight aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="about-next reveal">
          <span>Next — 05 / Case Studies</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

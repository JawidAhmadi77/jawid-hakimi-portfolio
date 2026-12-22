import { useEffect } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects } from "../data/projects";
import { caseStudies } from "../data/caseStudies";
import ToolPills from "../components/ToolPills";

const slugify = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function ProjectDetailPage({ slug }: { slug: string }) {
  const index = caseStudies.findIndex((study) => slugify(study.name) === slug);
  const study = caseStudies[index];
  const project = study ? projects.find((item) => item.name === study.name) : undefined;

  useEffect(() => {
    if (!study) return;
    const previousTitle = document.title;
    document.title = `${study.name} — Case Study | Jawid Hakimi`;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };
    setMeta('meta[name="description"]', study.outcome);
    setMeta('meta[property="og:title"]', `${study.name} — Case Study | Jawid Hakimi`);
    setMeta('meta[property="og:description"]', study.outcome);
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, [study]);

  if (!study) {
    return (
      <main className="project-detail">
        <div className="container">
          <a className="detail-back" href="/#projects">
            <ArrowLeft aria-hidden="true" /> Back to portfolio
          </a>
          <h1 className="detail-title">Project not found</h1>
          <p className="about-lede">This project page does not exist.</p>
        </div>
      </main>
    );
  }

  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className="project-detail">
      <div className="container">
        <a className="detail-back" href="/#projects">
          <ArrowLeft aria-hidden="true" /> Back to portfolio
        </a>
        <p className="section-label">
          <span>{String(index + 1).padStart(2, "0")}</span> / CASE STUDY
        </p>
        <h1 className="detail-title">
          {study.name.endsWith(" PRO") ? <>{study.name.replace(" PRO", "")} <em>PRO</em></> : study.name}
        </h1>
        <p className="about-lede">{study.outcome}</p>
        <ToolPills tools={study.tags} />

        <figure className="case-media detail-media">
          <div className="browser-bar" aria-hidden="true">
            <span /><span /><span />
            <p>{slug} · live system</p>
          </div>
          <img src={study.image} alt={study.alt} width={1280} height={720} />
        </figure>

        <div className="detail-grid">
          <section>
            <h2>The Challenge</h2>
            <p>{study.challenge}</p>
            <p className="detail-users"><strong>Users:</strong> {study.users}</p>
          </section>
          <section>
            <h2>My Role</h2>
            <p>{study.role}</p>
          </section>
        </div>

        <section className="detail-section">
          <h2>Architecture</h2>
          <ol className="arch-flow">
            <li><span>01</span><h3>React Interface</h3><p>Pashto · English</p></li>
            <li><span>02</span><h3>Django REST API</h3><p>Rules · Permissions</p></li>
            <li><span>03</span><h3>Database</h3><p>MySQL · Backups</p></li>
            <li><span>04</span><h3>Android App</h3><p>Companion access</p></li>
          </ol>
          <p className="detail-note">
            Runs on the client's own computer or local network — offline
            first, with PIN login, audit logs and reliable backups.
          </p>
        </section>

        <section className="detail-section">
          <h2>Key Decisions</h2>
          <div className="decision-grid">
            {study.decisions.map((decision) => (
              <article key={decision.title} className="decision-card">
                <Check aria-hidden="true" />
                <h3>{decision.title}</h3>
                <p>{decision.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="detail-section">
          <h2>Outcome</h2>
          <p className="detail-outcome">{study.outcome}</p>
        </section>

        <section className="detail-section">
          <h2>Lessons &amp; Reflection</h2>
          <p>{study.lesson}</p>
        </section>

        {project?.videoUrl && (
          <section className="detail-section" id="demo">
            <h2>Watch the demo</h2>
            <video className="detail-video" controls preload="none" poster={study.image} src={project.videoUrl} />
          </section>
        )}

        <div className="detail-actions">
          <a
            className="btn btn-primary"
            href={`https://wa.me/93796959949?text=${encodeURIComponent(
              `Hello Jawid, I would like a live demo of ${study.name}.`,
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            Request a live demo <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="btn btn-ghost" href={`/projects/${slugify(next.name)}`}>
            Next: {next.name} <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}

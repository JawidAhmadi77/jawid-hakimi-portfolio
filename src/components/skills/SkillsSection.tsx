import { useRef, type CSSProperties, type MouseEvent } from "react";
import { ArrowDownRight } from "lucide-react";
import {
  capabilities,
  coreStack,
  skillCategories,
  workflow,
} from "../../data/skills";
import { useReveal } from "../../hooks/useReveal";
import { brandIcons } from "../../data/brandIcons";
import ToolPills from "../ToolPills";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

function TechMark({ name }: { name: string }) {
  const icon = brandIcons[name];
  if (!icon) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="tech-mark-svg">
      <path d={icon.path} fill={icon.color} />
    </svg>
  );
}

export default function SkillsSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  const tilt = (event: MouseEvent<HTMLElement>) => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-8px)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const untilt = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <section id="skills" className="skills" ref={rootRef} aria-labelledby="skills-title">
      <div className="skills-glow" aria-hidden="true" />
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>03</span> / TECHNICAL EXPERTISE
          </p>
          <h2 id="skills-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Engineering skills</span>
            </span>
            <span className="line">
              <span>
                &amp; <em>expertise.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            Building modern digital products through thoughtful engineering,
            reliable architecture, and effective technology. No percentage
            bars — only the stack I actually ship with, and what each part
            does in a real system.
          </p>
        </header>

        <div className="core-grid">
          {coreStack.map((tech, index) => (
            <article
              key={tech.name}
              className="core-card reveal"
              style={delay(`${index * 0.08}s`)}
              onMouseMove={tilt}
              onMouseLeave={untilt}
            >
              <div className="core-mark">
                <TechMark name={tech.name} />
              </div>
              <p className="core-role">{tech.role}</p>
              <h3>{tech.name}</h3>
              <p className="core-text">{tech.text}</p>
              <span className="core-index">
                {String(index + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </div>

        <div className="about-focus">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> EXPERTISE
            </span>
            What I work
            <br />
            with
          </h3>
          <ul className="focus-list">
            {skillCategories.map((category, index) => (
              <li
                key={category.title}
                className="focus-row reveal"
                style={delay(`${index * 0.06}s`)}
              >
                <span className="focus-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="focus-main">
                  <h4>{category.title}</h4>
                  <p>{category.text}</p>
                  <ToolPills tools={category.tools} />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="cap-grid">
          {capabilities.map((item, index) => (
            <article
              key={item.title}
              className="cap-card reveal"
              style={delay(`${index * 0.08}s`)}
            >
              <span className="core-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <div className="workflow">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> APPROACH
            </span>
            Development
            <br />
            approach
          </h3>
          <ol className="workflow-track">
            {workflow.map((step, index) => (
              <li
                key={step.title}
                className="workflow-step reveal"
                style={delay(`${index * 0.08}s`)}
              >
                <span className="workflow-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-next reveal">
          <span>Next — 04 / Projects</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

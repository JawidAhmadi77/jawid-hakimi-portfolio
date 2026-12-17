import { technologies } from "../../data/profile";

function ReactAtom() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="1.8" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

export default function TechnologyBadges() {
  return (
    <div className="tech-strip" aria-label="Core technologies">
      <span className="tech-label">Core stack</span>
      <ul>
        {technologies.map((tech) => (
          <li key={tech.name}>
            <i className={`tech-icon ${tech.markClass}`} aria-hidden="true">
              {tech.mark === "atom" ? <ReactAtom /> : tech.mark}
            </i>
            {tech.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

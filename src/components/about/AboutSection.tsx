import { useRef, type CSSProperties } from "react";
import { ArrowDownRight } from "lucide-react";
import AboutPortrait from "./AboutPortrait";
import {
  flagshipSystems,
  focusAreas,
  journey,
  languages,
  principles,
  processSteps,
} from "../../data/about";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

export default function AboutSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  return (
    <section id="about" className="about" ref={rootRef} aria-labelledby="about-title">
      <div className="about-glow" aria-hidden="true" />
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>02</span> / ABOUT
          </p>
          <h2 id="about-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Building systems</span>
            </span>
            <span className="line">
              <span>
                businesses <em>run on.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            I am Jawid Hakimi — Software Engineer, Full Stack Developer
            (React &amp; Django) and founder of Wakhan Technologies in
            Kabul. I build management systems that work both online and
            offline — plus websites, mobile apps and databases for
            businesses worldwide.
          </p>
        </header>

        <div className="about-grid">
          <AboutPortrait />

          <div className="about-copy">
            <p className="about-para reveal">
              I have been building real software products since{" "}
              <strong>January 2023</strong>. In 2026 I built the{" "}
              <strong>Wakhan Technologies PRO line</strong> — four flagship
              systems, <strong>Hospital PRO</strong>,{" "}
              <strong>Institute PRO</strong>, <strong>SuperMarket PRO</strong>{" "}
              and <strong>Restaurant PRO</strong> — each one a complete
              management system a business runs on every day.
            </p>
            <p className="about-para reveal" style={delay(".08s")}>
              My focus is practical software: systems that work{" "}
              <strong>both online and offline</strong> — offline on your own
              computer or local network, online on a server when needed —
              speak <strong>Pashto and English</strong>, and are simple
              enough for any team to run from day one, with the security
              real businesses need: <strong>PIN login, audit logs and
              reliable backups</strong>. Every system runs on a properly
              designed database — <strong>PostgreSQL, MySQL or
              SQLite</strong> — with backup and restore built in.
            </p>
            <p className="about-para reveal" style={delay(".16s")}>
              Alongside client work I am finishing my Computer Science
              degree at <strong>Kabul Polytechnic University</strong>{" "}
              (2023 – present). I work fully remote with clients worldwide
              and reply in <strong>Pashto, Dari or English</strong> — with a
              clear written quote before any work begins, live demos along
              the way, and installation, training and support after
              launch.
            </p>

            <ul className="about-facts reveal" style={delay(".24s")}>
              <li>
                <span>Based in</span>
                <strong>Kabul, Afghanistan</strong>
              </li>
              <li>
                <span>Working</span>
                <strong>Remote · Worldwide</strong>
              </li>
              <li>
                <span>Core stack</span>
                <strong>Django · React · Node.js · TypeScript</strong>
              </li>
              <li>
                <span>Flagship systems</span>
                <strong>{flagshipSystems.join(" · ")}</strong>
              </li>
              <li>
                <span>Languages</span>
                <strong>
                  {languages.map((l) => `${l.name} (${l.level})`).join(" · ")}
                </strong>
              </li>
              <li>
                <span>WhatsApp</span>
                <strong>+93 79 695 9949</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="about-journey">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> THE JOURNEY
            </span>
            Journey through
            <br />
            experience
          </h3>
          <ol className="journey-list">
            {journey.map((step, index) => (
              <li
                key={step.label}
                className="journey-row reveal"
                style={delay(`${index * 0.08}s`)}
              >
                <span className="journey-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="journey-label">{step.label}</p>
                  <h4>{step.title}</h4>
                  <p className="journey-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-focus">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> WHAT I DO
            </span>
            One developer,
            <br />
            the whole product
          </h3>
          <ul className="focus-list">
            {focusAreas.map((area, index) => (
              <li
                key={area.title}
                className="focus-row reveal"
                style={delay(`${index * 0.08}s`)}
              >
                <span className="focus-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="focus-main">
                  <h4>{area.title}</h4>
                  <p>{area.text}</p>
                </div>
                <span className="focus-stack">{area.stack}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-journey">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> HOW I WORK
            </span>
            From message
            <br />
            to launch
          </h3>
          <ol className="journey-list">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="journey-row reveal"
                style={delay(`${index * 0.08}s`)}
              >
                <span className="journey-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4>{step.title}</h4>
                  <p className="journey-text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-focus">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> PRINCIPLES
            </span>
            How I engineer
          </h3>
          <ul className="focus-list">
            {principles.map((item, index) => (
              <li
                key={item.title}
                className="focus-row reveal"
                style={delay(`${index * 0.08}s`)}
              >
                <span className="focus-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="focus-main">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-direction reveal">
          <p className="section-label">
            <span>—</span> DIRECTION
          </p>
          <p className="direction-text">
            I am finishing my Computer Science degree while growing{" "}
            <strong>Wakhan Technologies</strong> into the studio behind the
            systems Afghan and diaspora businesses run on — and taking that
            same standard to clients worldwide: complete products, honest
            quotes, software that keeps working.
          </p>
        </div>

        <blockquote className="about-philosophy reveal">
          <p>
            “Software earns trust the same way people do —{" "}
            <em>by working, every day,</em> without drama.”
          </p>
          <cite>— How I build</cite>
        </blockquote>

        <div className="about-next reveal">
          <span>Next — 03 / Skills</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

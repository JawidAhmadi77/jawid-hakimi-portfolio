import { useRef, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  Gem,
  Github,
  Handshake,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import WhyWorkWithMe from "./WhyWorkWithMe";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

/*
 * Genuine testimonials only. This list stays empty until a real client
 * gives feedback with permission — the trust layout below carries the
 * section honestly until then.
 */
const testimonials: {
  quote: string;
  name: string;
  role: string;
  project: string;
}[] = [];

const principles = [
  { icon: Gem, title: "Quality First", text: "Clean, maintainable, thoughtfully structured code." },
  { icon: MessagesSquare, title: "Clear Communication", text: "Discussions, expectations and progress kept understandable — in Pashto, Dari or English." },
  { icon: ShieldCheck, title: "Thoughtful Execution", text: "Technical requirements approached with care and attention to detail." },
  { icon: BadgeCheck, title: "Professional Responsibility", text: "Agreed scope, deadlines and responsibilities respected." },
  { icon: TrendingUp, title: "Continuous Improvement", text: "Always learning and improving development practices." },
];

export default function TestimonialsSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  return (
    <section id="testimonials" className="testimonials" ref={rootRef} aria-labelledby="testimonials-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>08</span> / TRUST &amp; FEEDBACK
          </p>
          <h2 id="testimonials-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Built on</span>
            </span>
            <span className="line">
              <span>
                <em>trust.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            Meaningful feedback and professional relationships built through
            collaboration, communication, and thoughtful development.
          </p>
        </header>

        {testimonials.length > 0 ? (
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <figure key={item.name} className="testimonial-card reveal">
                <blockquote>“{item.quote}”</blockquote>
                <figcaption>
                  <strong>{item.name}</strong>
                  <span>{item.role} · {item.project}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="trust-proof reveal">
            <Handshake aria-hidden="true" />
            <div>
              <h3>Proof before praise</h3>
              <p>
                Instead of invented reviews, judge the work itself — real
                systems, real screenshots, and the decisions behind them.
              </p>
              <div className="trust-links">
                <a href="#projects">See the projects <ArrowUpRight aria-hidden="true" /></a>
                <a href="#case-studies">Read the case studies <ArrowUpRight aria-hidden="true" /></a>
                <a className="trust-github" href="https://github.com/JawidAhmadi77" target="_blank" rel="noreferrer"><Github aria-hidden="true" /> Verify on GitHub <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        )}

        <div className="principles">
          <h3 className="about-subtitle reveal">
            <span className="section-label">
              <span>—</span> WORKING TOGETHER
            </span>
            Our core
            <br />
            principles
          </h3>
          <div className="principle-grid">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <article key={principle.title} className="principle-card reveal" style={delay(`${index * 0.07}s`)}>
                  <span className="core-index">{String(index + 1).padStart(2, "0")}</span>
                  <Icon aria-hidden="true" />
                  <h4>{principle.title}</h4>
                  <p>{principle.text}</p>
                </article>
              );
            })}
          </div>
        </div>

        <WhyWorkWithMe />

        <div className="service-cta reveal">
          <Rocket aria-hidden="true" className="cta-rocket" />
          <div>
            <p className="section-label"><span>—</span> START</p>
            <h3>Let's build something great together</h3>
            <p>
              Have a project in mind? Let's discuss your goals and explore
              how we can work together.
            </p>
          </div>
          <a
            className="btn btn-primary"
            href="https://wa.me/93796959949?text=Hello%20Jawid%2C%20I%20have%20a%20project%20in%20mind."
            target="_blank"
            rel="noreferrer"
          >
            Start a Conversation <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="about-next reveal">
          <span>Next — FAQ</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

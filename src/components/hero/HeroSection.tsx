import { useRef, type CSSProperties } from "react";
import { Sparkles } from "lucide-react";
import { profile, profileFacts } from "../../data/profile";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import { useReveal } from "../../hooks/useReveal";
import HeroActions from "./HeroActions";
import HeroPortrait from "./HeroPortrait";
import SocialLinks from "./SocialLinks";
import TechnologyBadges from "./TechnologyBadges";
import Marquee from "./Marquee";
import SplitChars from "../animations/SplitChars";

const delay = (value: string): CSSProperties => ({ "--d": value }) as CSSProperties;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(sectionRef, reducedMotion);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;
    const rect = section.getBoundingClientRect();
    section.style.setProperty(
      "--mx",
      `${((event.clientX - rect.left) / rect.width) * 100}%`,
    );
    section.style.setProperty(
      "--my",
      `${((event.clientY - rect.top) / rect.height) * 100}%`,
    );
  };

  return (
    <section
      className="hero"
      id="home"
      aria-labelledby="heroTitle"
      ref={sectionRef}
      onPointerMove={onPointerMove}
    >
      <div className="hero-bg" aria-hidden="true">
        <div className="glow glow-a" />
        <div className="glow glow-b" />
        <div className="glow glow-c" />
        <div className="grid-lines" />
        <div className="mouse-light" />
        <div className="ring ring-a" />
        <div className="ring ring-b" />
        <span className="particle p1" />
        <span className="particle p2" />
        <span className="particle p3" />
        <span className="particle p4" />
        <span className="particle p5" />
        <span className="particle p6" />
      </div>


      <p className="side-label" aria-hidden="true">
        Full Stack Developer — Kabul / Worldwide — Portfolio 2026
      </p>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="badge reveal" style={delay(".05s")}>
            <Sparkles aria-hidden="true" />
            Welcome to my Portfolio — 2026
          </p>

          <p className="hero-hi reveal" style={delay(".14s")}>
            Hi, I&rsquo;m
          </p>

          <h1
            className="hero-name"
            id="heroTitle"
            aria-label="Jawid Hakimi"
            style={delay(".22s")}
          >
            <span className="name-line">
              <SplitChars text="JAWID" className="name-inner" baseDelay={0.15} />
            </span>
            <br />
            <span className="name-line">
              <SplitChars
                text="HAKIMI"
                className="name-inner outline"
                baseDelay={0.42}
              />
            </span>
          </h1>
          <p className="hero-role reveal" style={delay(".32s")}>
            {profile.title}
          </p>
          <p className="hero-intro reveal" style={delay(".42s")}>
            I build <strong>modern, scalable web applications</strong>, custom{" "}
            <strong>management systems</strong>, mobile apps and{" "}
            <strong>AI chatbots</strong> for businesses — working remotely
            from Kabul, Afghanistan, for clients worldwide.
          </p>

          <HeroActions />
          <SocialLinks />
        </div>

        <HeroPortrait />
      </div>

      <div className="container hero-bottom reveal" style={delay(".8s")}>
        <ul
          className="hero-facts"
          style={delay(".76s")}
          aria-label="Profile highlights"
        >
          {profileFacts.map((fact) => (
            <li key={fact.strong}>
              <strong>{fact.strong}</strong> {fact.text}
            </li>
          ))}
        </ul>
        <div className="bottom-row">
          <TechnologyBadges />
          <a
            className="scroll-hint"
            href="#about"
            aria-label="Scroll down to About section"
            onClick={(event) => event.preventDefault()}
          >
            <span className="scroll-mouse" aria-hidden="true">
              <span />
            </span>
            Scroll down
          </a>
        </div>
      </div>
      <Marquee />
    </section>
  );
}

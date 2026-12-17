import { ArrowRight, MessageCircle } from "lucide-react";
import { profile } from "../../data/profile";
import MagneticButton from "../animations/MagneticButton";

export default function HeroActions() {
  return (
    <div className="hero-ctas reveal" style={{ "--d": ".54s" } as React.CSSProperties}>
      <MagneticButton className="btn btn-primary" href="#projects">
        Explore My Work
        <ArrowRight aria-hidden="true" />
      </MagneticButton>
      <MagneticButton
        className="btn btn-ghost"
        href={`${profile.whatsapp}?text=Hello%20Jawid%2C%20I%20would%20like%20to%20discuss%20a%20project.`}
        target="_blank"
        rel="noopener"
      >
        Let&rsquo;s Talk
        <MessageCircle aria-hidden="true" />
      </MagneticButton>
    </div>
  );
}

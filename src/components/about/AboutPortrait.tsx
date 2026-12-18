import { useEffect, useRef } from "react";
import portraitWebp from "../../assets/images/jawid-hakimi-portrait.webp";
import { useFinePointer, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * The exact original portrait from Phase 01, asymmetric editorial frame.
 * Subtle scroll parallax on desktop only; the portrait itself is never
 * hidden behind an entrance animation.
 */
export default function AboutPortrait() {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !finePointer || reducedMotion) return;
    let raf = 0;
    const update = () => {
      const rect = img.getBoundingClientRect();
      const progress =
        (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = Math.max(-14, Math.min(14, (progress - 0.5) * 28));
      img.style.transform = `translateY(${shift.toFixed(1)}px) scale(1.04)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      img.style.transform = "";
    };
  }, [finePointer, reducedMotion]);

  return (
    <figure className="about-portrait">
      <div className="about-portrait-glow" aria-hidden="true" />
      <span className="about-ghost" aria-hidden="true">
        JH
      </span>
      <div className="about-frame" aria-hidden="true" />
      <div className="about-portrait-clip">
        <img
          ref={imgRef}
          className="about-portrait-img"
          src={portraitWebp}
          alt="Jawid Hakimi, Full Stack Web Developer"
          width={960}
          height={1215}
          loading="eager"
          decoding="sync"
          onError={(event) => {
            event.currentTarget.src = "/portrait-fallback.webp";
          }}
        />
      </div>
      <figcaption className="about-caption">
        <span>JAWID HAKIMI</span>
        <span>Kabul, Afghanistan</span>
      </figcaption>
    </figure>
  );
}

import { useRef } from "react";
import portraitWebp from "../../assets/images/jawid-hakimi-portrait.webp";
import { useFinePointer, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * The original supplied portrait, untouched, on a transparent background.
 * It sits in normal document flow and is never hidden behind opacity —
 * the fix for the mobile portrait bug. Parallax is desktop-only.
 */
export default function HeroPortrait() {
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage || !enabled) return;
    const rect = stage.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-0.6, Math.min(0.6, v));
    const x = clamp((event.clientX - rect.left) / rect.width - 0.5);
    const y = clamp((event.clientY - rect.top) / rect.height - 0.5);
    stage.style.transform = `perspective(1200px) rotateY(${x * 5}deg) rotateX(${y * -4}deg)`;
    stage.style.setProperty("--px", `${(x + 0.5) * 100}%`);
    stage.style.setProperty("--py", `${(y + 0.5) * 100}%`);
    if (imgRef.current) {
      imgRef.current.style.transform = `translate(${x * -10}px, ${y * -7}px)`;
    }
  };

  const onLeave = () => {
    if (stageRef.current) stageRef.current.style.transform = "";
    if (imgRef.current) imgRef.current.style.transform = "";
  };

  return (
    <div className="hero-visual">
      <div
        className="portrait-stage"
        data-cursor="HELLO"
        ref={stageRef}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="portrait-glow" aria-hidden="true" />
        <div className="portrait-frame" aria-hidden="true" />
        <div className="portrait-ring" aria-hidden="true" />
        <span className="ghost-mark" aria-hidden="true">
          JH
        </span>
        <div className="portrait-light" aria-hidden="true" />
        <img
          ref={imgRef}
          className="portrait"
          src={portraitWebp}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/portrait-fallback.webp";
          }}
          alt="Jawid Hakimi, Full Stack Web Developer, in a black suit"
          width={960}
          height={1215}
          fetchPriority="high"
          loading="eager"
          decoding="sync"
        />
        <span className="orbit-badge" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <defs>
              <path
                id="orbitCircle"
                d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
              />
            </defs>
            <text>
              <textPath href="#orbitCircle">
                OPEN TO WORK • REMOTE WORLDWIDE •
              </textPath>
            </text>
          </svg>
          <span className="orbit-dot" />
        </span>
      </div>
    </div>
  );
}

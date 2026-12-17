import { useEffect } from "react";
import Lenis from "lenis";
import { usePrefersReducedMotion } from "./useMediaQuery";

/**
 * Lenis inertial smooth scroll — the scroll authority used by
 * award-winning portfolios. One lerp constant (0.09) shared with
 * the cursor so every motion feels like the same physics.
 * Disabled entirely under prefers-reduced-motion.
 */
export function useLenis() {
  const reducedMotion = usePrefersReducedMotion();
  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: false });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);
}

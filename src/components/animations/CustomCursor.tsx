import { useEffect, useRef } from "react";
import { useFinePointer, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

/**
 * Small dot + trailing violet ring. The native cursor stays visible, so
 * clicking, text selection and accessibility are never interfered with.
 * Desktop fine pointers only.
 */
export default function CustomCursor() {
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf: number | null = null;

    const loop = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
      const half = ring.offsetWidth / 2;
      ring.style.transform = `translate(${ringX - half}px, ${ringY - half}px)`;
      raf =
        Math.abs(mouseX - ringX) > 0.4 || Math.abs(mouseY - ringY) > 0.4
          ? requestAnimationFrame(loop)
          : null;
    };
    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      document.body.classList.add("cursor-on");
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      document.body.classList.toggle(
        "cursor-hover",
        Boolean(target.closest("a, button, .tech-strip li")),
      );
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      ring.dataset.label = labelled?.dataset.cursor ?? "";
      document.body.classList.toggle("cursor-labelled", Boolean(labelled));
    };
    const onLeave = () =>
      document.body.classList.remove("cursor-on", "cursor-hover", "cursor-labelled");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
      onLeave();
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;
  return (
    <>
      <div className="cursor-dot" ref={dotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={ringRef} aria-hidden="true" />
    </>
  );
}

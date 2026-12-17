import { useEffect, type RefObject } from "react";

/**
 * IntersectionObserver reveals. Elements move into place; they are never
 * hidden behind opacity, so content (and the portrait) cannot disappear.
 */
export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  reducedMotion: boolean,
): void {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const elements = root.querySelectorAll<HTMLElement>(".reveal");

    if (reducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );
    elements.forEach((el) => observer.observe(el));

    /* Safety net: nothing may stay offset if the observer is delayed. */
    const timer = window.setTimeout(
      () => elements.forEach((el) => el.classList.add("is-visible")),
      1800,
    );
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [rootRef, reducedMotion]);
}

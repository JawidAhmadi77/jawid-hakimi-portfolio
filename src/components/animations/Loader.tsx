import { useEffect, useRef, useState } from "react";

interface LoaderProps {
  onDone: () => void;
}

/**
 * Counter preloader (0 → 100) with a clip-path curtain exit.
 * The exit becomes the first beat of the hero choreography:
 * onDone fires as the curtain lifts, never after it.
 * Brief by design — under 1.2s, instant under reduced motion.
 */
export default function Loader({ onDone }: LoaderProps) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [count, setCount] = useState(reduced ? 100 : 0);
  const [done, setDone] = useState(reduced);
  const fired = useRef(false);

  useEffect(() => {
    if (reduced) {
      if (!fired.current) {
        fired.current = true;
        onDone();
      }
      return;
    }
    const start = Date.now();
    const duration = 900;
    const finish = () => {
      setCount(100);
      setDone(true);
      if (!fired.current) {
        fired.current = true;
        onDone();
      }
    };
    const interval = window.setInterval(() => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress >= 1) {
        window.clearInterval(interval);
        finish();
      }
    }, 30);
    /* Safety: the curtain can never trap the page. */
    const safety = window.setTimeout(finish, 1600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(safety);
    };
  }, [onDone, reduced]);

  return (
    <div className={`loader${done ? " loader-done" : ""}`} aria-hidden="true">
      <div className="loader-inner">
        <span className="loader-mark">JH</span>
        <span className="loader-name">JAWID HAKIMI</span>
        <span className="loader-count">{count}%</span>
        <span className="loader-bar">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </span>
      </div>
    </div>
  );
}

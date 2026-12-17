import { useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { useFinePointer, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

interface MagneticButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
}

/** Gentle magnetic pull + inner light. Touch devices keep a calm tap state. */
export default function MagneticButton({
  children,
  className,
  ...rest
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const finePointer = useFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reducedMotion;

  const onMove = (event: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !enabled) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--bx", `${(x / rect.width) * 100}%`);
    el.style.setProperty("--by", `${(y / rect.height) * 100}%`);
    const clamp = (v: number, min: number, max: number) =>
      Math.max(min, Math.min(max, v));
    const pullX = clamp((x / rect.width - 0.5) * 12, -6, 6);
    const pullY = clamp((y / rect.height - 0.5) * 10, -5, 5);
    el.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.03)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...rest}
    >
      {children}
    </a>
  );
}

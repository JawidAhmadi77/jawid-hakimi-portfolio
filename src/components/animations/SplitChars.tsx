import type { CSSProperties } from "react";

interface SplitCharsProps {
  text: string;
  className?: string;
  baseDelay?: number;
}

/** Masked per-character reveal, SplitText-style, without a library. */
export default function SplitChars({
  text,
  className,
  baseDelay = 0,
}: SplitCharsProps) {
  return (
    <span className={className} aria-hidden="true">
      {text.split("").map((char, index) => (
        <span className="char-mask" key={`${char}-${index}`}>
          <span
            className="char"
            style={
              { "--char-d": `${baseDelay + index * 0.045}s` } as CSSProperties
            }
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption { value: string; label: string; }

export default function LuxurySelect({ id, value, options, onChange }: {
  id: string; value: string; options: SelectOption[]; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = options.find((o) => o.value === value) ?? options[0];
  useEffect(() => {
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc); };
  }, []);
  return (
    <div className={`lux-select${open ? " open" : ""}`} ref={ref}>
      <button type="button" id={id} className="lux-select-btn" aria-haspopup="listbox" aria-expanded={open}
        onClick={() => setOpen(!open)}>
        <span>{current.label}</span>
        <ChevronDown aria-hidden="true" className="lux-select-chev" />
      </button>
      {open && (
        <ul className="lux-select-menu" role="listbox" aria-labelledby={id}>
          {options.map((option) => (
            <li key={option.value || option.label}>
              <button type="button" role="option" aria-selected={option.value === value}
                className={option.value === value ? "active" : ""}
                onClick={() => { onChange(option.value); setOpen(false); }}>
                <span>{option.label}</span>
                {option.value === value && <Check aria-hidden="true" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

import LuxurySelect from "./LuxurySelect";
import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

type Fields = {
  name: string;
  email: string;
  type: string;
  description: string;
  budget: string;
  timeline: string;
  company: string;
};

const initial: Fields = {
  name: "",
  email: "",
  type: "Management System",
  description: "",
  budget: "",
  timeline: "",
  company: "",
};

export default function ContactSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);

  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof Fields) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    setFields((prev) => ({ ...prev, [key]: event.target.value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSent(false);
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = "Please enter a valid email address.";
    if (fields.description.trim().length < 10)
      next.description = "Tell me a little more about the project (at least 10 characters).";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const message = () =>
    [
      `Hello Jawid, I'm ${fields.name.trim()}.`,
      `Project type: ${fields.type}`,
      fields.budget && `Budget: ${fields.budget}`,
      fields.timeline && `Timeline: ${fields.timeline}`,
      fields.company.trim() && `Company / website: ${fields.company.trim()}`,
      `Email: ${fields.email.trim()}`,
      "",
      fields.description.trim(),
    ]
      .filter(Boolean)
      .join("\n");

  const submitWhatsApp = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    window.open(
      `https://wa.me/93796959949?text=${encodeURIComponent(message())}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  };

  const submitEmail = async () => {
    if (!validate()) return;
    try {
      const res = await fetch("https://formsubmit.co/ajax/ahmadijawid347@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name, email: fields.email,
          _subject: `Project inquiry — ${fields.type}`,
          message: message(),
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setSent(true);
    } catch {
      window.location.href = `mailto:ahmadijawid347@gmail.com?subject=${encodeURIComponent(
        `Project inquiry — ${fields.type}`,
      )}&body=${encodeURIComponent(message())}`;
      setSent(true);
    }
  };

  const fieldError = (key: keyof Fields) =>
    errors[key] ? (
      <p className="field-error" id={`error-${key}`} role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="contact" className="contact" ref={rootRef} aria-labelledby="contact-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>09</span> / CONTACT
          </p>
          <h2 id="contact-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Let's build</span>
            </span>
            <span className="line">
              <span>
                something <em>great.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            Have an idea, a product to build, or a technical challenge to
            solve? Tell me what you're working on — let's explore how we can
            make it happen.
          </p>
          <p className="availability reveal" style={delay(".22s")}>
            <span className="availability-dot" aria-hidden="true" />
            Available for freelance &amp; remote work — Kabul, Afghanistan,
            working worldwide.
          </p>
        </header>

        <div className="contact-grid">
          <form className="inquiry-form reveal" onSubmit={submitWhatsApp} noValidate>
            <div className="field">
              <label htmlFor="field-name">Full Name *</label>
              <input
                id="field-name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={fields.name}
                onChange={set("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "error-name" : undefined}
              />
              {fieldError("name")}
            </div>
            <div className="field">
              <label htmlFor="field-email">Email Address *</label>
              <input
                id="field-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={fields.email}
                onChange={set("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "error-email" : undefined}
              />
              {fieldError("email")}
            </div>
            <div className="field">
              <label htmlFor="field-type">Project Type *</label>
              <LuxurySelect id="field-type" value={fields.type} onChange={(v) => setFields((f) => ({ ...f, type: v }))}
                  options={["Management System","Full Stack Web Development","Frontend Development","Backend Development","API Development & Integration","Mobile App Development","UI/UX Design","Digital Marketing & AI","Other"].map((o) => ({ value: o, label: o }))} />
            </div>
            <div className="field">
              <label htmlFor="field-description">Project Description *</label>
              <textarea
                id="field-description"
                rows={5}
                placeholder="What are you building? Who is it for? What must it do?"
                value={fields.description}
                onChange={set("description")}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? "error-description" : undefined}
              />
              {fieldError("description")}
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="field-budget">Budget Range <span>(optional)</span></label>
                <LuxurySelect id="field-budget" value={fields.budget} onChange={(v) => setFields((f) => ({ ...f, budget: v }))}
                  options={[{ value: "", label: "Prefer not to say" }, ...["Under $300","$300 – $750","$750 – $2,000","$2,000+"].map((o) => ({ value: o, label: o }))]} />
              </div>
              <div className="field">
                <label htmlFor="field-timeline">Expected Timeline <span>(optional)</span></label>
                <LuxurySelect id="field-timeline" value={fields.timeline} onChange={(v) => setFields((f) => ({ ...f, timeline: v }))}
                  options={[{ value: "", label: "Flexible" }, ...["Under 2 weeks","2 – 4 weeks","1 – 3 months","3+ months"].map((o) => ({ value: o, label: o }))]} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="field-company">Company or Website URL <span>(optional)</span></label>
              <input
                id="field-company"
                type="text"
                autoComplete="organization"
                placeholder="Company name or https://…"
                value={fields.company}
                onChange={set("company")}
              />
            </div>

            {sent && (
              <p className="form-success" role="status">
                <CheckCircle2 aria-hidden="true" />
                Your message is ready in the app that opened — press send there
                and it reaches me directly.
              </p>
            )}

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                <MessageCircle aria-hidden="true" /> Send via WhatsApp
              </button>
              <button type="button" className="btn btn-ghost" onClick={submitEmail}>
                <Send aria-hidden="true" /> Send Message
              </button>
            </div>
            <p className="form-note">
              No account needed. The form prepares your message and opens
              WhatsApp or your email app — nothing is stored on this site.
            </p>
          </form>

          <aside className="contact-side reveal" style={delay(".12s")}>
            <p className="section-label"><span>—</span> DIRECT</p>
            <ul className="contact-list">
              <li>
                <MessageCircle aria-hidden="true" />
                <div>
                  <span>WhatsApp</span>
                  <a href="https://wa.me/93796959949" target="_blank" rel="noreferrer">
                    +93 79 695 9949
                  </a>
                </div>
              </li>
              <li>
                <Mail aria-hidden="true" />
                <div>
                  <span>Email</span>
                  <a href="mailto:ahmadijawid347@gmail.com">ahmadijawid347@gmail.com</a>
                </div>
              </li>
              <li>
                <Linkedin aria-hidden="true" />
                <div>
                  <span>LinkedIn</span>
                  <a href="https://www.linkedin.com/in/jawid-ahmadi-5a63793ab/" target="_blank" rel="noreferrer">
                    Jawid Ahmadi
                  </a>
                </div>
              </li>
              <li>
                <Github aria-hidden="true" />
                <div>
                  <span>GitHub</span>
                  <a href="https://github.com/JawidAhmadi77" target="_blank" rel="noreferrer">
                    JawidAhmadi77
                  </a>
                </div>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <div>
                  <span>Location</span>
                  <strong>Kabul, Afghanistan · Remote worldwide</strong>
                </div>
              </li>
            </ul>
            <div className="contact-languages">
              <p className="section-label"><span>—</span> LANGUAGES</p>
              <p>Pashto (Native) · Dari (Fluent) · English (Professional working)</p>
            </div>
          </aside>
        </div>

        <div className="contact-closing reveal">
          <h3>
            Good ideas start with <em>a conversation.</em>
          </h3>
          <p>Let's discuss what you're building.</p>
          <a
            className="btn btn-primary"
            href="https://wa.me/93796959949?text=Hello%20Jawid%2C%20let%27s%20discuss%20what%20I%27m%20building."
            target="_blank"
            rel="noreferrer"
          >
            Start the Conversation <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

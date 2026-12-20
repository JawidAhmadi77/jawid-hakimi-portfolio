import { useRef, useState, type CSSProperties } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useReveal } from "../../hooks/useReveal";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

/* Honest answers only — no invented prices, timelines or guarantees. */
const faqs = [
  {
    question: "How is the price decided?",
    answer:
      "Every project is different, so I first understand what your business actually needs. Then you receive a clear written quote and scope before any work begins — the price and deliverables are settled first, with no surprises later.",
  },
  {
    question: "How long does a system take?",
    answer:
      "It depends on the size of the system — a focused tool is faster than a full management system with an Android companion. After our discussion I give you an honest timeline in the written quote, and you see live demos while it is being built.",
  },
  {
    question: "Does it work without internet?",
    answer:
      "Yes. My systems are offline-first: they run on your own computer or local network and keep working when the internet does not. When you need remote access, the same system can run online on a server.",
  },
  {
    question: "Which languages do you work in?",
    answer:
      "Systems speak Pashto and English side by side, so your team works in the language they think in. And you can talk to me directly in Pashto, Dari or English — whichever is easiest for you.",
  },
  {
    question: "What support do I get after delivery?",
    answer:
      "I install the system and train your team to run it from day one. After launch I stay available for support, fixes and improvements — the person who built your system is the person who answers you.",
  },
  {
    question: "How do we start?",
    answer:
      "Send me a WhatsApp message describing your business. We discuss what you need, I send a written quote, you approve the design in Figma, then I build it with live demos along the way — finishing with installation and team training.",
  },
];

export default function FaqSection() {
  const rootRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  useReveal(rootRef, reducedMotion);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="faq" ref={rootRef} aria-labelledby="faq-title">
      <div className="container">
        <header className="about-head">
          <p className="section-label reveal">
            <span>—</span> FAQ
          </p>
          <h2 id="faq-title" className="about-title reveal" style={delay(".08s")}>
            <span className="line">
              <span>Questions,</span>
            </span>
            <span className="line">
              <span>
                answered <em>honestly.</em>
              </span>
            </span>
          </h2>
          <p className="about-lede reveal" style={delay(".16s")}>
            The things every client asks before starting — answered plainly,
            before you spend anything.
          </p>
        </header>

        <div className="faq-list">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`faq-item reveal${open ? " is-open" : ""}`}
                style={delay(`${index * 0.06}s`)}
              >
                <h3>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span className="faq-num">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="faq-question-text">{faq.question}</span>
                    <span className="faq-chevron" aria-hidden="true">
                      <ChevronDown />
                    </span>
                  </button>
                </h3>
                <div
                  className="faq-panel"
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  aria-hidden={!open}
                >
                  <div className="faq-panel-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="faq-cta reveal">
          <p>Still have a question?</p>
          <a
            className="btn btn-primary"
            href="https://wa.me/93796959949?text=Hello%20Jawid%2C%20I%20have%20a%20question%20about%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            Ask on WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="about-next reveal">
          <span>Next — 09 / Contact</span>
          <ArrowDownRight aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

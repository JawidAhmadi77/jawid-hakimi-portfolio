import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Building2,
  CalendarCheck,
  ChevronDown,
  Clock,
  Code2,
  GraduationCap,
  Languages,
  MessageCircle,
  Send,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from "lucide-react";

const WA =
  "https://wa.me/93796959949?text=" +
  encodeURIComponent(
    "Hello Jawid, I want an AI chatbot for my website. Please tell me how we start.",
  );

interface Message {
  from: "bot" | "user";
  text: string;
}

const quickQuestions = [
  "What are your opening hours?",
  "Can I book a table for tonight?",
  "Do you deliver?",
  "سلام، مینو لرئ؟",
];

/* Local fallback answers for the sample demo business, used only if the
   live AI endpoint is unreachable — the demo never goes silent. */
function demoAnswer(raw: string): string {
  const q = raw.toLowerCase();
  if (/(hour|open|close|وخت|ساعت)/.test(q))
    return "We're open every day from 11:00 AM to 11:00 PM. Would you like to book a table?";
  if (/(book|table|reserve|ریزرو|بک)/.test(q))
    return "Of course! Tell me your name, the time, and how many guests — I'll pass your booking straight to the team on WhatsApp.";
  if (/(deliver|delivery|رسول|ډیلیوري)/.test(q))
    return "Yes, we deliver within the city. Share your address and order, and the team will confirm on WhatsApp.";
  if (/(menu|food|price|مینو|بیه|قیمت)/.test(q))
    return "Our menu has grilled kebabs, qabuli palaw, burgers and fresh juices. Tell me what you like and I'll help you order.";
  if (/(سلام|hello|hi|salam)/.test(q))
    return "سلام! زه د دې رستورانت مرستیال یم. د مینو، بکینګ یا ډیلیوري په اړه پوښتنه وکړئ.";
  return "Good question! In a real installation I answer from your business information — menu, hours, prices and bookings — and hand anything else to you on WhatsApp.";
}

function DemoChat() {
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Hello! I'm the AI assistant for this sample restaurant. Ask me about the menu, opening hours or booking a table — in English, Pashto or Dari.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    setMessages((prev) => [...prev, { from: "user", text: clean }]);
    setInput("");
    setTyping(true);
    const history = [...messages, { from: "user" as const, text: clean }]
      .slice(1)
      .slice(-10)
      .map((m) => ({ role: m.from === "user" ? "user" : "model", text: m.text }));
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history, mode: "demo" }),
    })
      .then(async (res) => {
        if (!res.ok || !res.body) throw new Error("ai unavailable");
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let reply = "";
        setMessages((prev) => [...prev, { from: "bot", text: "" }]);
        setTyping(false);
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          const current = reply;
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { from: "bot", text: current };
            return next;
          });
        }
        if (!reply.trim()) throw new Error("empty");
      })
      .catch(() => {
        setMessages((prev) => {
          const trimmed =
            prev[prev.length - 1]?.from === "bot" && !prev[prev.length - 1].text
              ? prev.slice(0, -1)
              : prev;
          return [...trimmed, { from: "bot", text: demoAnswer(clean) }];
        });
        setTyping(false);
      });
  };

  return (
    <section className="demo-panel" aria-label="Live AI chatbot demo">
      <header className="chat-head demo-head">
        <span className="chat-avatar" aria-hidden="true">
          <Bot aria-hidden="true" />
        </span>
        <div>
          <strong>Sample Restaurant — AI Assistant</strong>
          <p>
            <span className="chat-dot" aria-hidden="true" /> Live demo — try it now
          </p>
        </div>
        <span className="demo-badge">DEMO</span>
      </header>

      <div className="chat-messages demo-messages" ref={listRef} aria-live="polite">
        {messages.map((message, index) => (
          <p key={index} className={`chat-bubble ${message.from}`}>
            {message.text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
            )}
          </p>
        ))}
        {typing && (
          <p className="chat-bubble bot chat-typing" aria-label="Assistant is typing">
            <span /><span /><span />
          </p>
        )}
      </div>

      <div className="chat-quick demo-quick">
        {quickQuestions.map((question) => (
          <button key={question} type="button" onClick={() => send(question)}>
            {question}
          </button>
        ))}
      </div>

      <form
        className="chat-form demo-form"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <label className="sr-only" htmlFor="demo-chat-input">
          Ask the demo assistant
        </label>
        <input
          id="demo-chat-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask like a customer would…"
          autoComplete="off"
        />
        <button type="submit" aria-label="Send message">
          <Send aria-hidden="true" />
        </button>
      </form>
      <p className="demo-note">
        This is a sample business. Yours answers from your own menu, services,
        hours and prices.
      </p>
    </section>
  );
}

const features = [
  {
    icon: Clock,
    color: "#f59e0b",
    glow: "rgba(245,158,11,.5)",
    title: "Answers customers 24/7",
    text: "Nights, weekends, busy hours — every visitor gets an instant, polite answer instead of silence.",
  },
  {
    icon: Sparkles,
    color: "#a78bfa",
    glow: "rgba(167,139,250,.55)",
    title: "Trained on your business",
    text: "Your services, menu, hours, prices and policies. It answers from your information — not guesses.",
  },
  {
    icon: Languages,
    color: "#38bdf8",
    glow: "rgba(56,189,248,.5)",
    title: "Pashto · Dari · English",
    text: "Customers write in their own language and get answered in the same language.",
  },
  {
    icon: MessageCircle,
    color: "#34d399",
    glow: "rgba(52,211,153,.5)",
    title: "Leads land on WhatsApp",
    text: "Bookings, orders and serious enquiries are handed to you on WhatsApp, ready to close.",
  },
  {
    icon: Code2,
    color: "#f472b6",
    glow: "rgba(244,114,182,.5)",
    title: "One script to install",
    text: "A single line added to your website. No redesign, no new platform, works on your current site.",
  },
  {
    icon: CalendarCheck,
    color: "#facc15",
    glow: "rgba(250,204,21,.45)",
    title: "Bookings & enquiries",
    text: "Tables, appointments, course admissions, product questions — captured while you work.",
  },
];

const steps = [
  {
    title: "Tell me about your business",
    text: "Send your services, menu or price list on WhatsApp. That's all I need to start.",
  },
  {
    title: "I build & train your assistant",
    text: "Your chatbot learns your information, your languages and your tone — you test it live before launch.",
  },
  {
    title: "One script, and it's live",
    text: "We add one line to your website. Customers chat, you receive the leads on WhatsApp.",
  },
];

const useCases = [
  { icon: UtensilsCrossed, color: "#f59e0b", title: "Restaurants & cafés", text: "Menu questions, table bookings, delivery orders — answered instantly, even at midnight." },
  { icon: Stethoscope, color: "#38bdf8", title: "Clinics & pharmacies", text: "Opening hours, services, appointment requests — without tying up your front desk." },
  { icon: ShoppingBag, color: "#f472b6", title: "Shops & online stores", text: "Product, price and delivery questions answered while visitors are ready to buy." },
  { icon: GraduationCap, color: "#a78bfa", title: "Institutes & courses", text: "Course details, fees and admission enquiries captured from every interested student." },
  { icon: Building2, color: "#34d399", title: "Services & offices", text: "Quotes, availability and first questions handled before they reach your inbox." },
];

const faqs = [
  {
    q: "Does it work on my current website?",
    a: "Yes. It installs with one script line on almost any website — no redesign and no platform change. If you don't have a website yet, I can build one with the chatbot included.",
  },
  {
    q: "What does it answer from?",
    a: "Only your business information: services, menu, hours, prices and policies that you provide. For anything outside that, it politely hands the customer to you on WhatsApp instead of guessing.",
  },
  {
    q: "Which languages does it speak?",
    a: "Pashto, Dari and English. Customers write in their language and are answered in the same one.",
  },
  {
    q: "How is the price decided?",
    a: "Every business is different, so you receive a clear written quote before any work begins — setup and support settled first, with no surprises later.",
  },
  {
    q: "What if it can't answer something?",
    a: "It says so honestly and offers your WhatsApp, so the customer still reaches you. You never lose the enquiry.",
  },
];

export default function AiChatbotProductPage() {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "AI Chatbot for Your Website | Jawid Hakimi";
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.content = content;
    };
    const description =
      "An AI chatbot for your website that answers customers 24/7 in Pashto, Dari and English, trained on your business, with leads delivered to WhatsApp.";
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', "AI Chatbot for Your Website | Jawid Hakimi");
    setMeta('meta[property="og:description"]', description);
    window.scrollTo(0, 0);
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="product-page">
      <div className="container">
        <a className="detail-back" href="/#services">
          <ArrowLeft aria-hidden="true" /> Back to portfolio
        </a>

        <div className="product-hero">
          <div className="product-hero-copy">
            <p className="section-label">
              <span>—</span> PRODUCT · AI CHATBOT
            </p>
            <h1 className="detail-title product-title">
              AI Chatbot for <em>your website.</em>
            </h1>
            <p className="about-lede">
              Your customers ask questions at midnight. Your website should
              answer. This assistant replies instantly — in Pashto, Dari and
              English — trained on your business, and sends bookings and
              enquiries straight to your WhatsApp.
            </p>
            <div className="hero-ctas product-ctas">
              <a className="btn btn-primary" href={WA} target="_blank" rel="noreferrer">
                Get it for my business <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="#demo">
                Try the live demo
              </a>
            </div>
            <ul className="product-proof">
              <li><Clock aria-hidden="true" /> Answers 24/7</li>
              <li><Languages aria-hidden="true" /> Pashto · Dari · English</li>
              <li><Code2 aria-hidden="true" /> One-script install</li>
            </ul>
          </div>
          <div id="demo" className="product-demo-wrap">
            <span className="demo-float demo-float-247"><Clock aria-hidden="true" /> Answers 24/7</span>
            <span className="demo-float demo-float-lang"><Languages aria-hidden="true" /> Pashto · Dari · English</span>
            <span className="demo-float demo-float-wa"><MessageCircle aria-hidden="true" /> Leads → WhatsApp</span>
            <div className="demo-chrome" aria-hidden="true"><i /><i /><i /><span>yourwebsite.com</span></div>
            <DemoChat />
          </div>
        </div>

        <section className="detail-section" aria-labelledby="product-features">
          <p className="section-label"><span>01</span> / WHAT IT DOES</p>
          <h2 id="product-features" className="product-h2">
            Built to turn visitors into <em>customers.</em>
          </h2>
          <div className="why-grid product-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="why-card"
                  style={{ "--why-color": feature.color, "--why-glow": feature.glow } as CSSProperties}
                >
                  <span className="why-icon"><Icon aria-hidden="true" /></span>
                  <span className="core-index">{String(index + 1).padStart(2, "0")}</span>
                  <h4>{feature.title}</h4>
                  <p>{feature.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="detail-section" aria-labelledby="product-how">
          <p className="section-label"><span>02</span> / HOW IT WORKS</p>
          <h2 id="product-how" className="product-h2">
            Live in <em>three steps.</em>
          </h2>
          <ol className="arch-flow product-steps">
            {steps.map((step, index) => (
              <li key={step.title} className="product-step">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="detail-section" aria-labelledby="product-uses">
          <p className="section-label"><span>03</span> / WHO IT'S FOR</p>
          <h2 id="product-uses" className="product-h2">
            Made for businesses that <em>get asked.</em>
          </h2>
          <div className="product-uses">
            {useCases.map((use) => {
              const Icon = use.icon;
              return (
                <article key={use.title} className="product-use">
                  <span className="product-use-icon" style={{ color: use.color }}>
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{use.title}</h3>
                    <p>{use.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="detail-section" aria-labelledby="product-faq">
          <p className="section-label"><span>04</span> / QUESTIONS</p>
          <h2 id="product-faq" className="product-h2">
            Before you <em>ask.</em>
          </h2>
          <div className="faq-list product-faq">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.q} className={`faq-item${open ? " is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={open}
                    aria-controls={`product-faq-${index}`}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span className="faq-num">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-question-text">{faq.q}</span>
                    <span className="faq-chevron"><ChevronDown aria-hidden="true" /></span>
                  </button>
                  <div id={`product-faq-${index}`} className="faq-panel" role="region">
                    <div className="faq-panel-inner"><p>{faq.a}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="product-cta-panel">
          <h2>
            Your next customer is asking <em>right now.</em>
          </h2>
          <p>
            Message me on WhatsApp with your business name and website — I'll
            show you exactly how your assistant would answer your customers,
            with a clear written quote before any work begins.
          </p>
          <div className="hero-ctas product-ctas">
            <a className="btn btn-primary" href={WA} target="_blank" rel="noreferrer">
              Start on WhatsApp <ArrowUpRight aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="/#projects">
              See my other work <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

import { useEffect, useRef, useState } from "react";
import { Briefcase, FolderKanban, MapPin, MessageCircle, Rocket, Send, Sparkles, X } from "lucide-react";

interface Message {
  from: "bot" | "user";
  text: string;
}

const quickQuestions = [
  { label: "What services do you offer?", Icon: Briefcase },
  { label: "Show me your projects", Icon: FolderKanban },
  { label: "I want an AI chatbot", Icon: Sparkles },
  { label: "How do we start?", Icon: Rocket },
  { label: "Where are you based?", Icon: MapPin },
];

const followUps = [
  "How much does a chatbot cost?",
  "Can I see a live demo?",
  "How do we start?",
];

function answerFor(raw: string): string {
  const q = raw.toLowerCase();
  if (/(price|cost|how much|rate|بیه|قیمت)/.test(q))
    return "Every project is scoped individually, so Jawid sends a clear written quote before any work starts — no surprises. Tell him about your project on WhatsApp and he will quote it exactly.";
  if (/(service|offer|do you do|خدمت)/.test(q))
    return "Jawid builds management systems (hospital, institute, supermarket, restaurant), full-stack web apps with React & Django, mobile apps with Flutter, UI/UX in Figma, and AI chatbots like me.";
  if (/(project|work|portfolio|system|پروژه)/.test(q))
    return "His flagship systems are Hospital PRO, Institute PRO, SuperMarket PRO and Restaurant PRO — online & offline, Pashto & English, with Android companion apps. Scroll to Projects, or ask for a live demo on WhatsApp.";
  if (/(start|begin|hire|process|شروع)/.test(q))
    return "Simple: message Jawid on WhatsApp, discuss your idea, get a written quote, approve the design, then he builds with live demos and installs, trains and supports after launch.";
  if (/(where|location|based|kabul|چیرته)/.test(q))
    return "Jawid is based in Kabul, Afghanistan and works remotely with clients worldwide. He replies in Pashto, Dari or English.";
  if (/(contact|whatsapp|email|phone|اړیکه)/.test(q))
    return "WhatsApp: +93 79 695 9949 · Email: ahmadijawid347@gmail.com. Tap the green button below to chat directly.";
  if (/(chatbot|ai assistant|چټ)/.test(q))
    return "Yes — Jawid builds AI chatbots like me for websites: trained on your business, answering customers 24/7 in Pashto, Dari and English, with leads sent to your WhatsApp. See the live demo at /products/ai-chatbot, or message him on WhatsApp to get yours.";
  if (/(demo|see|watch)/.test(q))
    return "Every system has a demo video on its page — try /projects/hospital-pro — and the AI chatbot demo lives at /products/ai-chatbot. For a personal live demo, message Jawid on WhatsApp.";
  if (/(hello|hi|salam|سلام)/.test(q))
    return "Hello! I am Jawid's assistant. Ask me about his services, projects, or how to start a project.";
  if (/(who|jawid|about|څوک)/.test(q))
    return "Jawid Hakimi is a Full Stack Developer (React & Django), founder of Wakhan Technologies, and a final-year Computer Science student at Kabul Polytechnic University.";
  return "Good question — Jawid can answer that best himself. Tap the WhatsApp button below, or ask me about services, projects, or how to start.";
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      from: "bot",
      text: "Hello! I'm Jawid's assistant. Ask me about his services and projects — or tap a question below.",
    },
  ]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const close = () => {
    setClosing(true);
    window.setTimeout(() => { setOpen(false); setClosing(false); }, 320);
  };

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
    // Real AI streaming (/api/chat on Vercel); smart local answers as fallback.
    fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ history }),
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
        setAnswered(true);
      })
      .catch(() => {
        setMessages((prev) => {
          const trimmed =
            prev[prev.length - 1]?.from === "bot" && !prev[prev.length - 1].text
              ? prev.slice(0, -1)
              : prev;
          setAnswered(true);
          return [...trimmed, { from: "bot", text: answerFor(clean) }];
        });
        setTyping(false);
      });
  };

  return (
    <div className="chatbot">
      {open && (
        <section className={`chat-panel${closing ? " closing" : ""}`} aria-label="Chat with Jawid's assistant">
          <header className="chat-head">
            <span className="chat-avatar" aria-hidden="true">JH</span>
            <div>
              <strong>Jawid's AI Assistant</strong>
              <p><span className="chat-dot" aria-hidden="true" /> Online · AI · replies instantly</p>
            </div>
            <button type="button" className="chat-close" onClick={close} aria-label="Close chat">
              <X aria-hidden="true" />
            </button>
          </header>

          <div className="chat-messages" ref={listRef} aria-live="polite">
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

          <div className="chat-quick">
            {(answered ? followUps.map((label) => ({ label, Icon: Sparkles })) : quickQuestions).map(({ label, Icon }) => (
              <button key={label} type="button" onClick={() => send(label)}>
                <Icon aria-hidden="true" /> {label}
              </button>
            ))}
          </div>

          <form
            className="chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              send(input);
            }}
          >
            <label className="sr-only" htmlFor="chat-input">Type your message</label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about services, projects…"
              autoComplete="off"
            />
            <button type="submit" aria-label="Send message">
              <Send aria-hidden="true" />
            </button>
          </form>

          <a
            className="chat-whatsapp"
            href="https://wa.me/93796959949?text=Hello%20Jawid%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noreferrer"
          >
            Continue on WhatsApp
          </a>
        </section>
      )}

      <button
        type="button"
        className="chat-launcher"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-label={open ? "Close chat" : "Open chat with Jawid's assistant"}
      >
        {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
        {!open && <span className="chat-launcher-label">Ask AI</span>}
        {!open && <span className="chat-badge" aria-hidden="true">1</span>}
        {!open && <span className="chat-online-dot" aria-hidden="true" />}
      </button>
    </div>
  );
}

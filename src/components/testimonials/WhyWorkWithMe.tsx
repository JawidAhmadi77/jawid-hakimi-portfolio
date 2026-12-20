import type { CSSProperties } from "react";
import {
  DatabaseBackup,
  GraduationCap,
  Languages,
  Lock,
  ReceiptText,
  WifiOff,
} from "lucide-react";

const delay = (value: string): CSSProperties =>
  ({ "--d": value }) as CSSProperties;

/*
 * Concrete, verifiable reasons — every claim here is visible in the
 * systems above. No invented numbers, clients or guarantees.
 */
const reasons = [
  {
    icon: WifiOff,
    color: "#f59e0b",
    glow: "rgba(245,158,11,.35)",
    title: "Works without internet",
    text: "Systems run offline on your own computer or local network, and online when you need reach. Your business never stops because the connection did.",
  },
  {
    icon: Languages,
    color: "#38bdf8",
    glow: "rgba(56,189,248,.35)",
    title: "Pashto & English",
    text: "Interfaces speak your team's language, so staff learn fast and make fewer mistakes — and you can talk to me in Pashto, Dari or English.",
  },
  {
    icon: Lock,
    color: "#f472b6",
    glow: "rgba(244,114,182,.35)",
    title: "PIN security & audit logs",
    text: "Every sensitive action is tied to a person from day one. Records stay accountable, not guessable.",
  },
  {
    icon: DatabaseBackup,
    color: "#34d399",
    glow: "rgba(52,211,153,.35)",
    title: "Backups built in",
    text: "Your records are protected with backup and restore from the first version — not added after something goes wrong.",
  },
  {
    icon: GraduationCap,
    color: "#a78bfa",
    glow: "rgba(167,139,250,.4)",
    title: "Install, training & support",
    text: "I install the system, train your team to run it from day one, and stay available after launch. One developer, end to end.",
  },
  {
    icon: ReceiptText,
    color: "#facc15",
    glow: "rgba(250,204,21,.32)",
    title: "Written quote first",
    text: "Price and scope are agreed in writing before any work begins, with live demos while building — no surprises, no black box.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <div className="why-me">
      <h3 className="about-subtitle reveal">
        <span className="section-label">
          <span>—</span> WHY WORK WITH ME
        </span>
        Proof you can
        <br />
        check yourself
      </h3>
      <div className="why-grid">
        {reasons.map((reason, index) => {
          const Icon = reason.icon;
          return (
            <article
              key={reason.title}
              className="why-card reveal"
              style={
                {
                  ...delay(`${index * 0.07}s`),
                  "--why-color": reason.color,
                  "--why-glow": reason.glow,
                } as CSSProperties
              }
            >
              <span className="why-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="core-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h4>{reason.title}</h4>
              <p>{reason.text}</p>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import {
  WifiOff, Network, Lock, ScrollText, PenTool, Clapperboard, Sparkles,
  Megaphone, Package, Database, RefreshCcw, Globe, Smartphone, Bot, Palette, Workflow,
  Languages, MonitorSmartphone, LayoutDashboard,
  type LucideIcon,
} from "lucide-react";
import { brandIcons } from "../data/brandIcons";

/* Concept pills get a real icon in its own colour, like brand pills. */
const conceptIcons: Record<string, { icon: LucideIcon; color: string }> = {
  "Offline-First": { icon: WifiOff, color: "#f59e0b" },
  "Local Network": { icon: Network, color: "#38bdf8" },
  "PIN Security": { icon: Lock, color: "#f472b6" },
  "Audit Logs": { icon: ScrollText, color: "#a78bfa" },
  "UI/UX Design": { icon: PenTool, color: "#fb7185" },
  CapCut: { icon: Clapperboard, color: "#22d3ee" },
  "AI Video": { icon: Sparkles, color: "#c084fc" },
  SMM: { icon: Megaphone, color: "#34d399" },
  "APK Delivery": { icon: Package, color: "#a3e635" },
  "Backup & Restore": { icon: RefreshCcw, color: "#fbbf24" },
  "REST APIs": { icon: Globe, color: "#60a5fa" },
  "Android App": { icon: Smartphone, color: "#4ade80" },
  "AI Chatbots": { icon: Bot, color: "#e879f9" },
  Database: { icon: Database, color: "#facc15" },
  CSS: { icon: Palette, color: "#1572b6" },
  "AI Automation": { icon: Workflow, color: "#2dd4bf" },
  Pashto: { icon: Languages, color: "#fbbf24" },
  Responsive: { icon: MonitorSmartphone, color: "#38bdf8" },
  "UI/UX": { icon: PenTool, color: "#fb7185" },
  "Web Design": { icon: LayoutDashboard, color: "#a78bfa" },
};

export default function ToolPills({ tools }: { tools: string[] }) {
  return (
    <ul className="tool-pills">
      {tools.map((tool) => {
        const brand = brandIcons[tool];
        const concept = conceptIcons[tool];
        const ConceptIcon = concept?.icon;
        return (
          <li key={tool}>
            {brand && (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="pill-icon">
                <path d={brand.path} fill={brand.color} />
              </svg>
            )}
            {!brand && ConceptIcon && (
              <ConceptIcon
                aria-hidden="true"
                className="pill-icon"
                style={{ color: concept.color }}
                strokeWidth={2.4}
              />
            )}
            {tool}
          </li>
        );
      })}
    </ul>
  );
}

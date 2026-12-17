import { Github, Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";
import { profile, socialLinks } from "../../data/profile";
import { useKabulTime } from "../../hooks/useKabulTime";

const icons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  WhatsApp: MessageCircle,
  Email: Mail,
} as const;

export default function SocialLinks() {
  const kabulTime = useKabulTime();
  return (
    <div
      className="hero-social reveal"
      style={{ "--d": ".66s" } as React.CSSProperties}
    >
      <ul className="socials" aria-label="Social links">
        {socialLinks.map((link) => {
          const Icon = icons[link.label as keyof typeof icons];
          return (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                aria-label={link.label}
                data-tooltip={link.label}
              >
                <Icon aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>
      <p className="hero-location">
        <MapPin aria-hidden="true" />
        {profile.location}
      </p>
      <p className="status-line">
        <span className="availability-dot" aria-hidden="true" />
        {profile.availability}
        <span className="hero-clock" aria-hidden="true">
          34.5553° N, 69.2075° E — {kabulTime} KBL
        </span>
      </p>
    </div>
  );
}

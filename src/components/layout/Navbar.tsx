import { useEffect, useState } from "react";
import { navItems, profile } from "../../data/profile";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";
import MagneticButton from "../animations/MagneticButton";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const onNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.getElementById(href.slice(1));
    setMenuOpen(false);
    if (!target) { setActiveHref(href); return; }
    event.preventDefault();
    setActiveHref(href);
    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", href);
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="siteHeader">
      <nav className="nav container" aria-label="Primary">
        <a
          className="brand"
          href="#home"
          aria-label="Jawid Hakimi — home"
          onClick={(event) => onNavClick(event, "#home")}
        >
          <span className="brand-mark" aria-hidden="true">
            JH
          </span>
          <span className="brand-text">
            <strong>JAWID HAKIMI</strong>
            <small>Full Stack Developer</small>
          </span>
        </a>

        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          {navItems.map((item, index) => (
            <li key={item.href}>
              <a
                className={activeHref === item.href ? "is-active" : undefined}
                aria-current={activeHref === item.href ? "page" : undefined}
                href={item.href}
                onClick={(event) => onNavClick(event, item.href)}
              >
                <sup>{String(index + 1).padStart(2, "0")}</sup>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <MagneticButton
            className="btn btn-primary btn-nav"
            href={`${profile.whatsapp}?text=Hello%20Jawid%2C%20I%20would%20like%20to%20discuss%20a%20project.`}
            target="_blank"
            rel="noopener"
          >
            Hire Me
          </MagneticButton>
          <button
            className="menu-btn"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

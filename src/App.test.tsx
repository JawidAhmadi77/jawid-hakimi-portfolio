import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";
import { navItems, socialLinks, technologies } from "./data/profile";

describe("Phase 01 Hero", () => {
  it("renders the name, title and original portrait", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      /JAWID\s*HAKIMI/,
    );
    expect(screen.getByText("Full Stack Web Developer")).toBeInTheDocument();
    const portraits = screen.getAllByAltText(/Jawid Hakimi/);
    expect(portraits).toHaveLength(2);
    for (const portrait of portraits) {
      expect(portrait.getAttribute("src")).toMatch(/portrait/);
    }
    expect(
      screen.getByRole("heading", { level: 2, name: /Building systems/i }),
    ).toBeInTheDocument();
  });

  it("keeps real links and the core stack, with no invented stats", () => {
    render(<App />);
    for (const link of socialLinks) {
      expect(screen.getByLabelText(link.label)).toHaveAttribute("href", link.href);
    }
    for (const tech of technologies) {
      expect(screen.getAllByText(tech.name).length).toBeGreaterThan(0);
    }
    expect(document.body.textContent).not.toMatch(/\d+\+ (years|projects|clients)/i);
    expect(navItems).toHaveLength(7);
  });

  it("links only the six real case studies to detail pages", () => {
    render(<App />);
    const hrefs = screen
      .getAllByRole("link", { name: /Read case study/i })
      .map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/projects/hospital-pro",
      "/projects/institute-pro",
      "/projects/supermarket-pro",
      "/projects/restaurant-pro",
      "/projects/maison-elegance",
      "/projects/notes-pro",
    ]);
  });
});

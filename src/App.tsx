import { useCallback, useEffect, useState } from "react";
import CustomCursor from "./components/animations/CustomCursor";
import Loader from "./components/animations/Loader";
import ScrollProgress from "./components/animations/ScrollProgress";
import HeroSection from "./components/hero/HeroSection";
import AboutSection from "./components/about/AboutSection";
import SkillsSection from "./components/skills/SkillsSection";
import ProjectsSection from "./components/projects/ProjectsSection";
import CaseStudiesSection from "./components/casestudies/CaseStudiesSection";
import ExperienceSection from "./components/experience/ExperienceSection";
import ServicesSection from "./components/services/ServicesSection";
import TestimonialsSection from "./components/testimonials/TestimonialsSection";
import FaqSection from "./components/faq/FaqSection";
import ContactSection from "./components/contact/ContactSection";
import Footer from "./components/layout/Footer";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import AiChatbotProductPage from "./pages/AiChatbotProductPage";
import { lazy, Suspense } from "react";
const Chatbot = lazy(() => import("./components/chatbot/Chatbot"));
import Navbar from "./components/layout/Navbar";
import { useLenis } from "./hooks/useLenis";

export default function App() {
  useLenis();
  const [path, setPath] = useState(window.location.pathname);
  const projectMatch = path.match(/^\/projects\/([a-z0-9-]+)\/?$/);
  const isProduct = /^\/products\/ai-chatbot\/?$/.test(path);

  /* SPA navigation: internal links switch views without reloading the site. */
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    const onClick = (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as HTMLElement).closest("a");
      if (!anchor || anchor.target === "_blank") return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      /* Hash-only link while on a detail page -> home section. */
      if (url.hash && anchor.getAttribute("href")?.startsWith("#") &&
          window.location.pathname !== "/") {
        url.pathname = "/";
      }
      const isProject = (/^\/projects\/[a-z0-9-]+\/?$/.test(url.pathname) && (!url.hash || url.hash === "#demo")) ||
        (/^\/products\/ai-chatbot\/?$/.test(url.pathname) && (!url.hash || url.hash === "#demo"));
      const isHome = url.pathname === "/";
      /* Hash-only links (navbar) on a detail page mean: go home to that section. */
      if (!isProject && !isHome && url.hash) {
        url.pathname = "/";
      } else if (!isProject && !isHome) return;
      if (url.pathname === window.location.pathname && url.hash) {
        event.preventDefault();
        window.history.pushState({}, "", url.hash);
        document.querySelector(url.hash)?.scrollIntoView({ behavior: "smooth" });
        return;
      }
      event.preventDefault();
      window.history.pushState({}, "", url.pathname + url.hash);
      setPath(url.pathname);
      if (url.hash) {
        /* Wait for the home sections to render, then jump straight there —
           no long scroll through the page, no reveal replay. */
        let tries = 0;
        const jump = () => {
          const target = document.querySelector(url.hash);
          if (target) {
            const y = target.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
            setTimeout(() => {
              const again = document.querySelector(url.hash);
              if (again) window.scrollTo({ top: again.getBoundingClientRect().top + window.scrollY, behavior: "instant" as ScrollBehavior });
            }, 350);
          } else if (tries++ < 20) {
            requestAnimationFrame(jump);
          }
        };
        requestAnimationFrame(jump);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  /* Entrance choreography starts as the loader curtain lifts. */
  const startEntrance = useCallback(() => {
    document.body.classList.add("loaded");
  }, []);

  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <ScrollProgress />
      <Loader onDone={startEntrance} />
      <CustomCursor />
      <Suspense fallback={null}><Chatbot /></Suspense>
      <Navbar />
      {projectMatch ? (
        <ProjectDetailPage slug={projectMatch[1]} />
      ) : isProduct ? (
        <AiChatbotProductPage />
      ) : (
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <CaseStudiesSection />
        <ExperienceSection />
        <ServicesSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
        <Footer />
      </main>
      )}
    </>
  );
}

/* ============================================================
   JAWID HAKIMI — Portfolio 2026
   Phase 01 · Premium Motion & Interaction Engine
   Vanilla JS, no dependencies. Desktop gets the full engine;
   touch and reduced-motion keep content visible and calm.
   ============================================================ */
(() => {
  "use strict";

  const finePointer = window.matchMedia("(pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const motionOK = () => finePointer.matches && !reducedMotion.matches;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  /* ---------- Loader: dismiss as soon as the page is ready ---------- */
  const finishLoading = () => {
    document.body.classList.add("loaded");
    setTimeout(
      () => document.getElementById("loader")?.classList.add("loader-done"),
      650
    );
  };
  if (document.readyState !== "loading") requestAnimationFrame(finishLoading);
  else document.addEventListener("DOMContentLoaded", finishLoading, { once: true });
  /* Safety net: the loader also self-dismisses in pure CSS. */

  /* ---------- Sticky header + scroll progress ---------- */
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  let scrollTicking = false;

  const updateScroll = () => {
    scrollTicking = false;
    header.classList.toggle("scrolled", window.scrollY > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };
  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () =>
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true")
  );
  navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("click", (event) => {
    if (navLinks.classList.contains("open") && !event.target.closest(".nav")) {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  /* ---------- Smooth in-page navigation + active feedback ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      const target = id && document.getElementById(id);
      if (!target) {
        /* Future sections are not built yet: no jump, no broken hash. */
        event.preventDefault();
        return;
      }
      event.preventDefault();
      target.scrollIntoView({
        behavior: reducedMotion.matches ? "auto" : "smooth",
        block: "start",
      });
      history.replaceState(null, "", `#${id}`);
      document
        .querySelectorAll(".nav-links a")
        .forEach((a) => a.classList.toggle("active", a === link));
    });
  });

  /* ---------- Scroll reveals (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    /* Safety net: nothing may stay offset if the observer is delayed. */
    setTimeout(
      () => revealEls.forEach((el) => el.classList.add("is-visible")),
      1600
    );
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  if (!motionOK()) return; /* touch / reduced-motion: calm, visible, done */

  /* ---------- Custom cursor with trailing ring ---------- */
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
  let ringX = mouseX, ringY = mouseY;
  let cursorRaf = null;

  const cursorLoop = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    const half = ring.offsetWidth / 2;
    ring.style.transform = `translate(${ringX - half}px, ${ringY - half}px)`;
    if (Math.abs(mouseX - ringX) > 0.4 || Math.abs(mouseY - ringY) > 0.4) {
      cursorRaf = requestAnimationFrame(cursorLoop);
    } else {
      cursorRaf = null;
    }
  };
  const kickCursor = () => {
    if (!cursorRaf) cursorRaf = requestAnimationFrame(cursorLoop);
  };

  window.addEventListener(
    "pointermove",
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      document.body.classList.add("cursor-on");
      kickCursor();
    },
    { passive: true }
  );
  document.addEventListener("pointerover", (event) => {
    document.body.classList.toggle(
      "cursor-hover",
      Boolean(event.target.closest("a, button, .tech-strip li"))
    );
  });
  document.documentElement.addEventListener("pointerleave", () => {
    document.body.classList.remove("cursor-on", "cursor-hover");
  });

  /* ---------- Magnetic buttons + inner light ---------- */
  document.querySelectorAll(".hero-ctas .btn, .btn-nav").forEach((btn) => {
    btn.addEventListener("pointermove", (event) => {
      const rect = btn.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      btn.style.setProperty("--bx", `${(x / rect.width) * 100}%`);
      btn.style.setProperty("--by", `${(y / rect.height) * 100}%`);
      const pullX = clamp((x / rect.width - 0.5) * 12, -6, 6);
      const pullY = clamp((y / rect.height - 0.5) * 10, -5, 5);
      btn.style.transform = `translate(${pullX}px, ${pullY}px) scale(1.03)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  /* ---------- Portrait parallax + ambient light + background light ---------- */
  const hero = document.querySelector(".hero");
  const stage = document.getElementById("portraitStage");
  const portrait = stage ? stage.querySelector(".portrait") : null;
  let heroRaf = null;
  let lastEvent = null;

  const applyHeroMotion = () => {
    heroRaf = null;
    if (!lastEvent || !stage) return;
    const heroRect = hero.getBoundingClientRect();
    hero.style.setProperty(
      "--mx",
      `${((lastEvent.clientX - heroRect.left) / heroRect.width) * 100}%`
    );
    hero.style.setProperty(
      "--my",
      `${((lastEvent.clientY - heroRect.top) / heroRect.height) * 100}%`
    );

    const rect = stage.getBoundingClientRect();
    const x = clamp((lastEvent.clientX - rect.left) / rect.width - 0.5, -0.6, 0.6);
    const y = clamp((lastEvent.clientY - rect.top) / rect.height - 0.5, -0.6, 0.6);
    stage.style.transform =
      `perspective(1200px) rotateY(${x * 5}deg) rotateX(${y * -4}deg)`;
    stage.style.setProperty("--px", `${(x + 0.5) * 100}%`);
    stage.style.setProperty("--py", `${(y + 0.5) * 100}%`);
    if (portrait) {
      portrait.style.transform = `translate(${x * -10}px, ${y * -7}px)`;
    }
  };

  hero.addEventListener(
    "pointermove",
    (event) => {
      lastEvent = event;
      if (!heroRaf) heroRaf = requestAnimationFrame(applyHeroMotion);
    },
    { passive: true }
  );
  hero.addEventListener("pointerleave", () => {
    lastEvent = null;
    if (stage) stage.style.transform = "";
    if (portrait) portrait.style.transform = "";
  });
})();

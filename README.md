# JAWID HAKIMI — Portfolio

My personal portfolio website: a premium dark-purple single-page site with
project detail pages, case studies, services and a working AI chatbot.

**Live:** https://jawid-hakimi-portfolio.vercel.app

## Stack

- React 19 + TypeScript (strict) + Vite 6
- Lucide React icons, Lenis smooth scrolling
- Custom CSS design system — no Tailwind; the design is token-based and
  hand-built, so utilities would add risk without benefit
- Motion is hand-built with hooks, `requestAnimationFrame` and
  `IntersectionObserver` — no animation library needed for these interactions
- AI chatbot: Vercel serverless function (`api/chat.js`) streaming from
  Gemini, with the API key kept only in the Vercel environment

## Sections

Hero, About, Skills, Projects, Case Studies, Experience, Services, Trust,
FAQ and Contact — plus a detail page per project
(`/projects/hospital-pro`, `/projects/institute-pro`,
`/projects/supermarket-pro`, `/projects/restaurant-pro`) and an AI chatbot
product page (`/products/ai-chatbot`).

The projects shown are real systems I built: Hospital PRO, Institute PRO,
SuperMarket PRO and Restaurant PRO, plus Maison Élégance (my own demo brand)
and Notes PRO. Screenshots and demo videos are from the real builds.

## Run it locally

```bash
npm install
npm run dev        # local development
npm run typecheck  # TypeScript check
npm run lint       # ESLint
npm run test       # Vitest smoke tests
npm run build      # typecheck + production build to dist/
npm run check      # full gate: typecheck + lint + test + build
```

The chatbot needs a `GEMINI_API_KEY` environment variable on the host;
without it the site still runs and the chatbot falls back gracefully.

## Structure

```text
src/
  components/   hero, about, skills, projects, casestudies, experience,
                services, testimonials, faq, contact, chatbot, layout,
                animations
  pages/        project detail page, AI chatbot product page
  data/         profile, projects, case studies, skills — real content only
  hooks/        media query, reveal-on-scroll, Lenis, Kabul clock
  styles/       one stylesheet per section over shared design tokens
  assets/       portrait and project screenshots
api/chat.js     chatbot serverless function
public/         CV, share image, demo videos
prototype/      the approved HTML reference the React build grew from
```

## Rules I kept

- No invented years, project counts, client statistics or testimonials.
- No `dangerouslySetInnerHTML`.
- Touch devices: no custom cursor, magnetic buttons or mouse parallax.
- `prefers-reduced-motion` respected.
- No click reloads the site or replays the loader — navigation is SPA-only.

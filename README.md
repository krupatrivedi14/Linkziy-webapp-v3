# Linkziy — Growth OS (React)

A full React rebuild of the Linkziy marketing site + web app, in the **"Dossier"** visual language —
paper background with a fine dot-grid texture, navy ink + mint green two-tone system, chunky
bold display type, monospace nav labels with icons, ribbon-notch buttons, and a halftone
dot-pattern illustration technique (used for the hero graphic instead of a mascot).

## Design system

- **Palette**: paper (`#F2F1EA`) background, navy ink (`#2E2C48` / `#312F4B`) for text and secondary
  buttons, mint (`#2FE6A6`) as the primary accent.
- **Type**: Bricolage Grotesque (display/headlines), Manrope (body), Space Mono (nav labels, tags,
  data/mono UI).
- **Buttons**: ribbon/flag shape (a notch cut into the left edge via `clip-path`, pill-rounded on
  the right) — mint fill for primary actions, navy fill for secondary.
- **Hero illustration**: a halftone dot-matrix dashboard/chart graphic (`DashboardHero.jsx`) —
  built the same way a halftone mascot illustration would be (dense-dot pattern masked with a
  gradient over a sparse-dot pattern), just shaped like a monitor + bar chart + rising trend line
  instead of a character illustration.
- All colors/fonts are driven by CSS custom properties in `src/styles/tokens.css`, so the whole
  system re-themes from one file.

## What's inside

**Marketing site** — internal routes only, no links back to the live linkziy.com:
- `/` Home, `/product`, `/solutions` (role + industry tabs via query params),
  `/pricing` (monthly/annual toggle), `/resources` (blog, glossary, compare, tools),
  `/about`, `/contact`, `/security`
- Mega-menu navigation with icon+mono labels, a mint announcement bar, scroll-reveal animations,
  the halftone dashboard hero, animated counters, a scroll-driven workflow timeline, and a
  testimonials marquee — all via Framer Motion.

**Auth**
- `/login`, `/signup` — split screen, paper-toned form panel + navy dot-grid brand panel.

**Onboarding — `/onboarding`**
- Still the non-wizard "Growth OS boot sequence": connect LinkedIn → calibrate ICP → tune AI
  voice (live preview) → bring engines online → launch, with a filling radar-style ring instead
  of step dots — now in the paper/navy/mint palette.

**Dashboard app — `/app/*`**
- Sidebar + topbar shell, `Dashboard`, `Leads`, `Sequences`, `Inbox` (unified inbox with AI-drafted
  replies), `Content` (calendar + hook library), `Analytics` (Recharts, navy/mint), `Team`, `Settings`.
- All data is mocked in `src/data/dashboardData.js` — there's no backend. Login/signup forms
  navigate straight into the product for demo purposes.

## Running it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to /dist
npm run preview   # preview the production build
```

## Stack

- React 18 + Vite
- React Router v6 (routing, layouts, nested routes)
- Framer Motion (all animation/motion)
- Recharts (dashboard charts)
- lucide-react (icons)
- Plain CSS with custom properties (`src/styles/tokens.css`) — no CSS framework, so the
  design system is easy to retint or extend.

## Notes / next steps if you take this further

- Wire `/login`, `/signup`, and the onboarding flow to a real auth backend.
- Replace mock data in `src/data/` with real API calls.
- The bundle is a single chunk (~240KB gzipped); consider route-based code-splitting
  (`React.lazy`) if it grows further.

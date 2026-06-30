# Yoga Website 

A responsive, dark-themed yoga studio landing page built with SvelteKit 5, Tailwind CSS, and Svelte animations. Browse classes, view instructor profiles, and explore pricing tiers. Its purpose is to build using AI tools. 

## TODO

Will integrate 
[ ] auth0
[ ] Stripe payment
[ ] FullCalendar for signing up
[ ] Translation

The website will use Auth0 for login, Stripe for payment, and 

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm (or yarn/pnpm)

### Installation
```
cd frontend
npm install
```
``

The site will be available at `http://localhost:5173`. Hot-module reloading is enabled — changes to components and styles reflect immediately.

### Building

Create a production-optimized static export:

```sh
npm run build
```

Output is in `build/`. Preview the production build:

```sh
npm run preview
```

## Project Structure

See [ARCHITECTURE.md](ARCHITECTURE.md) for a detailed component tree and system design.

- **`src/routes/`** — Page routes and layouts (currently single homepage)
- **`src/lib/components/`** — Reusable Svelte components (Hero, Schedule, Pricing, etc.)
- **`src/lib/data/homepage.ts`** — All site content (no database or CMS)
- **`src/lib/components/ui/`** — Reusable UI utilities (ScrollReveal, SectionHeader)

## Key Features

- 📱 **Responsive Design** — Mobile-first, works on all screen sizes
- 🎨 **Dark Theme** — Warm, welcoming dark aesthetic with terracotta accents
- ✨ **Scroll Animations** — Smooth scroll-reveal effects on sections
- 🔍 **Schedule Filtering** — Filter classes by day of the week
- 💳 **Pricing Toggle** — Switch between monthly and annual billing
- 🧘 **Instructor Profiles** — Meet the team with bios and expertise
- ⚡ **Fast & Static** — Pre-rendered static site, no server required

## Content

All site content (classes, instructors, pricing, about) is defined in `src/lib/data/homepage.ts`. To update content:

1. Edit the data objects in `homepage.ts`
2. Changes reflect immediately in dev mode
3. Data is type-safe via TypeScript interfaces

See [CONTENT.md](CONTENT.md) for the full content schema and current data.

## Code Standards

This project follows strict TypeScript, Svelte component conventions, and accessibility guidelines. See [CODE-STANDARDS.md](CODE-STANDARDS.md) for details.

## UI Design

The site uses a custom dark theme with Tailwind CSS and custom CSS properties. See [UI-CONTEXT.md](UI-CONTEXT.md) for color palette, typography, and component patterns.

## Workflow

Development follows a spec-driven workflow. See [AI-WORKFLOW-RULES.md](AI-WORKFLOW-RULES.md) for scoping, testing, and incremental development practices.

## Progress

See [PROGRESS-TRACKER.md](PROGRESS-TRACKER.md) for current phase, completed features, open questions, and architecture decisions.

## Deployment

The static build is suitable for any static host:

- **Vercel** — `npm run build` → auto-detect SvelteKit
- **Netlify** — `npm run build` → publish `build/` folder
- **GitHub Pages** — configure adapter in `svelte.config.js`
- **S3 + CloudFront** — upload `build/` to bucket

## License

TBD

# BAY Studios — Project Overview

## What is this?
A yoga studio marketing/booking website for **BAY Studios**, a fictional premium yoga studio in San Francisco. Single-page layout with smooth scroll sections.

## Stack
| Layer | Tech |
|-------|------|
| Framework | SvelteKit 2 (Svelte 5) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| Language | TypeScript |
| Build | Vite |
| Fonts | Playfair Display (serif) · DM Sans (sans) via Google Fonts |

## Project Structure
```
Website Yoga/
└── frontend/               ← only app so far (no backend yet)
    ├── src/
    │   ├── routes/
    │   │   ├── +layout.svelte   ← Navbar + Footer shell, global head tags
    │   │   ├── +page.svelte     ← assembles all sections
    │   │   └── layout.css       ← Tailwind import + theme tokens + base styles
    │   └── lib/
    │       ├── components/
    │       │   ├── Navbar.svelte
    │       │   ├── Hero.svelte
    │       │   ├── Features.svelte   ← weekly schedule / class browser
    │       │   ├── Pricing.svelte
    │       │   ├── Testimonials.svelte  ← instructors + philosophy section
    │       │   ├── Footer.svelte
    │       │   └── ui/
    │       │       ├── ScrollReveal.svelte   ← IntersectionObserver fly-in
    │       │       └── SectionHeader.svelte  ← label + h2 pair
    │       ├── data/
    │       │   └── homepage.ts   ← ALL site content (see CONTENT.md)
    │       └── index.ts
    └── static/
        └── favicon.svg
```

## Page Sections (top → bottom)
1. **Navbar** — sticky, blur backdrop, mobile hamburger, FR language toggle, Sign in CTA
2. **Hero** (`#home`) — headline, subtext, two CTAs
3. **Features / Schedule** (`#schedule`) — day-picker tabs, animated class cards
4. **Pricing** (`#membership`) — monthly/annual toggle, 3 plans
5. **Testimonials / About** (`#about`) — philosophy, stats overlay, instructor grid
6. **Footer** — address, quick links, social stubs

## Design Tokens (layout.css)
| Token | Value | Usage |
|-------|-------|-------|
| `cream` | `#f6f1ea` | Main background |
| `cream-light` | `#faf7f2` | Alternate section bg |
| `cream-muted` | `#ede6dc` | Cards / placeholders |
| `forest` | `#4a5e3e` | Primary CTA / accent |
| `forest-light` | `#5e8a6b` | Sage tag |
| `earth` | `#8b6e5a` | Earth tag |
| `terracotta` | `#c4785b` | Labels, highlights |
| `ink` | `#2c2a26` | Body text / footer bg |
| `muted` | `#7a7369` | Secondary text |
| `nav` | `#6d5737` | Nav link colour |

## Dev Commands
```sh
cd frontend
npm install      # first time
npm run dev      # localhost dev server
npm run build    # production build
npm run check    # TypeScript + Svelte type-check
```

## Status
- [x] Core single-page layout complete
- [x] All sections built and data-driven
- [x] Responsive (mobile hamburger menu)
- [x] Scroll animations (ScrollReveal)
- [ ] Backend / auth (Sign in is a stub button)
- [ ] Real booking / reservation logic
- [ ] Actual social media links
- [ ] i18n (FR toggle is a stub)
- [ ] Deployment adapter chosen

## See Also
- [`frontend/ARCHITECTURE.md`](frontend/ARCHITECTURE.md) — component and data details
- [`frontend/CONTENT.md`](frontend/CONTENT.md) — all copy, prices, schedule data

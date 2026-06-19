# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- **Marketing site launched** — static hero, schedule, pricing, instructor profiles, and footer complete.

## Current Goal

- Ensure mobile responsiveness across all breakpoints.
- Optimize scroll-reveal animations for performance.
- Add optional contact form for inquiry submissions.

## Completed

- Hero section with tagline and scroll-to-action
- Weekly schedule grid with day filtering
- Three-tier pricing with monthly/annual toggle
- Instructor profile section with photos and bios
- Studio philosophy and about content
- Navbar with smooth anchor navigation
- Footer with contact info and social links
- Scroll-reveal animations on all major sections
- Dark theme with Tailwind styling
- TypeScript strict mode throughout

## In Progress

- None at the moment. Site is feature-complete for v1.

## Next Up

- Implement contact form with backend submission (if backend available).
- Add class booking CTA (if payment processing is added).
- Performance optimization: lazy-load instructor images.
- Analytics integration (Plausible or similar, privacy-first).
- SEO: meta tags, Open Graph, structured data.

## Open Questions

- Should class availability sync in real-time, or is static content sufficient?
- Will there be a backend for contact form submissions, or should we use a third-party service (Formspree, Basin, etc.)?
- Should instructors have individual profile pages, or are cards on the main page sufficient?
- Do we need multi-language support or internationalization?
- What analytics or tracking is desired (respecting privacy)?

## Architecture Decisions

- **Single-page site** — All sections on one scrollable page with anchor navigation. No separate routes for schedule, pricing, or instructors. This keeps loading fast and encourages exploration.
- **Static data** — Content lives in `src/lib/data/homepage.ts`. No CMS or database queries. Easy to maintain, fast to load, and suitable for a marketing site.
- **Dark theme only** — Matches modern studio aesthetic and reduces eye strain. No light mode toggle.
- **Client-side filtering** — Schedule filter by day is JavaScript-driven, not server-side. Allows instant filtering without page reload.
- **Scroll-reveal animations** — `IntersectionObserver` + Svelte `fly` transition for performant entrance animations. Threshold set to 0.12 to trigger early as sections come into view.
- **Tailwind + custom CSS** — Tailwind for utilities, custom CSS for animation keyframes and grid layouts. Keeps styling maintainable and cohesive.

## Session Notes

- Added comprehensive context documentation following spec-driven workflow.
- All components follow Svelte 5 runes pattern (`$state()`, `$derived()`, `$props()`).
- CI/CD ready: `npm run build` produces static export suitable for any host.

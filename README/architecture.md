# Frontend Architecture

## Routing
SvelteKit file-based routing. Currently a **single route** (`/`). All sections use anchor `id`s for in-page navigation (`#home`, `#schedule`, `#membership`, `#about`). Smooth scroll is enabled via `scroll-behavior: smooth` in CSS.

## Component Tree
```
+layout.svelte
├── Navbar.svelte
│   └── (data) navLinks from homepage.ts
├── <slot> → +page.svelte
│   ├── Hero.svelte
│   │   └── ui/ScrollReveal.svelte
│   ├── Features.svelte          (named "Schedule" in UI)
│   │   ├── ui/ScrollReveal.svelte
│   │   ├── ui/SectionHeader.svelte
│   │   └── (data) days, scheduleByDay, ClassCard
│   ├── Pricing.svelte
│   │   ├── ui/ScrollReveal.svelte
│   │   ├── ui/SectionHeader.svelte
│   │   └── (data) monthlyPlans, annualPlans, PricingPlan
│   └── Testimonials.svelte      (also renders "About" content)
│       ├── ui/ScrollReveal.svelte
│       ├── ui/SectionHeader.svelte
│       └── (data) instructors, philosophyImage, stats
└── Footer.svelte
    └── (data) footerLinks from homepage.ts
```

## Reusable UI Components

### `ScrollReveal.svelte`
- Uses `IntersectionObserver` (threshold 0.12) to detect when element enters viewport
- On visible: renders children with `fly` transition (`y: 28, duration: 550`)
- Props: `delay?: number`, `class?: string`
- Uses Svelte 5 `{@attach}` action syntax

### `SectionHeader.svelte`
- Props: `label: string`, `title: string`, `centered?: boolean` (default `true`)
- Renders an eyebrow label (terracotta, uppercase, tracked) + `<h2>` in serif

## State Management
All state is local component state using **Svelte 5 runes**:
- `$state()` for reactive variables (e.g., `activeDay`, `billing`, `menuOpen`)
- `$derived()` for computed values (e.g., `visibleClasses`, `plans`)
- `$props()` for component props

## Data Layer
All content lives in `src/lib/data/homepage.ts` — no API calls, no CMS. See [`CONTENT.md`](CONTENT.md) for the data inventory.

## Animations
- **ScrollReveal**: IntersectionObserver + Svelte `fly` transition for section entry
- **Class cards**: `fly` in / `fade` out keyed by `activeDay` for day-tab switching
- **Buttons/CTAs**: `hover:scale-[1.02] active:scale-[0.98]` micro-interactions via Tailwind

## Fonts
Loaded via Google Fonts in `+layout.svelte` `<svelte:head>`:
- `Playfair Display` — weights 400, 500, 600 — mapped to `font-serif`
- `DM Sans` — italic, opsz 9–40, weights 300/400/500 — mapped to `font-sans`

## TypeScript
Key types exported from `homepage.ts`:
```ts
type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
type ClassCard = { tag, tagColor, title, instructor, time, spots, level }
type PricingPlan = { name, description, price, period, features, cta, featured? }
```

## Things to Know
- Instructor images are Figma asset URLs — will need replacing with real assets
- `Amara Diallo` has `image: null`; the component renders an initial-letter fallback
- The `FR` language button and `Sign in` button are visual stubs (no logic)
- No backend, no auth, no database — everything is hardcoded in `homepage.ts`

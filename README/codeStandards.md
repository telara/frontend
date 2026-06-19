# Code Standards

## General

- Keep components small and single-purpose.
- Fix root causes — do not layer workarounds.
- Do not mix unrelated concerns in one component or route.
- Respect the system boundaries defined in [architecture-context.md](ARCHITECTURE.md).

## TypeScript

- Strict mode is required throughout the project (`strict: true` in `tsconfig.json`).
- Avoid `any`; use explicit interfaces or narrowly scoped types.
- Validate unknown external input at system boundaries before trusting it.
- Use `interface` for object contracts; use `type` for unions and literals.

## Svelte Components

- Default to **Server Components** (no `"use client"` unless browser interactivity is essential).
- Add `"use client"` only when component needs hooks, real-time state, or browser events.
- Destructure props using `$props()` rune; no `export let` (Svelte 4 style).
- Use `$state()` for reactive local state; `$derived()` for computed values.
- Keep route handlers focused on a single responsibility (validation, business logic, or persistence — not mixed).
- Name files after the responsibility they contain, not the technology (e.g., `ClassCard.svelte`, not `card.svelte`).
- Long-running work belongs in background tasks, not request handlers.

## Styling

- Use CSS custom property tokens defined in `globals.css` — no raw Tailwind color classes like `zinc-*` or hardcoded hex values.
- Reference tokens through their Tailwind utility names: `bg-base`, `text-copy-primary`, `border-surface-border`, `text-brand`, `bg-accent-dim`, etc.
- Maintain the border radius scale: `rounded-xl` for small elements (inlines), `rounded-2xl` for cards, `rounded-3xl` for modals.
- Use **dark theme only** (no light mode toggle). All backgrounds are near-black, text is light, accents are vivid.

## Data and Storage

- Project metadata and relationships live in `homepage.ts` (static content only).
- Do not store large generated content directly in the database; use references (`canvasJsonPath`, `filePath`) to blobs.
- Task run records are first-class relational data — treat ownership and run IDs as verified before any token issuance.
- Enforce ownership checks at every mutation boundary.

## File Organization

- `lib/` — shared infrastructure: Prisma client, auth helpers, utilities.
- `routes/` — all durable background tasks and AI workflows.
- `components/` — UI composition only; no business logic.
- `app/api/` — route handlers for auth, triggering, and persistence.
- Name files after the responsibility they contain, not the technology.

## API Routes

- Validate and parse request input before any logic runs.
- Enforce auth and project ownership checks before any mutation.
- Return consistent, predictable response shapes.
- Keep route handlers thin — push complexity into shared modules or background tasks.

## Animations and Interactions

- Use Svelte's built-in `animate:`, `transition:`, and action directives.
- Scroll-reveal animations use `IntersectionObserver` (threshold 0.12) + `fly` transition.
- Keep frame rate at 60 FPS; avoid layout thrashing (read, then write to DOM).
- Test animations on lower-end devices; disable on `prefers-reduced-motion`.

## Testing and Validation

- Test critical paths: class schedule filtering, pricing toggle, navigation.
- Validate form input on the server before processing.
- Use TypeScript to prevent invalid state at compile time.
- Check accessibility: keyboard navigation, screen reader labels, color contrast.

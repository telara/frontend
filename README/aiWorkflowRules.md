## Approach

Build this project incrementally using a spec-driven workflow. Context files define what to build, how to build it, and what state of progress is. Always implement against these specs — do not infer or invent behavior from scratch.

## Scoping Rules

- Work on one feature unit or subsystem at a time.
- Prefer small, verifiable increments over large speculative changes.
- Do not combine unrelated system boundaries in a single implementation step.

## When To Split Work

Split an implementation step if it combines:

- UI changes and background task changes
- Real-time canvas state and database persistence
- Multiple unrelated API routes
- Behavior that is not clearly defined in the context files

If a change cannot be verified end to end quickly, the scope is too broad — split it.

## Handling Missing Requirements

- Do not invent product behavior that is not defined in the context files.
- If a requirement is ambiguous, resolve it in the relevant context file before implementing.
- If a requirement is missing, add it as an open question in [progress-tracker.md](progress-tracker.md) before continuing.

## Protected Foundation Components

Do not modify generated third-party foundation components unless explicitly instructed:

- `components/ui/*` (shadcn/ui components)
- Third-party library internals

These should remain default and reusable. Project-specific styling, layout changes, and feature logic must be implemented in app-level components instead of modifying foundation components.

## Incremental Development

Each step should:
1. Start from a clean, runnable state
2. Make one isolated change
3. Verify the change works (visual, functional, accessibility)
4. Commit or checkpoint
5. Move to the next step

Do not accumulate partial work or "almost done" states.

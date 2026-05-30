# Attack/Defense Chain Matrix — MITRE ATT&CK-style site (Primer)

## Context

A greenfield single-page website that visualizes an **attack chain** (horizontal) crossed
with **defense chains** (vertical), modeled on the MITRE ATT&CK matrix layout. This supports
a dissertation framing drawn from deterrence theory (interdiction / denial / punishment).

- **Attack chain** runs left→right across the top as columns: `Resource acquisition →
  Capability development → Operational execution`.
- Under each attack-stage column sits a **vertical list of strategy cards** — one card per
  defense strategy that *breaks* that attack stage.
- Each **strategy card is collapsible**. Expanded, it shows the strategy's own **defense
  chain** as ordered sub-components (steps). Collapsed, it shows just the header.

This is essentially MITRE's "techniques stack under each tactic column" pattern, where a
strategy that breaks more than one attack stage appears as a card in **each** column it
breaks (mirroring how a technique can live under multiple tactics).

## Design decisions

- **Stack:** Vite + React + TypeScript. It's a static interactive visualization with no
  server/data-fetching needs, so Vite is the lowest-friction choice and deploys as a static
  build anywhere (including Vercel). No Next.js SSR overhead needed.
- **Design system:** `@primer/react` **v38** + `@primer/octicons-react`. Styling via **CSS
  Modules + Primer Primitives CSS variables** (the v38 way — `sx`/styled-system are gone).
  Custom CSS uses `var(--token, fallback)` so the UI renders correctly even if a primitives
  import path shifts.
- **Content:** One typed data file (`src/data/chains.ts`) holds all names + clearly-editable
  placeholder copy so the dissertation content can be dropped in later in a single place.
- **Card collapse behavior:** repeat a strategy's card under every attack column it breaks.
- **Collapsible implementation:** a controlled disclosure (`useState` + a `<button>` header
  with `aria-expanded`/`aria-controls` and a hidden region) rather than Primer `Details`, so
  an "Expand all / Collapse all" toolbar can drive every card.

### Strategy → attack-stage mapping (the heart of the layout)

| Attack stage (column)   | Strategy cards shown under it      |
|-------------------------|------------------------------------|
| Resource acquisition    | Interdiction                       |
| Capability development  | Interdiction, Denial, Punishment   |
| Operational execution   | Denial, Punishment                 |

### Defense chains (sub-components inside each card, in order)

- **Interdiction** — Target identification → Capability development → Operational execution
- **Denial** — Target identification → Capability development → Operational execution
- **Punishment** — Target identification → Capability development → Operational execution → Credible threat

> Note the deliberate name overlap: the attacker's chain and the defenders' chains both use
> "Capability development" / "Operational execution". They are distinct things in different
> contexts; the model keeps them separate (attack stages vs. per-strategy chain steps).

## Architecture

Everything is driven by one typed data module so layout is derived, not hardcoded.

```
src/types.ts
  type AttackStageId = 'resource-acquisition' | 'capability-development' | 'operational-execution'
  interface AttackStage      { id; name; description }
  type StrategyType = 'interdiction' | 'denial' | 'punishment'
  interface DefenseChainStep { name; description }
  interface DefenseStrategy  {
    id; name; summary;
    accent: 'accent' | 'success' | 'attention';   // → Primer color role for that type
    breaks: AttackStageId[];                        // attack stages this strategy breaks
    chain:  DefenseChainStep[];                     // ordered defense-chain steps
  }

src/data/chains.ts   — ATTACK_STAGES[] and STRATEGIES[] with all names + placeholder copy
```

Components:

- `src/main.tsx` — React root; wraps app in `ThemeProvider`; imports Primer Primitives CSS
  (color tokens) and `global.css`; sets `data-color-mode` on `<html>` (in `index.html`).
- `src/App.tsx` — page shell: title, short intro paragraph, a color-coded legend, the matrix,
  and a footer.
- `src/components/AttackStageHeader.tsx` — a single attack-stage column header (stage number +
  name + description + a right-pointing connector to the next stage). Rendered as the top of
  each grid column so headers and cards align.
- `src/components/DefenseMatrix.tsx` — owns the open/closed state map + the Expand/Collapse-all
  toolbar; renders a 3-column CSS grid; for each stage filters `STRATEGIES` by
  `breaks.includes(stage.id)` and renders a vertical stack of `StrategyCard`s.
- `src/components/StrategyCard.tsx` — controlled collapsible card. Header: chevron + strategy
  name + accent-colored `Label` (step count). Body (when open): summary + the defense chain.
- `src/components/DefenseChainStep.tsx` — one sub-component row: step index, name, short
  description, and a vertical connector to the next step.
- `*.module.css` next to each component; `src/styles/global.css` for base + grid + tokens.

### Layout mechanics

- Matrix container = `display: grid; grid-template-columns: repeat(3, 1fr); gap`.
- Each column is an independent vertical flow (header on top, then its cards) — matches
  MITRE's independent technique stacks (no forced cross-column row alignment).
- **Responsive:** below a breakpoint the grid collapses to a single column so columns stack
  vertically on mobile.
- **Color coding via Primer Primitives functional tokens:** attack stages use a danger/severe
  hue; each strategy type gets a distinct accent role — Interdiction = `accent`, Denial =
  `success`, Punishment = `attention` — applied to the card's left border / header `Label`.

## Verification

- `npm install`, then `npm run dev` → open the local URL and confirm:
  - Three attack-stage columns laid out **horizontally** with the correct headers/order.
  - Correct cards per column: **Interdiction** under Resource acquisition *and* Capability
    development; **Denial** and **Punishment** under Capability development *and* Operational
    execution.
  - Clicking a card header **collapses/expands** it independently; collapsed shows only the
    header. Expand all / Collapse all drives every card.
  - Expanded cards show the right steps in order; **Punishment shows 4 steps** ending in
    **Credible threat**; Interdiction/Denial show 3.
  - Keyboard: tab to a card header, Enter/Space toggles it; narrow viewport → single column.
- `npm run typecheck` clean; `npm run build` succeeds.

## Out of scope (unless asked)

- Deployment (the Vite build is static; one-step `vercel deploy` or push to a linked repo).
- Routing/multi-page, persistence, CMS, or an authoring UI for the content.

# Counter-AI Strategy: Attack/Defense Chain Matrix

An interactive, MITRE ATT&CK-style matrix that crosses a threat actor's **attack
chain** (horizontal stages) with the defender's **defense strategies** (vertical,
collapsible cards), drawn from deterrence theory (interdiction / denial /
punishment). Built for a dissertation on counter-AI strategy.

**Live site:** https://gauravsett.github.io/dissertation-website/

## Model

- The **attack chain** runs left → right: Resource acquisition → Capability
  development → Operational execution.
- Under each stage sit the **defense strategies** that break it. A strategy
  appears under each stage it breaks; its summary and defense chain are specific
  to that stage.
- Selecting a **threat vector** (AI capabilities, cyber attack, biological
  attack) reshapes the chain and specializes every description. It is a nested
  counter-AI model: for a cyber or biological attack, the resource being acquired
  is frontier AI capability itself, analyzed under the AI capabilities vector.
- A **threat actor** (rival / rogue / radical) can be selected independently.

All content is authored in one place: [`src/data/chains.ts`](src/data/chains.ts)
and [`src/data/scenario.ts`](src/data/scenario.ts).

## Stack

Vite + React + TypeScript, styled with [`@primer/react`](https://primer.style/)
v38 and Primer Primitives CSS variables.

## Develop

```bash
npm install
npm run dev        # local dev server with HMR
npm run typecheck  # type-check only
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Deploy

Pushing to `main` triggers
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
site and publishes `dist/` to GitHub Pages.

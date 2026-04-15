# Market Desk

Market Desk is an early MVP of a desktop-style operating environment for market intelligence.

The current focus is real estate:

- choose a country
- switch between dashboard lenses
- review core market indicators
- define the first AI agent workflow for browser-based market reading

This repository currently contains a lightweight static frontend with no external runtime dependencies beyond Node.js.

## MVP scope

The current version includes:

- a desktop workspace layout
- real estate dashboard presets
- country selection
- metric cards and a tabular market breakdown
- an initial "Browser Reader" agent panel
- a simple local static server
- a lightweight test script for core project checks

## Real estate dashboard concept

The real-estate MVP is structured around:

- `Country -> Dashboard -> Core indicators`

Initial dashboard lenses:

- `Residential Snapshot`
- `Developer Lens`
- `Investment Screen`

Examples of tracked indicators:

- active area
- price per m2 min
- price per m2 median
- price per m2 max
- demand index
- inventory
- absorption rate
- gross rental yield
- development pipeline
- sell-through
- construction cost per m2
- land price per m2
- liquidity score
- vacancy
- macro risk

## Browser Reader agent

The first agent concept in this project is `Browser Reader`.

Its intended job:

- open listing portals, broker pages, and public research sources
- read visible market signals
- extract structured pricing, inventory, demand, and supply observations
- return output for analyst review and dashboard population

The current app includes the UI shell for this agent:

- objective
- source list
- output mode

Implementation notes for the next backend step are documented in [MVP-NOTES.md](./MVP-NOTES.md).
Product handoff notes for continuing work are documented in [PROJECT-HANDOFF.md](./PROJECT-HANDOFF.md).

## Tech stack

- HTML
- CSS
- vanilla JavaScript
- Node.js local static server

No frontend framework or third-party dependency is required for the current MVP.

## Project structure

```text
.
├── index.html
├── styles.css
├── server.js
├── package.json
├── MVP-NOTES.md
├── src
│   ├── dashboard-data.js
│   └── main.js
└── test
    └── run-tests.js
```

## Getting started

Requirements:

- Node.js installed locally

Install and run:

```bash
npm run dev
```

Open in the browser:

```text
http://localhost:3000
```

Run tests:

```bash
npm test
```

## Manual verification checklist

- country selector updates the dashboard context
- dashboard selector changes the active lens
- metric cards update for the selected country and dashboard
- table values stay consistent with the cards
- Browser Reader objective, sources, and output settings update the agent summary
- layout remains usable on desktop and narrower screens

## Current limitations

- market data is static seed data
- no persistence yet
- no backend service yet
- no real browser automation yet
- no live source ingestion yet

## Next steps

Recommended next implementation steps:

1. Add a backend service for saved dashboard state and market datasets.
2. Introduce source schemas and JSON outputs for agent runs.
3. Build the first browser automation worker for the Browser Reader agent.
4. Connect extracted signals back into the dashboard UI.
5. Add per-industry dashboard templates beyond real estate.

## Vision

Market Desk is intended to become an operational business environment where:

- each industry gets a tailored market dashboard
- country-specific indicators can be configured quickly
- AI agents work alongside the dashboard
- browser-reading, extraction, monitoring, and decision support become part of one workspace

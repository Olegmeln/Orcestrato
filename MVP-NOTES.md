# Market Desk MVP

## Current MVP shape

- Desktop-style workspace for real estate market monitoring
- Country selector
- Dashboard selector with three initial lenses:
  - Residential Snapshot
  - Developer Lens
  - Investment Screen
- Essential real-estate indicators:
  - active area
  - price per m2 min
  - price per m2 median
  - price per m2 max
  - demand index
  - inventory
  - absorption rate
  - gross rental yield
  - pipeline
  - sell-through
  - construction cost per m2
  - land price per m2
  - liquidity score
  - vacancy
  - macro risk

## Browser Reader agent MVP

Goal: open selected market sources, read pages, and return structured signals for analyst review.

### Inputs

- country
- dashboard lens
- list of sources
- extraction objective
- output mode

### First useful workflow

1. Open listing portals and market-report sources.
2. Read visible page sections relevant to price, inventory, demand, rent, and pipeline.
3. Extract normalized notes into a common schema.
4. Return a short brief plus structured metric candidates.

### Suggested extraction schema

- source name
- source url
- timestamp
- market segment
- metric name
- metric value
- unit
- confidence
- quote or page snippet reference

## Recommended next implementation step

Build a small backend service that can:

- run a browser automation job
- open source pages
- capture extracted metric candidates
- save run output as JSON for the dashboard UI

Playwright is the most practical first choice for this agent layer when we move beyond static MVP.

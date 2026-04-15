# Orcestrato Project Handoff

## Status

This repository now contains the first visible MVP shell for `Orcestrato`:

- desktop-style workspace
- real-estate dashboard focus
- country and dashboard selection
- initial AI agent area
- Browser Reader concept panel

The current UI is a starting point for the operating environment, not the final product architecture.

## Core product idea

`Orcestrato` is intended to become a desktop operating environment for business workflows with built-in AI agents.

The long-term direction:

- desktop workspace as the main control surface
- embedded agents working inside the workspace
- cloud support for synchronization and shared operations
- decentralized data storage inside the desktop environment
- industry-specific operating dashboards

The first industry focus is `real estate`.

## Initial industry focus: real estate

The first usable version should help monitor and operate on real-estate market data.

Initial flow:

- select country
- select dashboard lens
- view core indicators
- run agents against web and data sources
- review structured outputs in the desk

Suggested first indicator set:

- active area
- price per m2 min
- price per m2 median
- price per m2 max
- demand
- inventory
- absorption
- rental yield
- liquidity
- pipeline
- sell-through

## Agent system: first operating roles

### 1. Coordinator

Purpose:

- orchestrate agent tasks
- decide which agent should be called
- route outputs back into the workspace
- maintain execution flow for a given market-analysis objective

Expected responsibilities:

- accept high-level task
- decompose task into subtasks
- assign subtasks to the search agents
- collect outputs
- prepare final structured result for the desk

### 2. Prompt Manager

Purpose:

- manage prompts, task templates, and instruction packs for all agents
- keep prompts reusable across industries, countries, and dashboard types

Expected responsibilities:

- store prompt templates
- version prompt definitions
- adapt prompts by industry and market
- normalize output schema expectations

### 3. Searcher via HTTP

Purpose:

- search and read public web content directly through HTTP-accessible pages
- collect visible market information from listings, reports, publications, and portals

Expected responsibilities:

- open target URLs
- parse readable content
- extract pricing and market signals
- pass normalized findings to the Coordinator

### 4. Searcher via API

Purpose:

- search and retrieve structured data through APIs when available
- complement the HTTP searcher with more reliable machine-readable sources

Expected responsibilities:

- authenticate where needed
- fetch structured data
- map responses into shared metrics and entities
- deliver normalized outputs to the Coordinator

## Suggested early architecture

### Frontend

- desktop shell
- widget-based dashboard area
- country and industry configuration
- agent panels
- source review and results review

### Backend

- job orchestration service
- prompt registry
- source registry
- run history
- extraction and normalization pipeline

### Storage

- local workspace state
- synced cloud project state
- decentralized or distributed storage layer for selected datasets and run archives

## MVP sequence

### Phase 1

- real-estate dashboard shell
- seed market datasets
- Browser Reader UI
- project documentation

### Phase 2

- Coordinator service
- Prompt Manager data model
- HTTP search agent prototype
- saved run outputs as JSON

### Phase 3

- API search agent
- source registry by country and market segment
- cloud sync support
- first version of persistent project workspaces

### Phase 4

- decentralized storage strategy
- multi-agent run graph
- analyst review workflow
- cross-industry expansion

## Recommended next build target

Tomorrow's most practical next step:

1. Define a concrete backend shape for the first agent run.
2. Add a source registry for real-estate markets.
3. Implement the first `Coordinator -> HTTP Searcher` flow.
4. Save outputs into a normalized JSON schema consumable by the dashboard UI.

## Working definition for tomorrow

Short definition:

`Orcestrato` is a desktop business operating environment with embedded AI agents, starting with a real-estate intelligence desk and expanding toward cloud-backed, agent-native, and partially decentralized business workflows.

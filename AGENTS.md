# AGENTS.md

## Overview
Squads is a local sports and activity league platform for facilities, organizers, and players.
Build player-facing and organizer-facing product experiences only; do not expose internal scaffolding, implementation details, or operational internals in the UI.
Use `docs/prds` for product requirements and `.agents/` for agent references, installed skills, and external implementation guidance.

## Stack
- Bun workspaces
- SvelteKit 2 + Svelte 5
- Tailwind CSS v4
- Better Auth for authentication
- Drizzle ORM + PostgreSQL
- Stripe Connect for marketplace payments
- Docker Compose for local infrastructure
- mise for developer tasks
- Biome for formatting and linting

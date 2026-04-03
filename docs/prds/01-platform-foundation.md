# Platform Foundation

## Goal

Create the technical and design foundation for a fast-moving SvelteKit monolith with Bun workspaces, Drizzle, containers, and a reusable UI system.

## MVP scope

- Monorepo structure with `apps/web` and `packages/db`
- Bun-native SSR output, local Docker services, and mise task runners
- Environment handling, database schema ownership, and local seeding
- Shared visual tokens, app shell, and public/auth/dashboard route groups

## Requirements

- Local setup works from a fresh clone with documented commands.
- Database changes are versioned and repeatable.
- The app has a consistent shell for public, account, and organizer surfaces.
- The repo is ready for Stripe, storage, and email integration without rework.

## Task breakdown

- Create workspace scripts, package boundaries, and repository conventions.
- Set up Biome, TypeScript checks, and baseline test entrypoints.
- Containerize Postgres, object storage, mail testing, and SSR runtime.
- Add repo-level agent guidance and references for product docs, official library docs, and installed skills.
- Add seed scripts and fake data fixtures for sports league demos.
- Define environment variables for auth, billing, storage, and notifications.
- Add CI-ready commands for install, check, lint, test, and build.

## Acceptance criteria

- A new developer can start the app locally in under 15 minutes.
- The app builds with the Bun SSR adapter.
- Database schema, seed data, and local services run without manual patching.

## Non-goals

- Production infra provisioning
- Advanced feature flags or experimentation systems

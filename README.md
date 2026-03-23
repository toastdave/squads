# Squads

Squads is a local sports and activity league platform for facilities, organizers, and players.

## Locked stack

- `SvelteKit` + `Svelte 5`
- `Tailwind CSS v4`
- `Drizzle ORM`
- `Postgres`
- `Better Auth`
- `Stripe Connect`
- `Bun workspaces`
- `Biome`
- `Docker Compose`
- `mise`

## Workspace layout

- `apps/web` - public, player, and organizer SvelteKit app
- `packages/db` - Drizzle schema, migrations, and development seed data
- `docs/prds` - epic PRDs and phased implementation roadmap

## Quick start

1. `cp .env.example .env`
2. `mise install`
3. `mise run install`
4. `mise run docker:up`
5. `mise run db:push`
6. `mise run seed`
7. `mise run dev`

Use `mise run dev:docker` to run the whole app stack in Docker with Bun SSR.

## Product focus

- Facility-hosted and individually hosted leagues
- Free and paid league registration
- Stripe Connect marketplace fee splitting
- Weekly recurring schedules with generated sessions
- Individual and team league formats

## Core commands

- `mise run dev` - start the SvelteKit app locally
- `mise run lint` - run Biome linting
- `mise run format` - format the repo with Biome
- `mise run check` - run Svelte and TypeScript checks
- `mise run test` - run Bun tests
- `mise run build` - build the SSR app
- `mise run db:generate` - generate Drizzle SQL migrations
- `mise run db:migrate` - apply Drizzle migrations
- `mise run db:studio` - open Drizzle Studio

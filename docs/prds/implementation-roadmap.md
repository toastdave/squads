# Implementation Roadmap

## Phase 1 - Foundation

- Finalize workspace conventions, environments, local containers, and CI entrypoints.
- Ship the SvelteKit shell, auth plumbing, shared design tokens, and route groups.
- Lock the Drizzle schema, migration workflow, and seeded demo data.

## Phase 2 - Organizer core

- Implement profile settings, organization creation, organization membership, and facility CRUD.
- Add organizer-aware navigation and permissions for individual hosts and facility staff.
- Build dashboard scaffolding for leagues, sessions, teams, and payments.

## Phase 3 - League publishing MVP

- Launch league draft, edit, publish, archive, and browse flows.
- Add league pricing, free join flow, and public league detail pages.
- Add facility detail pages that surface hosted leagues.

## Phase 4 - Scheduling and teams

- Implement recurring weekly schedule rules and concrete session generation.
- Add manual session cancellation and basic organizer session management.
- Ship team creation, roster management, game assignment, and score entry.

## Phase 5 - Marketplace payments

- Launch Stripe Connect onboarding for organizations and individual organizers.
- Add paid league checkout, application fees, webhook processing, and membership activation.
- Add refund handling, payout status surfaces, and payment audit trails.

## Phase 6 - Discovery and growth

- Add browse filters, search, sport landing pages, and stronger SEO metadata.
- Launch organizer analytics, follow-up notifications, and retention loops.
- Add media uploads, launch dashboards, and production readiness hardening.

## Cross-cutting launch checklist

- Every core route works on mobile and desktop.
- All writes have loading, success, validation, and error states.
- Seed data demonstrates both free and paid leagues plus team-based gameplay.
- Auth, billing, and webhook secrets are separated by environment.
- Webhook, refund, and membership state changes are idempotent and auditable.

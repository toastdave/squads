# Authentication And Accounts

## Goal

Enable secure sign-up, sign-in, session handling, and shared account settings for players, organizers, team captains, and facility admins.

## MVP scope

- Email and password authentication through Better Auth
- Session persistence and protected routes
- Basic account settings for display name, avatar, phone, and home market
- One shared user model across every product role

## User stories

- As a player, I can create an account once and join leagues over time.
- As an organizer, I can use the same account to manage facilities and published leagues.
- As a team captain, I can manage a roster without needing a separate user type.

## Task breakdown

- Add Better Auth server integration and environment wiring.
- Create sign-up, sign-in, sign-out, and future password reset entrypoints.
- Persist sessions in Postgres using Drizzle-managed auth tables.
- Build account settings for basic profile fields and home market data.
- Add protected route handling for dashboard and account areas.
- Add hooks for email verification and audit logging.

## Acceptance criteria

- Protected routes redirect anonymous users.
- Signed-in users can reach account settings and sign out cleanly.
- Auth tables and session rows are queryable in Drizzle Studio.

## Non-goals

- Multi-factor authentication
- Deep account notification preferences in v1

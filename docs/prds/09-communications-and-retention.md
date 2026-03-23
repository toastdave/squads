# Communications And Retention

## Goal

Keep organizers and players informed about important state changes without building a full chat product.

## MVP scope

- Transactional notifications for join confirmation, payment success, and session cancellation
- Organizer reminders for incomplete setup or unpaid Stripe onboarding
- Lightweight account activity surfaces

## User stories

- As a player, I get confirmation when I successfully join a league.
- As an organizer, I get prompted if my paid league cannot publish because onboarding is incomplete.
- As a participant, I learn when an upcoming session is canceled.

## Task breakdown

- Define notification event types and templates.
- Add email delivery plumbing and local mail testing.
- Add in-app activity cards for high-signal updates.
- Add organizer nudges tied to incomplete milestones.

## Acceptance criteria

- Core transactional events trigger a notification.
- Organizer setup blockers are surfaced clearly.
- Notification delivery is testable in local development.

## Non-goals

- Team chat
- Commissioner broadcast tools beyond essential notifications

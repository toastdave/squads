# Trust And Safety

## Goal

Establish the baseline moderation, reporting, and access controls needed before public launch.

## MVP scope

- Basic reporting for leagues and facilities
- Internal review workflow for abuse or fraud concerns
- Audit-friendly logging around payments, membership changes, and role changes

## Requirements

- Staff can investigate suspicious listings or payout misuse.
- Critical financial and permission changes are traceable.
- Public-facing pages expose enough organizer context to build confidence.

## Task breakdown

- Add reporting entrypoints for leagues and facilities.
- Persist moderation status and basic reviewer notes.
- Add server-side audit logging around payment and permission workflows.
- Add lightweight admin moderation views.

## Acceptance criteria

- A user can report suspicious content.
- Admins can review and action reports.
- Critical business actions are traceable in logs or audit tables.

## Non-goals

- Automated fraud scoring
- Complex compliance or waiver workflows

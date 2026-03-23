# Scheduling And Sessions

## Goal

Support weekly recurring schedules and generated sessions without building a complex scheduling engine.

## MVP scope

- One or more weekly schedule rules per league
- Generated concrete sessions ahead of time
- Session types for open play, practice, and game
- Manual session cancellation

## User stories

- As an organizer, I can set a weekly pattern like every Tuesday at 7 PM for 90 minutes.
- As a player, I can see upcoming sessions before I join.
- As an organizer, I can cancel a single occurrence without rebuilding the whole schedule.

## Task breakdown

- Build recurring rule creation for day of week, start time, date bounds, and duration.
- Generate session records from rules over a configurable future horizon.
- Add session list and detail management for organizers.
- Add public upcoming-session display on league detail pages.

## Acceptance criteria

- Organizers can create a weekly recurrence rule.
- Future sessions are generated and queryable.
- Individual sessions can be canceled while the rule remains intact.

## Non-goals

- RRULE power-user editing
- Automatic rescheduling or venue conflict solving

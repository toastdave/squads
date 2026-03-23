# Organizations And Facilities

## Goal

Let facility operators and multi-staff programs manage organizations, facilities, and team permissions without introducing separate admin account types.

## MVP scope

- Organization creation and editing
- Organization membership roles: owner, admin, staff
- Facility creation, editing, and media
- Facility detail pages with hosted leagues

## User stories

- As a gym operator, I can create an organization and add staff members.
- As a municipality admin, I can manage multiple facilities from one org.
- As a player, I can view a facility page and see which leagues are hosted there.

## Task breakdown

- Build organization creation and member invite flows.
- Build facility CRUD with address, timezone, and amenities.
- Add server-side permission checks for org ownership and staff roles.
- Add facility media ordering and cover image support.
- Build facility detail pages that link to active leagues.

## Acceptance criteria

- Users can create an organization and at least one facility.
- Org admins can manage facility records without direct database access.
- Facility pages show descriptive metadata and hosted leagues.

## Non-goals

- Complex facility booking calendars
- Cross-organization permission inheritance

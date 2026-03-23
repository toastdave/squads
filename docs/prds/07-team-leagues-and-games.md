# Team Leagues And Games

## Goal

Support team-based league operations with lightweight team management, rosters, and game scoring.

## MVP scope

- Team creation within team-format leagues
- Team membership and captain roles
- Game sessions with optional score entry
- Basic game history per league

## User stories

- As an organizer, I can create teams for a team league.
- As a captain, I can manage my roster.
- As a player, I can see upcoming games and final scores.

## Task breakdown

- Build team CRUD and roster management.
- Add captain and player role support on team members.
- Link games to sessions when a session is a real matchup.
- Add score entry and finalization for completed games.

## Acceptance criteria

- Team leagues can hold multiple teams.
- A game is tied to one session and two teams.
- Final scores can be entered without requiring standings logic.

## Non-goals

- Standings, tie-breakers, or playoff seeding
- Deep statistics engines

import { createDb } from './client'
import {
	facility,
	league,
	leagueMembership,
	leagueOrganizer,
	leaguePricing,
	leagueScheduleRule,
	leagueSession,
	organization,
	organizationMember,
	paymentAccount,
	team,
	teamMember,
	user,
} from './schema/index'

const db = createDb()

const facilityOwnerId = 'demo-facility-owner'
const playerId = 'demo-player'
const soloOrganizerId = 'demo-solo-organizer'

const organizationId = '11111111-1111-1111-1111-111111111111'
const facilityId = '22222222-2222-2222-2222-222222222222'
const paymentAccountId = '33333333-3333-3333-3333-333333333333'
const leagueId = '44444444-4444-4444-4444-444444444444'
const teamLeagueId = '55555555-5555-5555-5555-555555555555'
const sharksTeamId = '66666666-6666-6666-6666-666666666666'
const tigersTeamId = '77777777-7777-7777-7777-777777777777'

await db
	.insert(user)
	.values([
		{
			id: facilityOwnerId,
			name: 'Jordan Mason',
			email: 'jordan@squads.local',
			emailVerified: true,
			homeCity: 'Austin',
			homeState: 'TX',
		},
		{
			id: soloOrganizerId,
			name: 'Taylor Brooks',
			email: 'taylor@squads.local',
			emailVerified: true,
			homeCity: 'Austin',
			homeState: 'TX',
		},
		{
			id: playerId,
			name: 'Casey Rivers',
			email: 'casey@squads.local',
			emailVerified: true,
			homeCity: 'Austin',
			homeState: 'TX',
		},
	])
	.onConflictDoNothing()

await db
	.insert(organization)
	.values({
		id: organizationId,
		slug: 'north-austin-rec',
		name: 'North Austin Rec',
		description: 'Neighborhood pickup, youth, and rec league programming.',
		email: 'hello@narec.local',
		website: 'https://example.com/north-austin-rec',
	})
	.onConflictDoNothing()

await db
	.insert(organizationMember)
	.values({
		organizationId,
		userId: facilityOwnerId,
		role: 'owner',
	})
	.onConflictDoNothing()

await db
	.insert(facility)
	.values({
		id: facilityId,
		organizationId,
		slug: 'north-austin-gym',
		name: 'North Austin Gym',
		description:
			'Indoor courts and flexible field space for weeknight leagues.',
		city: 'Austin',
		state: 'TX',
		country: 'US',
		timezone: 'America/Chicago',
		amenitiesJson: ['parking', 'restrooms', 'scoreboards'],
	})
	.onConflictDoNothing()

await db
	.insert(paymentAccount)
	.values({
		id: paymentAccountId,
		ownerType: 'organization',
		organizationId,
		provider: 'stripe',
		stripeAccountId: 'acct_demo_squads_org',
		chargesEnabled: true,
		payoutsEnabled: true,
		detailsSubmitted: true,
	})
	.onConflictDoNothing()

await db
	.insert(league)
	.values([
		{
			id: leagueId,
			slug: 'wednesday-hoops-open-play',
			name: 'Wednesday Hoops Open Play',
			sport: 'basketball',
			description:
				'A casual weeknight run for adults who want consistent games without a heavy commitment.',
			visibility: 'public',
			hostType: 'facility',
			format: 'individual',
			facilityId,
			createdByUserId: facilityOwnerId,
			status: 'published',
			capacity: 20,
			skillLevel: 'all_levels',
			locationLabel: 'North Austin Gym',
			city: 'Austin',
			state: 'TX',
			countryCode: 'US',
			timezone: 'America/Chicago',
			publishedAt: new Date(),
		},
		{
			id: teamLeagueId,
			slug: 'southside-kickball-spring',
			name: 'Southside Kickball Spring League',
			sport: 'kickball',
			description:
				'Eight-week social kickball with teams, score entry, and simple recurring game nights.',
			visibility: 'public',
			hostType: 'individual',
			format: 'team',
			createdByUserId: soloOrganizerId,
			status: 'published',
			capacity: 96,
			skillLevel: 'social',
			locationLabel: 'Southside Park',
			city: 'Austin',
			state: 'TX',
			countryCode: 'US',
			timezone: 'America/Chicago',
			publishedAt: new Date(),
		},
	])
	.onConflictDoNothing()

await db
	.insert(leagueOrganizer)
	.values([
		{ leagueId, userId: facilityOwnerId, role: 'owner' },
		{ leagueId: teamLeagueId, userId: soloOrganizerId, role: 'owner' },
	])
	.onConflictDoNothing()

await db
	.insert(leaguePricing)
	.values([
		{
			leagueId,
			isFree: true,
			currency: 'USD',
		},
		{
			leagueId: teamLeagueId,
			isFree: false,
			currency: 'USD',
			priceCents: 6500,
			applicationFeeBps: 750,
			refundPolicy:
				'Refunds available up to seven days before the first session.',
		},
	])
	.onConflictDoNothing()

await db
	.insert(leagueScheduleRule)
	.values([
		{
			leagueId,
			timezone: 'America/Chicago',
			dayOfWeek: 3,
			startTimeLocal: '19:00',
			durationMinutes: 90,
			startDate: '2026-04-01',
			endDate: '2026-06-24',
			locationNote: 'Court 2',
		},
		{
			leagueId: teamLeagueId,
			timezone: 'America/Chicago',
			dayOfWeek: 2,
			startTimeLocal: '18:30',
			durationMinutes: 75,
			startDate: '2026-04-07',
			endDate: '2026-05-26',
			locationNote: 'Southside Park Field 3',
		},
	])
	.onConflictDoNothing()

await db
	.insert(leagueMembership)
	.values({
		leagueId,
		userId: playerId,
		status: 'active',
	})
	.onConflictDoNothing()

await db
	.insert(team)
	.values([
		{
			id: sharksTeamId,
			leagueId: teamLeagueId,
			name: 'Southside Sharks',
			createdByUserId: soloOrganizerId,
			status: 'active',
		},
		{
			id: tigersTeamId,
			leagueId: teamLeagueId,
			name: 'Park Tigers',
			createdByUserId: soloOrganizerId,
			status: 'active',
		},
	])
	.onConflictDoNothing()

await db
	.insert(teamMember)
	.values([
		{
			teamId: sharksTeamId,
			userId: soloOrganizerId,
			role: 'captain',
			status: 'active',
		},
		{
			teamId: tigersTeamId,
			userId: playerId,
			role: 'captain',
			status: 'active',
		},
	])
	.onConflictDoNothing()

await db
	.insert(leagueSession)
	.values([
		{
			leagueId,
			facilityId,
			type: 'open_play',
			startsAt: new Date('2026-04-01T19:00:00-05:00'),
			endsAt: new Date('2026-04-01T20:30:00-05:00'),
			status: 'scheduled',
			notes: 'Bring reversible jerseys if you have them.',
		},
		{
			leagueId: teamLeagueId,
			type: 'game',
			startsAt: new Date('2026-04-07T18:30:00-05:00'),
			endsAt: new Date('2026-04-07T19:45:00-05:00'),
			status: 'scheduled',
			notes: 'Opening night matchup.',
		},
	])
	.onConflictDoNothing()

console.log('Seeded squads demo data')

import {
	boolean,
	date,
	index,
	integer,
	jsonb,
	numeric,
	pgEnum,
	pgTable,
	text,
	timestamp,
	uniqueIndex,
	uuid,
	varchar,
} from 'drizzle-orm/pg-core'

export const organizationMemberRoleEnum = pgEnum('organization_member_role', [
	'owner',
	'admin',
	'staff',
])

export const leagueVisibilityEnum = pgEnum('league_visibility', [
	'public',
	'unlisted',
	'private',
])

export const leagueHostTypeEnum = pgEnum('league_host_type', [
	'facility',
	'individual',
])

export const leagueFormatEnum = pgEnum('league_format', ['individual', 'team'])

export const leagueStatusEnum = pgEnum('league_status', [
	'draft',
	'published',
	'archived',
])

export const leagueOrganizerRoleEnum = pgEnum('league_organizer_role', [
	'owner',
	'admin',
	'helper',
])

export const leagueMembershipStatusEnum = pgEnum('league_membership_status', [
	'pending',
	'active',
	'canceled',
	'refunded',
])

export const teamStatusEnum = pgEnum('team_status', ['active', 'archived'])

export const teamMemberRoleEnum = pgEnum('team_member_role', [
	'captain',
	'player',
])

export const teamMemberStatusEnum = pgEnum('team_member_status', [
	'active',
	'removed',
])

export const sessionTypeEnum = pgEnum('session_type', [
	'open_play',
	'game',
	'practice',
])

export const sessionStatusEnum = pgEnum('session_status', [
	'scheduled',
	'canceled',
	'completed',
])

export const gameStatusEnum = pgEnum('game_status', [
	'scheduled',
	'in_progress',
	'final',
])

export const paymentOwnerTypeEnum = pgEnum('payment_owner_type', [
	'organization',
	'user',
])

export const paymentProviderEnum = pgEnum('payment_provider', ['stripe'])

export const checkoutStatusEnum = pgEnum('checkout_status', [
	'created',
	'completed',
	'expired',
	'canceled',
])

export const paymentStatusEnum = pgEnum('payment_status', [
	'succeeded',
	'failed',
	'refunded',
	'partially_refunded',
])

export const user = pgTable('user', {
	id: text('id').primaryKey(),
	name: text('name').notNull(),
	email: text('email').notNull().unique(),
	emailVerified: boolean('email_verified').notNull().default(false),
	image: text('image'),
	phone: varchar('phone', { length: 32 }),
	homeCity: varchar('home_city', { length: 80 }),
	homeState: varchar('home_state', { length: 80 }),
	createdAt: timestamp('created_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp('updated_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export const session = pgTable(
	'session',
	{
		id: text('id').primaryKey(),
		expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
		token: text('token').notNull().unique(),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		ipAddress: text('ip_address'),
		userAgent: text('user_agent'),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
	},
	(table) => [uniqueIndex('session_token_idx').on(table.token)],
)

export const account = pgTable(
	'account',
	{
		id: text('id').primaryKey(),
		accountId: text('account_id').notNull(),
		providerId: text('provider_id').notNull(),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		accessToken: text('access_token'),
		refreshToken: text('refresh_token'),
		idToken: text('id_token'),
		accessTokenExpiresAt: timestamp('access_token_expires_at', {
			withTimezone: true,
		}),
		refreshTokenExpiresAt: timestamp('refresh_token_expires_at', {
			withTimezone: true,
		}),
		scope: text('scope'),
		password: text('password'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('account_user_idx').on(table.userId),
		uniqueIndex('account_provider_account_idx').on(
			table.providerId,
			table.accountId,
		),
	],
)

export const verification = pgTable(
	'verification',
	{
		id: text('id').primaryKey(),
		identifier: text('identifier').notNull(),
		value: text('value').notNull(),
		expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		uniqueIndex('verification_identifier_value_idx').on(
			table.identifier,
			table.value,
		),
	],
)

export const organization = pgTable('organization', {
	id: uuid('id').defaultRandom().primaryKey(),
	slug: varchar('slug', { length: 64 }).notNull().unique(),
	name: varchar('name', { length: 120 }).notNull(),
	description: text('description'),
	website: text('website'),
	email: text('email'),
	phone: varchar('phone', { length: 32 }),
	createdAt: timestamp('created_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
	updatedAt: timestamp('updated_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
})

export const organizationMember = pgTable(
	'organization_member',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id')
			.notNull()
			.references(() => organization.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		role: organizationMemberRoleEnum('role').notNull().default('staff'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('organization_member_org_idx').on(table.organizationId),
		index('organization_member_user_idx').on(table.userId),
		uniqueIndex('organization_member_org_user_idx').on(
			table.organizationId,
			table.userId,
		),
	],
)

export const facility = pgTable(
	'facility',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		organizationId: uuid('organization_id')
			.notNull()
			.references(() => organization.id, { onDelete: 'cascade' }),
		slug: varchar('slug', { length: 80 }).notNull().unique(),
		name: varchar('name', { length: 120 }).notNull(),
		description: text('description'),
		address1: varchar('address_1', { length: 160 }),
		address2: varchar('address_2', { length: 160 }),
		city: varchar('city', { length: 80 }).notNull(),
		state: varchar('state', { length: 80 }).notNull(),
		postalCode: varchar('postal_code', { length: 32 }),
		country: varchar('country', { length: 2 }).notNull().default('US'),
		latitude: numeric('latitude', { precision: 9, scale: 6 }),
		longitude: numeric('longitude', { precision: 9, scale: 6 }),
		timezone: varchar('timezone', { length: 64 }).notNull().default('UTC'),
		amenitiesJson: jsonb('amenities_json').notNull().default([]),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('facility_organization_idx').on(table.organizationId),
		index('facility_city_state_idx').on(table.city, table.state),
	],
)

export const facilityMedia = pgTable(
	'facility_media',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		facilityId: uuid('facility_id')
			.notNull()
			.references(() => facility.id, { onDelete: 'cascade' }),
		url: text('url').notNull(),
		sortOrder: integer('sort_order').notNull().default(0),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [index('facility_media_facility_idx').on(table.facilityId)],
)

export const league = pgTable(
	'league',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		slug: varchar('slug', { length: 96 }).notNull().unique(),
		name: varchar('name', { length: 140 }).notNull(),
		sport: varchar('sport', { length: 80 }).notNull(),
		description: text('description'),
		visibility: leagueVisibilityEnum('visibility').notNull().default('public'),
		hostType: leagueHostTypeEnum('host_type').notNull(),
		format: leagueFormatEnum('format').notNull().default('individual'),
		facilityId: uuid('facility_id').references(() => facility.id, {
			onDelete: 'set null',
		}),
		createdByUserId: text('created_by_user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		status: leagueStatusEnum('status').notNull().default('draft'),
		capacity: integer('capacity'),
		minAge: integer('min_age'),
		maxAge: integer('max_age'),
		skillLevel: varchar('skill_level', { length: 80 }),
		locationLabel: varchar('location_label', { length: 160 }),
		city: varchar('city', { length: 80 }),
		state: varchar('state', { length: 80 }),
		countryCode: varchar('country_code', { length: 2 }).notNull().default('US'),
		timezone: varchar('timezone', { length: 64 }).notNull().default('UTC'),
		publishedAt: timestamp('published_at', { withTimezone: true }),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('league_sport_idx').on(table.sport),
		index('league_status_idx').on(table.status),
		index('league_facility_idx').on(table.facilityId),
		index('league_city_state_idx').on(table.city, table.state),
	],
)

export const leagueOrganizer = pgTable(
	'league_organizer',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		role: leagueOrganizerRoleEnum('role').notNull().default('helper'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('league_organizer_league_idx').on(table.leagueId),
		index('league_organizer_user_idx').on(table.userId),
		uniqueIndex('league_organizer_league_user_idx').on(
			table.leagueId,
			table.userId,
		),
	],
)

export const leagueMembership = pgTable(
	'league_membership',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		status: leagueMembershipStatusEnum('status').notNull().default('pending'),
		joinedAt: timestamp('joined_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		leftAt: timestamp('left_at', { withTimezone: true }),
	},
	(table) => [
		index('league_membership_user_idx').on(table.userId),
		index('league_membership_league_status_idx').on(
			table.leagueId,
			table.status,
		),
		uniqueIndex('league_membership_league_user_idx').on(
			table.leagueId,
			table.userId,
		),
	],
)

export const leagueScheduleRule = pgTable(
	'league_schedule_rule',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		timezone: varchar('timezone', { length: 64 }).notNull().default('UTC'),
		dayOfWeek: integer('day_of_week').notNull(),
		startTimeLocal: varchar('start_time_local', { length: 8 }).notNull(),
		durationMinutes: integer('duration_minutes').notNull(),
		startDate: date('start_date'),
		endDate: date('end_date'),
		locationNote: varchar('location_note', { length: 160 }),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [index('league_schedule_rule_league_idx').on(table.leagueId)],
)

export const team = pgTable(
	'team',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		name: varchar('name', { length: 120 }).notNull(),
		description: text('description'),
		logoUrl: text('logo_url'),
		createdByUserId: text('created_by_user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		status: teamStatusEnum('status').notNull().default('active'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('team_league_idx').on(table.leagueId),
		uniqueIndex('team_league_name_idx').on(table.leagueId, table.name),
	],
)

export const teamMember = pgTable(
	'team_member',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		teamId: uuid('team_id')
			.notNull()
			.references(() => team.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		role: teamMemberRoleEnum('role').notNull().default('player'),
		status: teamMemberStatusEnum('status').notNull().default('active'),
		joinedAt: timestamp('joined_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('team_member_user_idx').on(table.userId),
		uniqueIndex('team_member_team_user_idx').on(table.teamId, table.userId),
	],
)

export const leagueSession = pgTable(
	'league_session',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		facilityId: uuid('facility_id').references(() => facility.id, {
			onDelete: 'set null',
		}),
		type: sessionTypeEnum('type').notNull(),
		startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
		endsAt: timestamp('ends_at', { withTimezone: true }).notNull(),
		status: sessionStatusEnum('status').notNull().default('scheduled'),
		notes: text('notes'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('league_session_league_starts_idx').on(
			table.leagueId,
			table.startsAt,
		),
		index('league_session_facility_idx').on(table.facilityId),
	],
)

export const game = pgTable(
	'game',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueSessionId: uuid('league_session_id')
			.notNull()
			.references(() => leagueSession.id, { onDelete: 'cascade' }),
		homeTeamId: uuid('home_team_id')
			.notNull()
			.references(() => team.id, { onDelete: 'cascade' }),
		awayTeamId: uuid('away_team_id')
			.notNull()
			.references(() => team.id, { onDelete: 'cascade' }),
		homeScore: integer('home_score'),
		awayScore: integer('away_score'),
		winnerTeamId: uuid('winner_team_id').references(() => team.id, {
			onDelete: 'set null',
		}),
		status: gameStatusEnum('status').notNull().default('scheduled'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		uniqueIndex('game_league_session_idx').on(table.leagueSessionId),
		index('game_home_team_idx').on(table.homeTeamId),
		index('game_away_team_idx').on(table.awayTeamId),
	],
)

export const paymentAccount = pgTable(
	'payment_account',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		ownerType: paymentOwnerTypeEnum('owner_type').notNull(),
		organizationId: uuid('organization_id').references(() => organization.id, {
			onDelete: 'cascade',
		}),
		userId: text('user_id').references(() => user.id, { onDelete: 'cascade' }),
		provider: paymentProviderEnum('provider').notNull().default('stripe'),
		stripeAccountId: text('stripe_account_id').notNull().unique(),
		chargesEnabled: boolean('charges_enabled').notNull().default(false),
		payoutsEnabled: boolean('payouts_enabled').notNull().default(false),
		detailsSubmitted: boolean('details_submitted').notNull().default(false),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('payment_account_org_idx').on(table.organizationId),
		index('payment_account_user_idx').on(table.userId),
	],
)

export const leaguePricing = pgTable(
	'league_pricing',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		isFree: boolean('is_free').notNull().default(true),
		currency: varchar('currency', { length: 3 }).notNull().default('USD'),
		priceCents: integer('price_cents'),
		applicationFeeBps: integer('application_fee_bps'),
		sellerPaymentAccountId: uuid('seller_payment_account_id').references(
			() => paymentAccount.id,
		),
		refundPolicy: text('refund_policy'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [uniqueIndex('league_pricing_league_idx').on(table.leagueId)],
)

export const checkoutSession = pgTable(
	'checkout_session',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		amountCents: integer('amount_cents').notNull(),
		currency: varchar('currency', { length: 3 }).notNull().default('USD'),
		provider: paymentProviderEnum('provider').notNull().default('stripe'),
		stripeCheckoutSessionId: text('stripe_checkout_session_id')
			.notNull()
			.unique(),
		status: checkoutStatusEnum('status').notNull().default('created'),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
		updatedAt: timestamp('updated_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('checkout_session_league_idx').on(table.leagueId),
		index('checkout_session_user_idx').on(table.userId),
	],
)

export const payment = pgTable(
	'payment',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		leagueId: uuid('league_id')
			.notNull()
			.references(() => league.id, { onDelete: 'cascade' }),
		userId: text('user_id')
			.notNull()
			.references(() => user.id, { onDelete: 'cascade' }),
		amountCents: integer('amount_cents').notNull(),
		currency: varchar('currency', { length: 3 }).notNull().default('USD'),
		platformFeeCents: integer('platform_fee_cents').notNull().default(0),
		sellerNetCents: integer('seller_net_cents').notNull().default(0),
		provider: paymentProviderEnum('provider').notNull().default('stripe'),
		stripePaymentIntentId: text('stripe_payment_intent_id').notNull().unique(),
		stripeChargeId: text('stripe_charge_id'),
		status: paymentStatusEnum('status').notNull(),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [
		index('payment_league_user_idx').on(table.leagueId, table.userId),
	],
)

export const refund = pgTable(
	'refund',
	{
		id: uuid('id').defaultRandom().primaryKey(),
		paymentId: uuid('payment_id')
			.notNull()
			.references(() => payment.id, { onDelete: 'cascade' }),
		amountCents: integer('amount_cents').notNull(),
		provider: paymentProviderEnum('provider').notNull().default('stripe'),
		stripeRefundId: text('stripe_refund_id').notNull().unique(),
		createdAt: timestamp('created_at', { withTimezone: true })
			.notNull()
			.defaultNow(),
	},
	(table) => [index('refund_payment_idx').on(table.paymentId)],
)

export const stripeWebhookEvent = pgTable('stripe_webhook_event', {
	id: uuid('id').defaultRandom().primaryKey(),
	stripeEventId: text('stripe_event_id').notNull().unique(),
	type: varchar('type', { length: 120 }).notNull(),
	payload: jsonb('payload').notNull(),
	processedAt: timestamp('processed_at', { withTimezone: true }),
	createdAt: timestamp('created_at', { withTimezone: true })
		.notNull()
		.defaultNow(),
})

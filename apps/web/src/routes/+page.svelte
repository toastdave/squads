<script lang="ts">
import { siteConfig } from '$lib/config/site'
import type { PageData } from './$types'

const { data } = $props<{ data: PageData }>()

const milestones = [
	'Create organizations and facilities',
	'Launch free and paid league creation',
	'Generate recurring weekly sessions',
	'Activate memberships after checkout',
	'Support teams, rosters, and game scoring',
]

const pillars = [
	'Facility-hosted and individual-hosted leagues',
	'Simple weekly scheduling instead of complex bracket logic',
	'Stripe Connect payouts with platform fees',
	'Public discovery plus organizer dashboards',
]
</script>

<svelte:head>
	<title>Squads</title>
	<meta name="description" content={siteConfig.description} />
</svelte:head>

<div class="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10 sm:px-8 lg:px-10">
	<header class="grid gap-8 rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_32px_120px_-48px_rgba(16,21,29,0.38)] backdrop-blur lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-10">
		<div class="space-y-6">
			<div class="flex flex-wrap items-center gap-3 text-sm font-medium text-slate-700">
				<span class="rounded-full bg-slate-950 px-3 py-1 text-cloud-100">Squads</span>
				<span class="rounded-full border border-slate-950/10 px-3 py-1">Local leagues</span>
				<span class="rounded-full border border-slate-950/10 px-3 py-1">Organizer tools</span>
			</div>

			<div class="space-y-5">
				<p class="text-sm font-semibold uppercase tracking-[0.3em] text-lime-500">{siteConfig.tagline}</p>
				<h1 class="max-w-3xl text-5xl leading-none font-semibold tracking-tight text-slate-950 sm:text-6xl">
					Build local sports leagues that are easy to launch and easy to join.
				</h1>
				<p class="max-w-2xl text-lg leading-8 text-slate-700">
					This starter repo sets up the SvelteKit monolith, Drizzle schema, auth wiring,
					Stripe-ready data models, and PRDs for the full MVP roadmap.
				</p>
			</div>

			<div class="flex flex-wrap gap-3">
				<a class="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-cloud-100" href={data.user ? '/dashboard' : '/auth/sign-up?redirectTo=/dashboard'}>
					{data.user ? 'Open dashboard' : 'Create organizer account'}
				</a>
				<a class="rounded-full border border-slate-950/10 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-900" href="/leagues">
					Browse leagues
				</a>
			</div>
		</div>

		<div class="rounded-[1.75rem] border border-slate-950/10 bg-slate-950 p-6 text-cloud-100">
			<p class="text-sm uppercase tracking-[0.28em] text-sky-400">V1 priorities</p>
			<ul class="mt-4 space-y-3 text-sm leading-7 text-cloud-100/90">
				{#each pillars as pillar}
					<li>{pillar}</li>
				{/each}
			</ul>
		</div>
	</header>

	<section class="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
		<div class="rounded-[1.75rem] border border-slate-950/10 bg-white/80 p-7 shadow-[0_24px_90px_-60px_rgba(16,21,29,0.45)] backdrop-blur">
			<p class="text-sm uppercase tracking-[0.28em] text-rust-500">Current repo coverage</p>
			<div class="mt-5 grid gap-4 text-sm leading-7 text-slate-700">
				<div class="rounded-2xl bg-cloud-100 p-4">Bun workspace with `apps/web`, `packages/db`, and docs.</div>
				<div class="rounded-2xl bg-cloud-100 p-4">Better Auth session plumbing with shared user tables.</div>
				<div class="rounded-2xl bg-cloud-100 p-4">Drizzle schema for organizations, facilities, leagues, teams, sessions, and payments.</div>
				<div class="rounded-2xl bg-cloud-100 p-4">PRDs and roadmap for future epics beyond the first milestone.</div>
			</div>
		</div>

		<div class="rounded-[1.75rem] border border-slate-950/10 bg-white/80 p-7 shadow-[0_24px_90px_-60px_rgba(16,21,29,0.45)] backdrop-blur">
			<p class="text-sm uppercase tracking-[0.28em] text-lime-500">First milestone checklist</p>
			<div class="mt-5 grid gap-3 text-sm text-slate-900 sm:grid-cols-2">
				{#each milestones as item}
					<div class="rounded-2xl border border-slate-950/8 bg-white px-4 py-3">{item}</div>
				{/each}
			</div>
		</div>
	</section>
</div>

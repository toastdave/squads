<script lang="ts">
import type { PageData } from './$types'

const { data } = $props<{ data: PageData }>()

const launchTracks = [
	'Organizations and facilities',
	'League creation and publishing',
	'Recurring weekly schedules',
	'Stripe Connect onboarding and checkout',
	'Team and game management',
]
</script>

<svelte:head>
	<title>Dashboard | Squads</title>
</svelte:head>

<section class="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
	<div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
		<div class="rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_32px_120px_-48px_rgba(16,21,29,0.38)] backdrop-blur">
			<p class="text-sm font-semibold uppercase tracking-[0.3em] text-lime-500">Organizer dashboard</p>
			<h1 class="mt-4 text-4xl font-semibold leading-none text-slate-950">Welcome back, {data.user.name}.</h1>
			<p class="mt-4 max-w-2xl text-base leading-8 text-slate-700">
				This dashboard is the launch pad for facilities, solo organizers, and team captains.
				The next slices will add CRUD flows for organizations, facilities, leagues, sessions, and payouts.
			</p>

			<div class="mt-8 grid gap-4 sm:grid-cols-2">
				<a class="rounded-[1.5rem] border border-slate-950/8 bg-cloud-100/80 p-5 transition hover:-translate-y-0.5 hover:bg-white" href="/account">
					<p class="text-sm font-semibold text-slate-950">Shared account</p>
					<p class="mt-2 text-sm leading-7 text-slate-700">Profile, memberships, and linked organizer roles.</p>
				</a>
				<div class="rounded-[1.5rem] border border-slate-950/8 bg-cloud-100/80 p-5">
					<p class="text-sm font-semibold text-slate-950">Upcoming dashboard modules</p>
					<p class="mt-2 text-sm leading-7 text-slate-700">Organizations, facilities, league forms, sessions, teams, and payments.</p>
				</div>
			</div>
		</div>

		<div class="rounded-[2rem] border border-slate-950/10 bg-slate-950 p-8 text-cloud-100 shadow-[0_24px_90px_-54px_rgba(16,21,29,0.55)]">
			<p class="text-sm uppercase tracking-[0.28em] text-sky-400">Delivery tracks</p>
			<ul class="mt-5 space-y-3 text-sm leading-7 text-cloud-100/90">
				{#each launchTracks as track}
					<li>{track}</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

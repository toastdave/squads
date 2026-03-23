<script lang="ts">
import { goto, invalidateAll } from '$app/navigation'
import { authClient } from '$lib/auth-client'
import type { PageData } from './$types'

const { data } = $props<{ data: PageData }>()

let errorMessage = $state('')
let isSigningOut = $state(false)

async function signOut() {
	isSigningOut = true
	errorMessage = ''

	const result = await authClient.signOut()

	isSigningOut = false

	if (result.error) {
		errorMessage = result.error.message ?? 'Unable to sign out right now.'
		return
	}

	await invalidateAll()
	await goto('/')
}
</script>

<svelte:head>
	<title>Account | Squads</title>
</svelte:head>

<section class="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
	<div class="grid gap-6 lg:grid-cols-[1fr_1fr]">
		<div class="rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_32px_120px_-48px_rgba(16,21,29,0.38)] backdrop-blur">
			<p class="text-sm font-semibold uppercase tracking-[0.3em] text-lime-500">Shared account</p>
			<h1 class="mt-4 text-4xl font-semibold leading-none text-slate-950">Hi, {data.user.name}.</h1>
			<p class="mt-4 max-w-xl text-base leading-8 text-slate-700">
				Your shared identity is ready for player memberships, team rosters, organizer permissions, and facility administration.
			</p>

			<div class="mt-8 grid gap-4 sm:grid-cols-2">
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-4">
					<p class="text-xs uppercase tracking-[0.24em] text-slate-500">Email</p>
					<p class="mt-2 text-sm font-semibold text-slate-950">{data.user.email}</p>
				</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-4">
					<p class="text-xs uppercase tracking-[0.24em] text-slate-500">Verified</p>
					<p class="mt-2 text-sm font-semibold text-slate-950">{data.user.emailVerified ? 'Yes' : 'Not yet'}</p>
				</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-4">
					<p class="text-xs uppercase tracking-[0.24em] text-slate-500">Session ID</p>
					<p class="mt-2 text-sm font-semibold text-slate-950">{data.session.id}</p>
				</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-4">
					<p class="text-xs uppercase tracking-[0.24em] text-slate-500">Session expires</p>
					<p class="mt-2 text-sm font-semibold text-slate-950">{new Date(data.session.expiresAt).toLocaleString()}</p>
				</div>
			</div>
		</div>

		<div class="rounded-[2rem] border border-slate-950/10 bg-white/85 p-8 shadow-[0_24px_90px_-54px_rgba(16,21,29,0.45)] backdrop-blur">
			<p class="text-sm uppercase tracking-[0.28em] text-rust-500">Next account surfaces</p>
			<ul class="mt-5 space-y-3 text-sm leading-7 text-slate-700">
				<li>Editable profile basics and home market</li>
				<li>Organization memberships and role-aware navigation</li>
				<li>Stripe onboarding and payout status</li>
				<li>Joined leagues, teams, and upcoming sessions</li>
			</ul>

			<div class="mt-8 flex flex-wrap gap-3">
				<a class="rounded-full border border-slate-950/10 bg-white px-5 py-3 text-sm font-semibold text-slate-900" href="/dashboard">
					Open dashboard
				</a>
				<button class="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-cloud-100 disabled:cursor-not-allowed disabled:opacity-70" disabled={isSigningOut} onclick={signOut} type="button">
					{isSigningOut ? 'Signing out...' : 'Sign out'}
				</button>
			</div>

			{#if errorMessage}
				<p class="mt-5 rounded-2xl border border-rust-500/20 bg-rust-500/10 px-4 py-3 text-sm text-rust-500">{errorMessage}</p>
			{/if}
		</div>
	</div>
</section>

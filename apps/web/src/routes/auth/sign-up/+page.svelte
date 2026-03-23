<script lang="ts">
import { goto, invalidateAll } from '$app/navigation'
import { page } from '$app/state'
import { authClient } from '$lib/auth-client'
import { normalizeRedirectTo } from '$lib/auth/redirects'
import type { PageData } from './$types'

const { data } = $props<{ data: PageData }>()

// biome-ignore lint/style/useConst: $state values are reassigned through form bindings.
let email = $state('')
let errorMessage = $state('')
let isPending = $state(false)
// biome-ignore lint/style/useConst: $state values are reassigned through form bindings.
let name = $state('')
// biome-ignore lint/style/useConst: $state values are reassigned through form bindings.
let password = $state('')

const redirectTo = $derived(
	normalizeRedirectTo(page.url.searchParams.get('redirectTo')),
)

async function signUpWithEmail(event: SubmitEvent) {
	event.preventDefault()
	isPending = true
	errorMessage = ''

	const result = await authClient.signUp.email({
		email,
		name,
		password,
	})

	isPending = false

	if (result.error) {
		errorMessage = result.error.message ?? 'Unable to create your account.'
		return
	}

	await invalidateAll()
	await goto(redirectTo)
}

async function signUpWithProvider(provider: 'github' | 'google') {
	isPending = true
	errorMessage = ''

	const result = await authClient.signIn.social({
		callbackURL: redirectTo,
		provider,
		requestSignUp: true,
	})

	if (result?.error) {
		isPending = false
		errorMessage =
			result.error.message ?? `Unable to continue with ${provider}.`
	}
}
</script>

<svelte:head>
	<title>Create Account | Squads</title>
</svelte:head>

<section class="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center px-6 py-10 sm:px-8 lg:px-10">
	<div class="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
		<div class="space-y-5 rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_32px_120px_-48px_rgba(16,21,29,0.38)] backdrop-blur">
			<p class="text-sm font-semibold uppercase tracking-[0.3em] text-lime-500">Organizer setup</p>
			<h1 class="text-4xl font-semibold leading-none text-slate-950 sm:text-5xl">Create your Squads account.</h1>
			<p class="max-w-xl text-base leading-8 text-slate-700">
				Sign up once and use the same account as a player, organizer, team captain, or facility admin.
			</p>
			<div class="grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-3">Shared player + organizer identity</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-3">Email signup plus social login</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-3">Better Auth session tables</div>
				<div class="rounded-2xl border border-slate-950/8 bg-cloud-100/80 px-4 py-3">Ready for dashboard gating</div>
			</div>
		</div>

		<div class="rounded-[2rem] border border-slate-950/10 bg-white/85 p-8 shadow-[0_24px_90px_-54px_rgba(16,21,29,0.45)] backdrop-blur">
			<form class="space-y-5" onsubmit={signUpWithEmail}>
				<div class="space-y-2">
					<label class="text-sm font-medium text-slate-900" for="name">Name</label>
					<input bind:value={name} class="w-full rounded-2xl border border-slate-950/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-lime-500" id="name" required type="text" />
				</div>

				<div class="space-y-2">
					<label class="text-sm font-medium text-slate-900" for="email">Email</label>
					<input bind:value={email} class="w-full rounded-2xl border border-slate-950/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-lime-500" id="email" required type="email" />
				</div>

				<div class="space-y-2">
					<label class="text-sm font-medium text-slate-900" for="password">Password</label>
					<input bind:value={password} class="w-full rounded-2xl border border-slate-950/10 bg-white px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-lime-500" id="password" minlength="8" required type="password" />
				</div>

				{#if errorMessage}
					<p class="rounded-2xl border border-rust-500/20 bg-rust-500/10 px-4 py-3 text-sm text-rust-500">{errorMessage}</p>
				{/if}

				<button class="w-full rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-cloud-100 disabled:cursor-not-allowed disabled:opacity-70" disabled={isPending} type="submit">
					{isPending ? 'Creating account...' : 'Create account'}
				</button>
			</form>

			<div class="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-slate-500">
				<div class="h-px flex-1 bg-slate-950/10"></div>
				<span>or continue with</span>
				<div class="h-px flex-1 bg-slate-950/10"></div>
			</div>

			<div class="grid gap-3 sm:grid-cols-2">
				<button class="rounded-full border border-slate-950/10 bg-white px-4 py-3 text-sm font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-50" disabled={isPending || !data.authProviders.google} onclick={() => signUpWithProvider('google')} type="button">
					Continue with Google
				</button>
				<button class="rounded-full border border-slate-950/10 bg-white px-4 py-3 text-sm font-semibold text-slate-900 disabled:cursor-not-allowed disabled:opacity-50" disabled={isPending || !data.authProviders.github} onclick={() => signUpWithProvider('github')} type="button">
					Continue with GitHub
				</button>
			</div>

			<p class="mt-6 text-sm text-slate-700">
				Already have an account?
				<a class="font-semibold text-slate-950 underline decoration-lime-500 underline-offset-4" href={`/auth/sign-in?redirectTo=${encodeURIComponent(redirectTo)}`}>
					Sign in
				</a>
			</p>
		</div>
	</div>
</section>

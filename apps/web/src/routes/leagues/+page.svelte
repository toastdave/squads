<script lang="ts">
const featuredLeagues = [
	{
		name: 'Wednesday Hoops Open Play',
		sport: 'Basketball',
		format: 'Individual',
		price: 'Free',
		location: 'North Austin Gym, Austin TX',
	},
	{
		name: 'Southside Kickball Spring League',
		sport: 'Kickball',
		format: 'Team',
		price: '$65/player',
		location: 'Southside Park, Austin TX',
	},
	{
		name: 'Sunday Disc Golf Ladder',
		sport: 'Disc golf',
		format: 'Individual',
		price: '$20/season',
		location: 'Riverside Disc Course, Austin TX',
	},
]
</script>

<svelte:head>
	<title>Browse Leagues | Squads</title>
</svelte:head>

<section class="mx-auto max-w-6xl px-6 py-10 sm:px-8 lg:px-10">
	<div class="rounded-[2rem] border border-white/70 bg-white/75 p-8 shadow-[0_32px_120px_-48px_rgba(16,21,29,0.38)] backdrop-blur">
		<p class="text-sm uppercase tracking-[0.28em] text-lime-500">Discovery preview</p>
		<h1 class="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Browse leagues</h1>
		<p class="mt-4 max-w-3xl text-base leading-8 text-slate-700">
			This page is a placeholder for the upcoming searchable browse experience with sport,
			location, host type, format, and free or paid filters.
		</p>

		<div class="mt-8 grid gap-4 md:grid-cols-3">
			{#each featuredLeagues as league}
				<article class="rounded-[1.5rem] border border-slate-950/8 bg-cloud-100/80 p-5">
					<div class="flex items-center justify-between gap-3">
						<p class="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">{league.sport}</p>
						<span class="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700">{league.price}</span>
					</div>
					<h2 class="mt-4 text-xl font-semibold text-slate-950">{league.name}</h2>
					<p class="mt-3 text-sm text-slate-700">{league.location}</p>
					<p class="mt-2 text-sm text-slate-500">{league.format} format</p>
				</article>
			{/each}
		</div>
	</div>
</section>

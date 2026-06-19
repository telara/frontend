<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import ScrollReveal from '$lib/components/ui/ScrollReveal.svelte';
	import {
		days,
		scheduleByDay,
		type ClassCard,
		type Day
	} from '$lib/data/homepage';

	let activeDay = $state<Day>('Monday');

	let visibleClasses = $derived(scheduleByDay[activeDay]);

	const tagStyles = {
		green: 'bg-forest/10 text-forest',
		sage: 'bg-forest-light/10 text-forest-light',
		earth: 'bg-earth/10 text-earth'
	} as const;
</script>

{#snippet classCard(card: ClassCard)}
	<article class="flex flex-1 flex-col gap-4 rounded-2xl border border-ink/10 bg-cream p-6">
		<span
			class="inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide {tagStyles[card.tagColor]}"
		>
			{card.tag}
		</span>

		<div class="flex flex-col gap-0.5">
			<h3 class="font-serif text-lg font-medium text-ink">{card.title}</h3>
			<p class="text-sm text-muted">{card.instructor}</p>
		</div>

		<div class="flex flex-wrap gap-4 text-xs text-muted">
			<span class="flex items-center gap-1">
				<svg class="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
					<circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1" />
					<path d="M6 3v3l2 1" stroke="currentColor" stroke-width="1" />
				</svg>
				{card.time}
			</span>
			<span class="flex items-center gap-1">
				<svg class="size-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
					<circle cx="4" cy="4" r="2" stroke="currentColor" stroke-width="1" />
					<circle cx="8" cy="4" r="2" stroke="currentColor" stroke-width="1" />
					<path
						d="M1 10c0-2 1.5-3 3-3s3 1 3 3M5 10c0-2 1.5-3 3-3s3 1 3 3"
						stroke="currentColor"
						stroke-width="1"
					/>
				</svg>
				{card.spots}
			</span>
		</div>

		<p class="text-[11px] uppercase tracking-[0.06em] text-muted">{card.level}</p>

		<button
			type="button"
			class="mt-auto w-full rounded-xl bg-forest py-2.5 text-sm font-medium text-cream transition-transform hover:scale-[1.01] active:scale-[0.99]"
		>
			Sign in to reserve
		</button>
	</article>
{/snippet}

<section id="schedule" class="bg-cream-light py-24 md:py-28">
	<div class="mx-auto flex max-w-6xl flex-col gap-12 px-6">
		<ScrollReveal>
			<SectionHeader label="Weekly Schedule" title="Join a class" />
		</ScrollReveal>

		<ScrollReveal delay={100}>
			<div class="flex flex-wrap justify-center gap-2">
				{#each days as day (day)}
					<button
						type="button"
						class="rounded-full px-4 py-2 text-[13px] transition-colors {activeDay === day
							? 'bg-forest font-medium text-cream'
							: 'bg-cream-muted text-muted hover:text-ink'}"
						onclick={() => (activeDay = day)}
					>
						{day}
					</button>
				{/each}
			</div>
		</ScrollReveal>

		<div class="flex flex-col gap-6 lg:flex-row">
			{#key activeDay}
				{#each visibleClasses as card, i (card.title)}
					<div
						class="flex flex-1"
						in:fly={{ y: 16, duration: 350, delay: i * 60 }}
						out:fade={{ duration: 150 }}
					>
						{@render classCard(card)}
					</div>
				{:else}
					<p class="w-full text-center text-muted" in:fade>No classes scheduled for this day.</p>
				{/each}
			{/key}
		</div>
	</div>
</section>

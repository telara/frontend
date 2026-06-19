<script lang="ts">
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import ScrollReveal from '$lib/components/ui/ScrollReveal.svelte';
	import { annualPlans, monthlyPlans, type PricingPlan } from '$lib/data/homepage';

	let billing = $state<'monthly' | 'annual'>('monthly');

	let plans = $derived(billing === 'monthly' ? monthlyPlans : annualPlans);
</script>

{#snippet pricingCard(plan: PricingPlan)}
	<article
		class="flex flex-1 flex-col gap-6 rounded-2xl p-8 {plan.featured
			? 'bg-forest text-cream'
			: 'border border-ink/10 bg-cream-light'}"
	>
		<div class="flex flex-col gap-1">
			<h3 class="font-serif text-2xl font-medium">{plan.name}</h3>
			<p class="text-sm {plan.featured ? 'text-cream/65' : 'text-muted'}">{plan.description}</p>
		</div>

		<div class="flex items-end gap-1">
			<span class="font-serif text-5xl leading-none">{plan.price}</span>
			<span class="pb-1 text-sm {plan.featured ? 'text-cream/65' : 'text-muted'}">{plan.period}</span>
		</div>

		<ul class="flex flex-col gap-2.5">
			{#each plan.features as feature (feature)}
				<li class="flex items-start gap-2.5 text-sm {plan.featured ? 'text-cream/85' : 'text-muted'}">
					<svg class="mt-0.5 size-4 shrink-0" viewBox="0 0 15 15" fill="none" aria-hidden="true">
						<path
							d="M2 7.5l3.5 3.5 7.5-8"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
					{feature}
				</li>
			{/each}
		</ul>

		<button
			type="button"
			class="mt-auto w-full rounded-xl py-3 text-sm font-medium transition-transform hover:scale-[1.01] active:scale-[0.99] {plan.featured
				? 'bg-cream text-forest'
				: 'bg-forest text-cream'}"
		>
			{plan.cta}
		</button>
	</article>
{/snippet}

<section id="membership" class="bg-cream py-24 md:py-28">
	<div class="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6">
		<ScrollReveal class="w-full">
			<SectionHeader label="Membership" title="Choose your practice" />
		</ScrollReveal>

		<ScrollReveal delay={80}>
			<div
				class="flex items-center rounded-full border border-ink/10 p-0.5"
				role="group"
				aria-label="Billing period"
			>
				<button
					type="button"
					class="rounded-full px-5 py-2 text-[13px] transition-colors {billing === 'monthly'
						? 'bg-forest font-medium text-cream'
						: 'text-muted'}"
					onclick={() => (billing = 'monthly')}
				>
					Monthly
				</button>
				<button
					type="button"
					class="flex items-center gap-2 rounded-full px-5 py-2 text-[13px] transition-colors {billing === 'annual'
						? 'bg-forest font-medium text-cream'
						: 'text-muted'}"
					onclick={() => (billing = 'annual')}
				>
					Annual
					<span class="rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-medium text-cream-light">
						Save 20%
					</span>
				</button>
			</div>
		</ScrollReveal>

		<div class="flex w-full flex-col gap-6 lg:flex-row">
			{#each plans as plan (plan.name + billing)}
				<ScrollReveal delay={120} class="flex flex-1">
					{@render pricingCard(plan)}
				</ScrollReveal>
			{/each}
		</div>
	</div>
</section>

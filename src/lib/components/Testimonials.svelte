<script lang="ts">
	import SectionHeader from '$lib/components/ui/SectionHeader.svelte';
	import ScrollReveal from '$lib/components/ui/ScrollReveal.svelte';
	import { instructors, philosophyImage, stats } from '$lib/data/homepage';
</script>

{#snippet instructorCard(name: string, role: string, image: string | null)}
	<figure class="flex flex-1 flex-col gap-3">
		<div class="aspect-[3/4] overflow-hidden rounded-2xl bg-cream-muted">
			{#if image}
				<img src={image} alt={name} class="size-full object-cover" loading="lazy" />
			{:else}
				<div
					class="flex size-full items-center justify-center bg-gradient-to-br from-cream-muted to-terracotta/20 font-serif text-3xl text-terracotta/40"
					aria-hidden="true"
				>
					{name.charAt(0)}
				</div>
			{/if}
		</div>
		<figcaption class="flex flex-col items-center gap-0.5 text-center">
			<p class="font-serif text-[15px] font-medium text-ink">{name}</p>
			<p class="text-xs text-muted">{role}</p>
		</figcaption>
	</figure>
{/snippet}

<section id="about" class="bg-cream py-24 md:py-28">
	<div class="mx-auto flex max-w-6xl flex-col gap-24 px-6">
		<ScrollReveal>
			<div class="flex flex-col items-center gap-12 lg:flex-row lg:items-center">
				<div class="relative flex w-full flex-col lg:w-1/2">
					<div class="overflow-hidden rounded-2xl bg-cream-muted">
						<img
							src={philosophyImage}
							alt="Yoga practice at BAY Studios"
							class="aspect-[4/5] w-full object-cover lg:aspect-auto lg:min-h-[520px]"
							loading="lazy"
						/>
					</div>

					<div
						class="mx-auto -mt-16 flex w-[90%] flex-wrap justify-center gap-8 rounded-2xl border border-ink/10 bg-cream-light p-6 shadow-lg lg:absolute lg:bottom-8 lg:left-1/2 lg:w-auto lg:-translate-x-1/2 lg:flex-nowrap"
					>
						{#each stats as stat (stat.label)}
							<div class="flex flex-col items-center gap-1">
								<p class="font-serif text-3xl font-medium text-terracotta">{stat.value}</p>
								<p class="text-[11px] text-muted">{stat.label}</p>
							</div>
						{/each}
					</div>
				</div>

				<div class="flex w-full flex-col gap-4 lg:w-1/2 lg:pl-8">
					<p class="text-xs font-medium uppercase tracking-[0.12em] text-terracotta">
						Our Philosophy
					</p>
					<h2 class="font-serif text-4xl leading-tight text-ink md:text-5xl">
						More than movement
					</h2>
					<p class="text-base font-light leading-8 text-muted">
						At BAY Studios, yoga is a practice of coming home to yourself. We blend the ancient
						wisdom of traditional yoga with a warm, modern studio environment on the edge of the
						bay. Small class sizes, expert instructors, and a community that lifts each other up.
					</p>
				</div>
			</div>
		</ScrollReveal>

		<div class="flex flex-col gap-12">
			<ScrollReveal>
				<SectionHeader label="Our Teachers" title="Meet the instructors" />
			</ScrollReveal>

			<div class="flex flex-wrap justify-center gap-6 md:gap-8">
				{#each instructors as instructor (instructor.name)}
					<ScrollReveal
						delay={80}
						class="w-[calc(50%-12px)] sm:w-40 md:w-44 lg:max-w-[200px] lg:flex-1"
					>
						{@render instructorCard(instructor.name, instructor.role, instructor.image)}
					</ScrollReveal>
				{/each}
			</div>
		</div>
	</div>
</section>

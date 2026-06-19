<script lang="ts">
	import ScrollReveal from '$lib/components/ui/ScrollReveal.svelte';
</script>

<section id="home" class="flex min-h-[70vh] items-center bg-cream">
	<div class="mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
		<ScrollReveal class="max-w-xl">
			<div class="flex flex-col gap-4">
				<p class="text-xs font-medium uppercase tracking-[0.12em] text-terracotta">
					Bay Studios · San Francisco
				</p>

				<h1 class="font-serif text-5xl leading-[1.05] text-ink md:text-7xl md:leading-[1.1]">
					Find stillness. Find strength.
				</h1>

				<p class="max-w-sm text-base font-light leading-7 text-muted">
					Premium yoga classes for every body and every level — from sunrise flows to
					restorative evenings.
				</p>

				<div class="flex flex-wrap gap-4 pt-6">
					<a
						href="#schedule"
						class="rounded-full bg-forest px-7 py-3.5 text-sm font-medium text-cream transition-transform hover:scale-[1.02] active:scale-[0.98]"
					>
						Explore Classes
					</a>
					<a
						href="#membership"
						class="rounded-full border border-ink/30 px-7 py-3.5 text-sm text-ink transition-colors hover:border-ink/50"
					>
						View Memberships
					</a>
				</div>
			</div>
		</ScrollReveal>
	</div>
</section>

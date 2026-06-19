<script lang="ts">
	import { footerLinks } from '$lib/data/homepage';
</script>

<footer class="bg-ink text-cream">
	<div class="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-16 pt-16">
		<div class="flex flex-col gap-10 lg:flex-row lg:justify-between">
			<div class="flex max-w-xs flex-col gap-3">
				<p class="font-serif text-2xl tracking-[0.1em]">BAY STUDIOS</p>
				<p class="text-sm font-light text-cream/55">A yoga studio rooted in community.</p>
				<p class="text-sm text-cream/40">123 Bay Street, San Francisco, CA 94105</p>
			</div>

			<div class="flex flex-col gap-4">
				<p class="text-xs font-medium uppercase tracking-[0.1em] text-cream/40">Quick Links</p>
				<ul class="flex flex-col gap-2">
					{#each footerLinks as link (link.href)}
						<li>
							<a href={link.href} class="text-sm font-light text-cream/60 transition-colors hover:text-cream">
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>

			<div class="flex flex-col gap-4">
				<p class="text-xs font-medium uppercase tracking-[0.1em] text-cream/40">Follow Us</p>
				<div class="flex gap-4">
					{#each ['Instagram', 'Facebook', 'YouTube'] as network (network)}
						<button
							type="button"
							aria-label={network}
							class="flex size-10 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition-colors hover:border-cream/30 hover:text-cream"
						>
							<span class="text-xs font-medium">{network[0]}</span>
						</button>
					{/each}
				</div>
			</div>
		</div>

		<div class="border-t border-cream/10 pt-8 text-center">
			<p class="text-xs text-cream/30">© 2026 BAY Studios. All rights reserved.</p>
		</div>
	</div>
</footer>

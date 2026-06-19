<script lang="ts">
	import { navLinks } from '$lib/data/homepage';

	let menuOpen = $state(false);
</script>

<header
	class="sticky top-0 z-50 border-b border-ink/10 bg-cream/95 backdrop-blur-sm"
>
	<div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
		<a href="#home" class="font-serif text-xl font-medium tracking-[0.16em] text-ink">
			BAY STUDIOS
		</a>

		<nav class="hidden items-center gap-8 md:flex" aria-label="Main navigation">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="border-b-2 border-transparent pb-0.5 text-sm text-nav transition-colors hover:border-ink hover:text-ink"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="hidden items-center gap-4 md:flex">
			<button
				type="button"
				class="rounded-full border border-ink/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-nav"
			>
				FR
			</button>
			<button
				type="button"
				class="rounded-full bg-forest px-5 py-2 text-sm font-medium text-cream transition-transform hover:scale-[1.02] active:scale-[0.98]"
			>
				Sign in
			</button>
		</div>

		<button
			type="button"
			class="flex flex-col gap-1.5 md:hidden"
			aria-expanded={menuOpen}
			aria-label="Toggle menu"
			onclick={() => (menuOpen = !menuOpen)}
		>
			<span class="h-0.5 w-6 bg-ink transition-transform {menuOpen ? 'translate-y-2 rotate-45' : ''}"></span>
			<span class="h-0.5 w-6 bg-ink transition-opacity {menuOpen ? 'opacity-0' : ''}"></span>
			<span class="h-0.5 w-6 bg-ink transition-transform {menuOpen ? '-translate-y-2 -rotate-45' : ''}"></span>
		</button>
	</div>

	{#if menuOpen}
		<nav
			class="flex flex-col gap-4 border-t border-ink/10 px-6 py-4 md:hidden"
			aria-label="Mobile navigation"
		>
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="text-sm text-nav"
					onclick={() => (menuOpen = false)}
				>
					{link.label}
				</a>
			{/each}
			<div class="flex items-center gap-3 pt-2">
				<button type="button" class="rounded-full border border-ink/10 px-3.5 py-1.5 text-xs text-nav">
					FR
				</button>
				<button type="button" class="rounded-full bg-forest px-5 py-2 text-sm font-medium text-cream">
					Sign in
				</button>
			</div>
		</nav>
	{/if}
</header>

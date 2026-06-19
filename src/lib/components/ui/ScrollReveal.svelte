<script lang="ts">
	import { fly } from 'svelte/transition';
	import type { Snippet } from 'svelte';

	let {
		children,
		delay = 0,
		class: className = ''
	}: {
		children: Snippet;
		delay?: number;
		class?: string;
	} = $props();

	let visible = $state(false);

	function observe(node: HTMLElement) {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) visible = true;
			},
			{ threshold: 0.12 }
		);

		observer.observe(node);
		return () => observer.disconnect();
	}
</script>

<div {@attach observe} class={className}>
	{#if visible}
		<div in:fly={{ y: 28, duration: 550, delay }}>
			{@render children()}
		</div>
	{/if}
</div>

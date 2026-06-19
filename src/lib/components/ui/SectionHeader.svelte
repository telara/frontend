<script lang="ts">
	let {
		label,
		title,
		centered = true
	}: {
		label: string;
		title: string;
		centered?: boolean;
	} = $props();
</script>

<header class="flex flex-col gap-3 {centered ? 'items-center text-center' : 'items-start'}">
	<p class="text-xs font-medium uppercase tracking-[0.12em] text-terracotta">{label}</p>
	<h2 class="font-serif text-3xl leading-tight text-ink md:text-4xl md:leading-[1.2]">{title}</h2>
</header>

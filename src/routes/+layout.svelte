<script lang="ts">
	import './layout.css';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=Playfair+Display:wght@400;500;600&display=swap"
		rel="stylesheet"
	/>
	<title>BAY Studios — Find stillness. Find strength.</title>
	<meta
		name="description"
		content="Premium yoga classes in San Francisco. Sunrise flows, restorative evenings, and a welcoming community at BAY Studios."
	/>
</svelte:head>

<div class="flex min-h-screen flex-col">
	<Navbar />
	<main class="flex flex-1 flex-col">
		{@render children()}
	</main>
	<Footer />
</div>

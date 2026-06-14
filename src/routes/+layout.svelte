<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/stores';
	import BottomNav from '$lib/components/BottomNav.svelte';
	import Header from '$lib/components/Header.svelte';
	import OdometerDialog from '$lib/components/OdometerDialog.svelte';
	import Toast from '$lib/components/Toast.svelte';
	import { initStore, getLoaded, hasVehicle } from '$lib/stores/app.svelte';

	let { children } = $props();
	let odometerOpen = $state(false);

	const isOnboarding = $derived($page.url.pathname.includes('/onboarding'));
	const isPrint = $derived($page.url.pathname.includes('/print'));
	const showChrome = $derived(!isOnboarding && !isPrint);

	onMount(() => {
		initStore();

		if (!hasVehicle() && !isOnboarding && !isPrint) {
			goto(resolve('/onboarding'));
		}
	});

	$effect(() => {
		if (getLoaded() && !hasVehicle() && !isOnboarding && !isPrint) {
			goto(resolve('/onboarding'));
		}
	});
</script>

{#if showChrome}
	<div class="app">
		<Header onOdometerClick={() => (odometerOpen = true)} />
		<main class="app__main">
			{@render children()}
		</main>
		<BottomNav />
		<OdometerDialog bind:open={odometerOpen} />
		<Toast />
	</div>
{:else}
	{@render children()}
{/if}

<style>
	.app {
		min-height: 100dvh;
		max-width: var(--max-width-app);
		margin: 0 auto;
		padding-bottom: var(--nav-height);
	}

	.app__main {
		padding: 0 var(--space-md) var(--space-lg);
	}
</style>

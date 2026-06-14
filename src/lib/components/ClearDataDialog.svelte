<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import { clearAllData } from '$lib/stores/app.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	interface Props {
		open?: boolean;
	}

	let { open = $bindable(false) }: Props = $props();

	function handleConfirm(): void {
		clearAllData();
		open = false;
		goto(resolve('/onboarding'));
	}
</script>

<Dialog bind:open title="Clear All Data">
	<p class="confirm__text">
		This will permanently delete your vehicle, maintenance schedule, and service history from this device.
		This cannot be undone.
	</p>
	{#snippet footer()}
		<Button variant="secondary" onclick={() => (open = false)}>Cancel</Button>
		<Button variant="danger" onclick={handleConfirm}>Clear All Data</Button>
	{/snippet}
</Dialog>

<style>
	.confirm__text {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
		line-height: var(--line-height-normal);
	}
</style>

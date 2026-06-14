<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import { updateOdometer, getVehicle } from '$lib/stores/app.svelte';

	interface Props {
		open?: boolean;
	}

	let { open = $bindable(false) }: Props = $props();

	const vehicle = $derived(getVehicle());
	let mileage = $state(0);

	$effect(() => {
		if (open && vehicle) {
			mileage = vehicle.currentOdometer;
		}
	});

	function handleSave(): void {
		updateOdometer(mileage);
		open = false;
	}
</script>

<Dialog bind:open title="Update Odometer">
	<FormField label="Current mileage" id="odometer">
		<input id="odometer" type="number" min="0" bind:value={mileage} />
	</FormField>
	{#snippet footer()}
		<Button variant="secondary" onclick={() => (open = false)}>Cancel</Button>
		<Button onclick={handleSave}>Save</Button>
	{/snippet}
</Dialog>

<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import { logService, getVehicle, getSchedule } from '$lib/stores/app.svelte';

	interface Props {
		open?: boolean;
		preselectedItemId?: string | null;
	}

	let { open = $bindable(false), preselectedItemId = null }: Props = $props();

	const vehicle = $derived(getVehicle());
	const schedule = $derived(getSchedule());

	let maintenanceItemId = $state('');
	let date = $state('');
	let mileage = $state(0);
	let cost = $state(0);
	let location = $state('');
	let notes = $state('');

	$effect(() => {
		if (open) {
			maintenanceItemId = preselectedItemId ?? schedule[0]?.id ?? '';
			date = new Date().toISOString().slice(0, 10);
			mileage = vehicle?.currentOdometer ?? 0;
			cost = 0;
			location = '';
			notes = '';
		}
	});

	function handleSave(): void {
		if (!maintenanceItemId) {
			return;
		}

		logService({
			maintenanceItemId,
			date,
			mileage,
			cost,
			location: location || 'DIY',
			notes: notes || undefined
		});
		open = false;
	}
</script>

<Dialog bind:open title="Log Service">
	<FormField label="Service" id="service-item">
		<select id="service-item" bind:value={maintenanceItemId}>
			{#each schedule as item (item.id)}
				<option value={item.id}>{item.name}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Date" id="service-date">
		<input id="service-date" type="date" bind:value={date} />
	</FormField>
	<FormField label="Mileage" id="service-mileage">
		<input id="service-mileage" type="number" min="0" bind:value={mileage} />
	</FormField>
	<FormField label="Cost ($)" id="service-cost" hint="Enter 0 for free service">
		<input id="service-cost" type="number" min="0" step="0.01" bind:value={cost} />
	</FormField>
	<FormField label="Shop / Location" id="service-location">
		<input id="service-location" type="text" bind:value={location} placeholder="DIY or shop name" />
	</FormField>
	<FormField label="Notes (optional)" id="service-notes">
		<textarea id="service-notes" rows="2" bind:value={notes}></textarea>
	</FormField>
	{#snippet footer()}
		<Button variant="secondary" onclick={() => (open = false)}>Cancel</Button>
		<Button onclick={handleSave}>Save</Button>
	{/snippet}
</Dialog>

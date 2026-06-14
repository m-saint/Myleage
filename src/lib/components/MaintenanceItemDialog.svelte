<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import { ICON_KEYS } from '$lib/utils/constants';
	import { addMaintenanceItem, updateMaintenanceItem } from '$lib/stores/app.svelte';
	import type { MaintenanceItem } from '$lib/utils/types';

	interface Props {
		open?: boolean;
		item?: MaintenanceItem | null;
	}

	let { open = $bindable(false), item = null }: Props = $props();

	let name = $state('');
	let category = $state('');
	let iconKey = $state('generic');
	let mileageInterval = $state<number | undefined>(undefined);
	let monthInterval = $state<number | undefined>(undefined);
	let error = $state<string | null>(null);

	$effect(() => {
		if (open) {
			name = item?.name ?? '';
			category = item?.category ?? '';
			iconKey = item?.iconKey ?? 'generic';
			mileageInterval = item?.mileageInterval;
			monthInterval = item?.monthInterval;
			error = null;
		}
	});

	function handleSave(): void {
		const payload = {
			name,
			category: category || name,
			iconKey,
			mileageInterval: mileageInterval || undefined,
			monthInterval: monthInterval || undefined
		};

		const result = item
			? updateMaintenanceItem(item.id, payload)
			: addMaintenanceItem(payload);

		if (result) {
			error = result;
			return;
		}

		open = false;
	}
</script>

<Dialog bind:open title={item ? 'Edit Maintenance Item' : 'Add Maintenance Item'}>
	<FormField label="Name" id="item-name" {error}>
		<input id="item-name" type="text" bind:value={name} placeholder="Oil Change" />
	</FormField>
	<FormField label="Category" id="item-category">
		<input id="item-category" type="text" bind:value={category} placeholder="Same as name if blank" />
	</FormField>
	<FormField label="Icon" id="item-icon">
		<select id="item-icon" bind:value={iconKey}>
			{#each ICON_KEYS as key (key)}
				<option value={key}>{key}</option>
			{/each}
		</select>
	</FormField>
	<FormField label="Mileage interval (optional)" id="item-miles">
		<input id="item-miles" type="number" min="1" bind:value={mileageInterval} placeholder="e.g. 5000" />
	</FormField>
	<FormField label="Month interval (optional)" id="item-months">
		<input id="item-months" type="number" min="1" bind:value={monthInterval} placeholder="e.g. 6" />
	</FormField>
	{#snippet footer()}
		<Button variant="secondary" onclick={() => (open = false)}>Cancel</Button>
		<Button onclick={handleSave}>Save</Button>
	{/snippet}
</Dialog>

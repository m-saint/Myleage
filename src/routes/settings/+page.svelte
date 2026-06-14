<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import ClearDataDialog from '$lib/components/ClearDataDialog.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import MaintenanceItemDialog from '$lib/components/MaintenanceItemDialog.svelte';
	import Stepper from '$lib/components/Stepper.svelte';
	import { resolve } from '$app/paths';
	import { formatCurrency } from '$lib/utils/format';
	import { downloadJson } from '$lib/utils/serialize';
	import {
		getData,
		getSchedule,
		getStats,
		getVehicle,
		importData,
		removeMaintenanceItem,
		updateVehicle
	} from '$lib/stores/app.svelte';
	import type { MaintenanceItem } from '$lib/utils/types';

	const vehicle = $derived(getVehicle());
	const schedule = $derived(getSchedule());
	const stats = $derived(getStats());

	let year = $state(2020);
	let make = $state('');
	let model = $state('');
	let trim = $state('');

	let itemDialogOpen = $state(false);
	let editingItem = $state<MaintenanceItem | null>(null);
	let clearOpen = $state(false);
	let importError = $state<string | null>(null);

	$effect(() => {
		if (vehicle) {
			year = vehicle.year;
			make = vehicle.make;
			model = vehicle.model;
			trim = vehicle.trim ?? '';
		}
	});

	function saveVehicle(event: Event): void {
		event.preventDefault();
		updateVehicle({ year, make, model, trim: trim || undefined });
	}

	function openAddItem(): void {
		editingItem = null;
		itemDialogOpen = true;
	}

	function openEditItem(item: MaintenanceItem): void {
		editingItem = item;
		itemDialogOpen = true;
	}

	function handleExport(): void {
		downloadJson(getData());
	}

	async function handleImport(event: Event): Promise<void> {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];

		if (!file) {
			return;
		}

		importError = null;

		try {
			const { readJsonFile } = await import('$lib/utils/serialize');
			const data = await readJsonFile(file);
			const mode = confirm('Replace existing data? Click Cancel to merge.') ? 'replace' : 'merge';
			importData(data, mode);
		} catch (error) {
			importError = error instanceof Error ? error.message : 'Import failed.';
		}

		input.value = '';
	}
</script>

<div class="stats-row">
	<div class="mini-stat">
		<span class="mini-stat__value">{stats.recordCount}</span>
		<span class="mini-stat__label">Records</span>
	</div>
	<div class="mini-stat">
		<span class="mini-stat__value">{stats.serviceCount}</span>
		<span class="mini-stat__label">Services</span>
	</div>
	<div class="mini-stat">
		<span class="mini-stat__value">{formatCurrency(stats.totalSpent)}</span>
		<span class="mini-stat__label">Spent</span>
	</div>
</div>

{#if vehicle}
	<section class="card">
		<h2 class="section-label">Vehicle Info</h2>
		<form onsubmit={saveVehicle}>
			<FormField label="Year" id="settings-year">
				<Stepper bind:value={year} min={1980} max={new Date().getFullYear() + 1} />
			</FormField>
			<FormField label="Make" id="settings-make">
				<input id="settings-make" type="text" bind:value={make} required />
			</FormField>
			<FormField label="Model" id="settings-model">
				<input id="settings-model" type="text" bind:value={model} required />
			</FormField>
			<FormField label="Trim" id="settings-trim">
				<input id="settings-trim" type="text" bind:value={trim} />
			</FormField>
			<Button type="submit" fullWidth>Save Vehicle</Button>
		</form>
	</section>
{/if}

<section class="card">
	<div class="card__header">
		<h2 class="section-label">Maintenance Schedule</h2>
		<Button size="sm" onclick={openAddItem}>Add Item</Button>
	</div>

	{#if schedule.length === 0}
		<p class="empty-hint">No items yet. Add maintenance items to track.</p>
	{:else}
		<ul class="schedule-list">
			{#each schedule as item (item.id)}
				<li class="schedule-list__item">
					<div>
						<span class="schedule-list__name">{item.name}</span>
						<span class="schedule-list__interval">
							{#if item.mileageInterval}{item.mileageInterval.toLocaleString()} mi{/if}
							{#if item.mileageInterval && item.monthInterval} · {/if}
							{#if item.monthInterval}{item.monthInterval} mo{/if}
						</span>
					</div>
					<div class="schedule-list__actions">
						<button type="button" class="link" onclick={() => openEditItem(item)}>Edit</button>
						<button type="button" class="link link--danger" onclick={() => removeMaintenanceItem(item.id)}>Remove</button>
					</div>
				</li>
			{/each}
		</ul>
	{/if}
</section>

<section class="card">
	<h2 class="section-label">Data & Privacy</h2>
	<ul class="action-list">
		<li>
			<button type="button" class="action-item" onclick={handleExport}>
				<span class="action-item__icon action-item__icon--accent" aria-hidden="true">↓</span>
				<span>
					<span class="action-item__title">Export All Data</span>
					<span class="action-item__sub">Download as JSON · 100% yours</span>
				</span>
			</button>
		</li>
		<li>
			<label class="action-item">
				<span class="action-item__icon action-item__icon--accent" aria-hidden="true">↑</span>
				<span>
					<span class="action-item__title">Import Data</span>
					<span class="action-item__sub">Restore from a previous export</span>
					<input type="file" accept="application/json,.json" class="sr-only" onchange={handleImport} />
				</span>
			</label>
		</li>
		<li>
			<a class="action-item" href={resolve('/print')} target="_blank" rel="noopener">
				<span class="action-item__icon action-item__icon--accent" aria-hidden="true">🖨</span>
				<span>
					<span class="action-item__title">Print Service History</span>
					<span class="action-item__sub">Save as PDF via print dialog</span>
				</span>
			</a>
		</li>
		<li>
			<button type="button" class="action-item" onclick={() => (clearOpen = true)}>
				<span class="action-item__icon action-item__icon--danger" aria-hidden="true">×</span>
				<span>
					<span class="action-item__title action-item__title--danger">Clear All Data</span>
					<span class="action-item__sub">Remove all data from this device</span>
				</span>
			</button>
		</li>
	</ul>
	{#if importError}
		<p class="error" role="alert">{importError}</p>
	{/if}
</section>

<p class="footer">
	Myleage v0.1 · All data stays on your device<br />
	Open source · MIT License
</p>

<MaintenanceItemDialog bind:open={itemDialogOpen} item={editingItem} />
<ClearDataDialog bind:open={clearOpen} />

<style>
	.stats-row {
		display: flex;
		gap: var(--space-sm);
		margin-bottom: var(--space-md);
	}

	.mini-stat {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-lg);
	}

	.mini-stat__value {
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-bold);
		color: var(--color-accent);
	}

	.mini-stat__label {
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
	}

	.card {
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-xl);
		padding: var(--space-lg);
		margin-bottom: var(--space-md);
	}

	.card__header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: var(--space-md);
	}

	.card__header .section-label {
		margin-bottom: 0;
	}

	.section-label {
		display: block;
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-text-muted);
		margin-bottom: var(--space-md);
	}

	.empty-hint {
		margin: 0;
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.schedule-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.schedule-list__item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.schedule-list__name {
		display: block;
		font-weight: var(--font-weight-medium);
	}

	.schedule-list__interval {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.schedule-list__actions {
		display: flex;
		gap: var(--space-md);
	}

	.action-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.action-item {
		display: flex;
		align-items: center;
		gap: var(--space-md);
		width: 100%;
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--color-border-subtle);
		text-align: left;
		text-decoration: none;
		color: inherit;
	}

	.action-item:last-child {
		border-bottom: none;
	}

	.action-item__icon {
		width: 2.5rem;
		height: 2.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius-full);
		font-size: var(--font-size-lg);
		flex-shrink: 0;
	}

	.action-item__icon--accent {
		background: var(--color-accent-glow);
		color: var(--color-accent);
	}

	.action-item__icon--danger {
		background: var(--color-overdue-dim);
		color: var(--color-overdue);
	}

	.action-item__title {
		display: block;
		font-weight: var(--font-weight-medium);
	}

	.action-item__title--danger {
		color: var(--color-overdue);
	}

	.action-item__sub {
		display: block;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.link {
		font-size: var(--font-size-sm);
		color: var(--color-accent);
	}

	.link--danger {
		color: var(--color-overdue);
	}

	.error {
		margin: var(--space-md) 0 0;
		color: var(--color-overdue);
		font-size: var(--font-size-sm);
	}

	.footer {
		text-align: center;
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
		margin: var(--space-xl) 0;
		line-height: var(--line-height-normal);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		border: 0;
	}
</style>

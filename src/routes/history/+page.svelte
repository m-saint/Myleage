<script lang="ts">
	import BarChart from '$lib/components/BarChart.svelte';
	import Button from '$lib/components/Button.svelte';
	import Dialog from '$lib/components/Dialog.svelte';
	import EmptyState from '$lib/components/EmptyState.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import StatCard from '$lib/components/StatCard.svelte';
	import { formatCurrency, formatRecordMeta } from '$lib/utils/format';
	import {
		deleteServiceRecord,
		getFilteredRecords,
		getMaintenanceItemName,
		getRecords,
		getSchedule,
		getStats,
		updateServiceRecord
	} from '$lib/stores/app.svelte';
	import type { ServiceRecord, SortDirection, SortField } from '$lib/utils/types';

	const stats = $derived(getStats());
	const schedule = $derived(getSchedule());
	const records = $derived(getRecords());

	let filterItemId = $state('');
	let sortField = $state<SortField>('date');
	let sortDir = $state<SortDirection>('desc');
	let editRecord = $state<ServiceRecord | null>(null);
	let editOpen = $state(false);

	let editDate = $state('');
	let editMileage = $state(0);
	let editCost = $state(0);
	let editLocation = $state('');
	let editNotes = $state('');

	const filtered = $derived(getFilteredRecords(filterItemId || null, sortField, sortDir));

	$effect(() => {
		if (editRecord && editOpen) {
			editDate = editRecord.date.slice(0, 10);
			editMileage = editRecord.mileage;
			editCost = editRecord.cost;
			editLocation = editRecord.location;
			editNotes = editRecord.notes ?? '';
		}
	});

	function openEdit(record: ServiceRecord): void {
		editRecord = record;
		editOpen = true;
	}

	function saveEdit(): void {
		if (!editRecord) {
			return;
		}

		updateServiceRecord(editRecord.id, {
			date: editDate,
			mileage: editMileage,
			cost: editCost,
			location: editLocation,
			notes: editNotes || undefined
		});
		editOpen = false;
	}

	function handleDelete(id: string): void {
		if (confirm('Delete this service record?')) {
			deleteServiceRecord(id);
		}
	}
</script>

{#if records.length === 0}
	<EmptyState
		title="No service records"
		message="Log a service from the Services tab to build your history."
	/>
{:else}
	<div class="stats-row">
		<StatCard label="This Year" value={formatCurrency(stats.thisYearSpent)} variant="accent" />
		<StatCard label="All Time" value={formatCurrency(stats.totalSpent)} />
	</div>

	<section class="card" aria-label="Monthly spend">
		<h2 class="section-label">Monthly Spend</h2>
		<BarChart buckets={stats.monthlyBuckets} />
	</section>

	<section aria-label="All records">
		<div class="controls">
			<h2 class="section-heading">All Records ({filtered.length})</h2>
			<div class="filters">
				<select bind:value={filterItemId} aria-label="Filter by service">
					<option value="">All services</option>
					{#each schedule as item (item.id)}
						<option value={item.id}>{item.name}</option>
					{/each}
				</select>
				<select bind:value={sortField} aria-label="Sort by">
					<option value="date">Date</option>
					<option value="mileage">Mileage</option>
				</select>
				<select bind:value={sortDir} aria-label="Sort direction">
					<option value="desc">Newest first</option>
					<option value="asc">Oldest first</option>
				</select>
			</div>
		</div>

		<ul class="ledger">
			{#each filtered as record (record.id)}
				<li class="ledger__item">
					<div class="ledger__main">
						<div class="ledger__top">
							<span class="ledger__name">{getMaintenanceItemName(record.maintenanceItemId)}</span>
							<span class="ledger__cost">{formatCurrency(record.cost)}</span>
						</div>
						<p class="ledger__meta">{formatRecordMeta(record.date, record.mileage, record.location)}</p>
						{#if record.notes}
							<p class="ledger__notes">{record.notes}</p>
						{/if}
					</div>
					<div class="ledger__actions">
						<button type="button" class="link" onclick={() => openEdit(record)}>Edit</button>
						<button type="button" class="link link--danger" onclick={() => handleDelete(record.id)}>Delete</button>
					</div>
				</li>
			{/each}
		</ul>
	</section>
{/if}

<Dialog bind:open={editOpen} title="Edit Record">
	<FormField label="Date" id="edit-date">
		<input id="edit-date" type="date" bind:value={editDate} />
	</FormField>
	<FormField label="Mileage" id="edit-mileage">
		<input id="edit-mileage" type="number" min="0" bind:value={editMileage} />
	</FormField>
	<FormField label="Cost" id="edit-cost">
		<input id="edit-cost" type="number" min="0" step="0.01" bind:value={editCost} />
	</FormField>
	<FormField label="Location" id="edit-location">
		<input id="edit-location" type="text" bind:value={editLocation} />
	</FormField>
	<FormField label="Notes" id="edit-notes">
		<textarea id="edit-notes" rows="2" bind:value={editNotes}></textarea>
	</FormField>
	{#snippet footer()}
		<Button variant="secondary" onclick={() => (editOpen = false)}>Cancel</Button>
		<Button onclick={saveEdit}>Save</Button>
	{/snippet}
</Dialog>

<style>
	.stats-row {
		display: flex;
		gap: var(--space-sm);
		margin-bottom: var(--space-md);
	}

	.card {
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-xl);
		padding: var(--space-lg);
		margin-bottom: var(--space-lg);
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

	.controls {
		margin-bottom: var(--space-md);
	}

	.section-heading {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-text-muted);
		margin: 0 0 var(--space-sm);
	}

	.filters {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}

	.filters select {
		flex: 1;
		min-width: 6rem;
		padding: var(--space-sm);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		color: var(--color-text);
		font-size: var(--font-size-sm);
	}

	.ledger {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.ledger__item {
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.ledger__top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
	}

	.ledger__name {
		font-weight: var(--font-weight-semibold);
	}

	.ledger__cost {
		color: var(--color-accent);
		font-weight: var(--font-weight-semibold);
	}

	.ledger__meta {
		margin: var(--space-xs) 0 0;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.ledger__notes {
		margin: var(--space-xs) 0 0;
		font-size: var(--font-size-sm);
		color: var(--color-text-subtle);
		font-style: italic;
	}

	.ledger__actions {
		display: flex;
		gap: var(--space-md);
		margin-top: var(--space-sm);
	}

	.link {
		font-size: var(--font-size-sm);
		color: var(--color-accent);
	}

	.link--danger {
		color: var(--color-overdue);
	}
</style>

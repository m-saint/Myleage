<script lang="ts">
	import EmptyState from '$lib/components/EmptyState.svelte';
	import RadialGauge from '$lib/components/RadialGauge.svelte';
	import ServiceCard from '$lib/components/ServiceCard.svelte';
	import { formatCurrency, formatDate, formatMileage, formatVehicleName } from '$lib/utils/format';
	import {
		getHealthScore,
		getNeedsAttention,
		getRecentRecords,
		getSchedule,
		getStatusCounts,
		getVehicle,
		getMaintenanceItemName
	} from '$lib/stores/app.svelte';
	import { resolve } from '$app/paths';
	import { goto } from '$app/navigation';

	const vehicle = $derived(getVehicle());
	const schedule = $derived(getSchedule());
	const healthScore = $derived(getHealthScore());
	const statusCounts = $derived(getStatusCounts());
	const needsAttention = $derived(getNeedsAttention());
	const recentRecords = $derived(getRecentRecords());
</script>

{#if !vehicle}
	<EmptyState
		title="No vehicle"
		message="Set up your vehicle to get started."
		actionLabel="Go to Settings"
		onaction={() => goto(resolve('/settings'))}
	/>
{:else}
	<section class="vehicle-card" aria-label="Your vehicle">
		<div class="vehicle-card__header">
			<span class="section-label">Your Vehicle</span>
			<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
				<path d="M5 17h14M7 17l1-4h8l1 4M8 13l2-5h4l2 5" stroke="currentColor" stroke-width="1.5"/>
			</svg>
		</div>
		<h2 class="vehicle-card__name">
			{formatVehicleName(vehicle.year, vehicle.make, vehicle.model, vehicle.trim)}
		</h2>
		<p class="vehicle-card__odo">{formatMileage(vehicle.currentOdometer)}</p>
		<p class="vehicle-card__hint">Tap header mileage to update odometer</p>
	</section>

	{#if schedule.length === 0}
		<EmptyState
			title="No maintenance items"
			message="Add maintenance items in Settings to see health status and alerts."
			actionLabel="Go to Settings"
			onaction={() => goto(resolve('/settings'))}
		/>
	{:else}
	<section class="card" aria-label="Vehicle health">
		<span class="section-label">Vehicle Health</span>
		<RadialGauge score={healthScore} />
		<div class="health-pills">
			<span class="pill pill--good">{statusCounts.good} Good</span>
			<span class="pill pill--warning">{statusCounts.warning} Warning</span>
			<span class="pill pill--overdue">{statusCounts.overdue} Overdue</span>
		</div>
	</section>

	{#if needsAttention.length > 0}
		<section aria-label="Needs attention">
			<h2 class="section-heading">
				Needs Attention
				<span class="badge">{needsAttention.length}</span>
			</h2>
			<div class="stack">
				{#each needsAttention as item (item.id)}
					<ServiceCard {item} compact />
				{/each}
			</div>
		</section>
	{/if}

	{#if recentRecords.length > 0}
		<section aria-label="Recent service">
			<h2 class="section-label">Recent Service</h2>
			<ul class="recent-list">
				{#each recentRecords as record (record.id)}
					<li class="recent-list__item">
						<div>
							<span class="recent-list__name">{getMaintenanceItemName(record.maintenanceItemId)}</span>
							<span class="recent-list__meta">{formatDate(record.date)} · {formatMileage(record.mileage)}</span>
						</div>
						<span class="recent-list__cost">{formatCurrency(record.cost)}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
	{/if}
{/if}

<style>
	.vehicle-card,
	.card {
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-xl);
		padding: var(--space-lg);
		margin-bottom: var(--space-md);
	}

	.vehicle-card__header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		color: var(--color-text-muted);
	}

	.vehicle-card__name {
		margin: var(--space-sm) 0 0;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
	}

	.vehicle-card__odo {
		margin: var(--space-md) 0 var(--space-xs);
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-bold);
		color: var(--color-accent);
	}

	.vehicle-card__hint {
		margin: 0;
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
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

	.section-heading {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-text-muted);
		margin: var(--space-lg) 0 var(--space-md);
	}

	.badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 1.25rem;
		height: 1.25rem;
		padding: 0 var(--space-xs);
		background: var(--color-overdue);
		color: white;
		border-radius: var(--radius-full);
		font-size: var(--font-size-xs);
	}

	.health-pills {
		display: flex;
		justify-content: center;
		gap: var(--space-md);
		margin-top: var(--space-md);
	}

	.pill {
		font-size: var(--font-size-sm);
		font-weight: var(--font-weight-medium);
	}

	.pill--good {
		color: var(--color-good);
	}

	.pill--warning {
		color: var(--color-warning);
	}

	.pill--overdue {
		color: var(--color-overdue);
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.recent-list {
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.recent-list__item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--space-md) 0;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.recent-list__item:last-child {
		border-bottom: none;
	}

	.recent-list__name {
		display: block;
		font-weight: var(--font-weight-medium);
	}

	.recent-list__meta {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.recent-list__cost {
		color: var(--color-accent);
		font-weight: var(--font-weight-semibold);
	}
</style>

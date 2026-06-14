<script lang="ts">
	import { formatMileage } from '$lib/utils/format';
	import { getOverdueCount, getVehicle } from '$lib/stores/app.svelte';

	interface Props {
		onOdometerClick?: () => void;
	}

	let { onOdometerClick }: Props = $props();

	const vehicle = $derived(getVehicle());
	const overdueCount = $derived(getOverdueCount());
</script>

<header class="header">
	<div class="header__brand">
		<h1 class="header__title">Myleage</h1>
		{#if overdueCount > 0}
			<p class="header__alert" aria-live="polite">
				<span class="header__dot" aria-hidden="true"></span>
				{overdueCount} service{overdueCount === 1 ? '' : 's'} overdue
			</p>
		{/if}
	</div>
	{#if vehicle}
		<button type="button" class="header__odometer" onclick={onOdometerClick} aria-label="Update odometer">
			{formatMileage(vehicle.currentOdometer)}
		</button>
	{/if}
</header>

<style>
	.header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		padding: var(--space-md) var(--space-md) var(--space-sm);
		position: sticky;
		top: 0;
		z-index: var(--z-header);
		background: var(--color-bg);
	}

	.header__title {
		margin: 0;
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-bold);
		letter-spacing: -0.02em;
	}

	.header__alert {
		margin: var(--space-xs) 0 0;
		font-size: var(--font-size-sm);
		color: var(--color-overdue);
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.header__dot {
		width: 6px;
		height: 6px;
		border-radius: var(--radius-full);
		background: var(--color-overdue);
	}

	.header__odometer {
		padding: var(--space-sm) var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-full);
		color: var(--color-accent);
		font-weight: var(--font-weight-semibold);
		font-size: var(--font-size-sm);
		white-space: nowrap;
	}
</style>

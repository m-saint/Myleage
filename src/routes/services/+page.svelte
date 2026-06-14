<script lang="ts">
	import EmptyState from '$lib/components/EmptyState.svelte';
	import LogServiceDialog from '$lib/components/LogServiceDialog.svelte';
	import ServiceCard from '$lib/components/ServiceCard.svelte';
	import { STATUS_GROUP_LABELS } from '$lib/utils/constants';
	import { getGroupedSchedule, getSchedule } from '$lib/stores/app.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	const schedule = $derived(getSchedule());
	const grouped = $derived(getGroupedSchedule());

	let logOpen = $state(false);
	let selectedItemId = $state<string | null>(null);

	const groups = [
		{ key: 'overdue' as const, label: STATUS_GROUP_LABELS.overdue },
		{ key: 'warning' as const, label: STATUS_GROUP_LABELS.warning },
		{ key: 'good' as const, label: STATUS_GROUP_LABELS.good }
	];
</script>

{#if schedule.length === 0}
	<EmptyState
		title="No maintenance items"
		message="Add items in Settings to track your service schedule."
		actionLabel="Go to Settings"
		onaction={() => goto(resolve('/settings'))}
	/>
{:else}
	<p class="hint">Tap any item to log a completed service.</p>

	{#each groups as group (group.key)}
		{#if grouped[group.key].length > 0}
			<section class="group" aria-label="{group.label}">
				<h2 class="group__heading">
					{group.label}
					<span class="group__count">{grouped[group.key].length}</span>
				</h2>
				<div class="stack">
					{#each grouped[group.key] as item (item.id)}
						<ServiceCard
							{item}
							onclick={() => {
								selectedItemId = item.id;
								logOpen = true;
							}}
						/>
					{/each}
				</div>
			</section>
		{/if}
	{/each}

	<LogServiceDialog bind:open={logOpen} preselectedItemId={selectedItemId} />
{/if}

<style>
	.hint {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		margin: 0 0 var(--space-md);
	}

	.group {
		margin-bottom: var(--space-lg);
	}

	.group__heading {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-text-muted);
		margin: 0 0 var(--space-md);
	}

	.group__count {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		min-width: 1.25rem;
		height: 1.25rem;
		padding: 0 var(--space-xs);
		background: var(--color-surface);
		border-radius: var(--radius-full);
		font-size: var(--font-size-xs);
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}
</style>

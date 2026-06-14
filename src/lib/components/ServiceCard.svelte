<script lang="ts">
	import ProgressBar from './ProgressBar.svelte';
	import ServiceIcon from './ServiceIcon.svelte';
	import { formatInterval, formatLastService, formatStatusDetail, statusLabel } from '$lib/utils/format';
	import type { MaintenanceItemWithStatus } from '$lib/utils/types';

	interface Props {
		item: MaintenanceItemWithStatus;
		onclick?: () => void;
		compact?: boolean;
	}

	let { item, onclick, compact = false }: Props = $props();
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<article
	class="service-card service-card--{item.statusResult.status}"
	class:service-card--clickable={!!onclick}
	class:service-card--compact={compact}
	role={onclick ? 'button' : undefined}
	tabindex={onclick ? 0 : undefined}
	onclick={onclick}
	onkeydown={(e) => {
		if (onclick && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			onclick();
		}
	}}
>
	<div class="service-card__top">
		<div class="service-card__icon">
			<ServiceIcon iconKey={item.iconKey} />
		</div>
		<div class="service-card__info">
			<h3 class="service-card__name">{item.name}</h3>
			<p class="service-card__interval">{formatInterval(item)}</p>
		</div>
		<span class="service-card__status service-card__status--{item.statusResult.status}">
			{statusLabel(item.statusResult.status)}
		</span>
	</div>
	<ProgressBar progress={item.statusResult.progress} status={item.statusResult.status} />
	<div class="service-card__bottom">
		<span class="service-card__detail service-card__detail--{item.statusResult.status}">
			{formatStatusDetail(item.statusResult)}
		</span>
		<span class="service-card__last">{formatLastService(item.statusResult)}</span>
	</div>
</article>

<style>
	.service-card {
		padding: var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-lg);
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}

	.service-card--clickable {
		cursor: pointer;
		transition: background var(--transition-fast);
	}

	.service-card--clickable:hover {
		background: var(--color-surface-hover);
	}

	.service-card__top {
		display: flex;
		align-items: flex-start;
		gap: var(--space-md);
	}

	.service-card__icon {
		flex-shrink: 0;
		width: 2.5rem;
		height: 2.5rem;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--color-bg-elevated);
		border-radius: var(--radius-full);
	}

	.service-card__info {
		flex: 1;
		min-width: 0;
	}

	.service-card__name {
		margin: 0;
		font-size: var(--font-size-base);
		font-weight: var(--font-weight-semibold);
	}

	.service-card__interval {
		margin: 0;
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.service-card__status {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		text-transform: capitalize;
		white-space: nowrap;
	}

	.service-card__status--good {
		color: var(--color-good);
	}

	.service-card__status--warning {
		color: var(--color-warning);
	}

	.service-card__status--overdue {
		color: var(--color-overdue);
	}

	.service-card__bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--space-sm);
		font-size: var(--font-size-sm);
	}

	.service-card__detail--good {
		color: var(--color-good);
	}

	.service-card__detail--warning {
		color: var(--color-warning);
	}

	.service-card__detail--overdue {
		color: var(--color-overdue);
	}

	.service-card__last {
		color: var(--color-text-subtle);
		font-size: var(--font-size-xs);
		white-space: nowrap;
	}
</style>

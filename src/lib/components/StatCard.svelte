<script lang="ts">
	interface Props {
		label: string;
		value: string;
		variant?: 'default' | 'accent';
	}

	let { label, value, variant = 'default' }: Props = $props();
</script>

<div class="stat-card">
	<span class="stat-card__label">{label}</span>
	<span class="stat-card__value stat-card__value--{variant}">{value}</span>
</div>

<style>
	.stat-card {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		padding: var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-lg);
	}

	.stat-card__label {
		font-size: var(--font-size-xs);
		font-weight: var(--font-weight-semibold);
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.stat-card__value {
		font-size: var(--font-size-xl);
		font-weight: var(--font-weight-bold);
		line-height: var(--line-height-tight);
	}

	.stat-card__value--default {
		color: var(--color-text);
	}

	.stat-card__value--accent {
		color: var(--color-accent);
	}
</style>

<script lang="ts">
	interface Props {
		title: string;
		message: string;
		actionLabel?: string;
		onaction?: () => void;
	}

	let { title, message, actionLabel, onaction }: Props = $props();
</script>

<div class="empty">
	<h2 class="empty__title">{title}</h2>
	<p class="empty__message">{message}</p>
	{#if actionLabel && onaction}
		<button type="button" class="empty__action" onclick={onaction}>{actionLabel}</button>
	{/if}
</div>

<style>
	.empty {
		text-align: center;
		padding: var(--space-xl) var(--space-md);
	}

	.empty__title {
		margin: 0 0 var(--space-sm);
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
	}

	.empty__message {
		margin: 0 0 var(--space-lg);
		color: var(--color-text-muted);
		font-size: var(--font-size-sm);
	}

	.empty__action {
		color: var(--color-accent);
		font-weight: var(--font-weight-semibold);
		text-decoration: underline;
	}
</style>

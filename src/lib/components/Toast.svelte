<script lang="ts">
	import { dismissToast, getToast } from '$lib/stores/app.svelte';

	const message = $derived(getToast());
</script>

{#if message}
	<div class="toast" role="status" aria-live="polite">
		<span>{message}</span>
		<button type="button" class="toast__close" aria-label="Dismiss" onclick={dismissToast}>×</button>
	</div>
{/if}

<style>
	.toast {
		position: fixed;
		bottom: calc(var(--nav-height) + var(--space-md));
		left: 50%;
		transform: translateX(-50%);
		display: flex;
		align-items: center;
		gap: var(--space-md);
		padding: var(--space-sm) var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-card);
		z-index: var(--z-toast);
		font-size: var(--font-size-sm);
		max-width: calc(var(--max-width-app) - 2rem);
	}

	.toast__close {
		color: var(--color-text-muted);
		font-size: 1.25rem;
		line-height: 1;
	}
</style>

<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		open?: boolean;
		title: string;
		onclose?: () => void;
		children: Snippet;
		footer?: Snippet;
	}

	let { open = $bindable(false), title, onclose, children, footer }: Props = $props();
	let dialogEl = $state<HTMLDialogElement | null>(null);

	$effect(() => {
		if (!dialogEl) {
			return;
		}

		if (open && !dialogEl.open) {
			dialogEl.showModal();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleClose(): void {
		open = false;
		onclose?.();
	}
</script>

<dialog
	bind:this={dialogEl}
	class="dialog"
	onclose={handleClose}
	onclick={(event) => {
		if (event.target === dialogEl) {
			handleClose();
		}
	}}
>
	<header class="dialog__header">
		<h2 class="dialog__title">{title}</h2>
		<button type="button" class="dialog__close" aria-label="Close" onclick={handleClose}>×</button>
	</header>
	<div class="dialog__body">
		{@render children()}
	</div>
	{#if footer}
		<footer class="dialog__footer">
			{@render footer()}
		</footer>
	{/if}
</dialog>

<style>
	.dialog {
		margin: auto;
		padding: 0;
		border: 1px solid var(--color-border);
		border-radius: var(--radius-lg);
		background: var(--color-bg-elevated);
		color: var(--color-text);
		width: min(24rem, calc(100vw - 2rem));
		max-height: calc(100dvh - 2rem);
		overflow: hidden;
	}

	.dialog::backdrop {
		background: rgba(0, 0, 0, 0.7);
	}

	.dialog__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-md) var(--space-lg);
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.dialog__title {
		margin: 0;
		font-size: var(--font-size-lg);
		font-weight: var(--font-weight-semibold);
	}

	.dialog__close {
		font-size: 1.5rem;
		line-height: 1;
		color: var(--color-text-muted);
		padding: var(--space-xs);
	}

	.dialog__body {
		padding: var(--space-lg);
		overflow-y: auto;
		max-height: 60dvh;
	}

	.dialog__footer {
		display: flex;
		gap: var(--space-sm);
		justify-content: flex-end;
		padding: var(--space-md) var(--space-lg);
		border-top: 1px solid var(--color-border-subtle);
	}
</style>

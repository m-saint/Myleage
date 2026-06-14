<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
		size?: 'sm' | 'md' | 'lg';
		fullWidth?: boolean;
		disabled?: boolean;
		type?: 'button' | 'submit' | 'reset';
		onclick?: (event: MouseEvent) => void;
		children: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		fullWidth = false,
		disabled = false,
		type = 'button',
		onclick,
		children
	}: Props = $props();
</script>

<button
	{type}
	class="btn btn--{variant} btn--{size}"
	class:btn--full={fullWidth}
	{disabled}
	{onclick}
>
	{@render children()}
</button>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-sm);
		border-radius: var(--radius-md);
		font-weight: var(--font-weight-semibold);
		transition: background var(--transition-fast), opacity var(--transition-fast);
	}

	.btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.btn--sm {
		padding: var(--space-sm) var(--space-md);
		font-size: var(--font-size-sm);
	}

	.btn--md {
		padding: 0.75rem var(--space-lg);
		font-size: var(--font-size-base);
	}

	.btn--lg {
		padding: var(--space-md) var(--space-xl);
		font-size: var(--font-size-lg);
	}

	.btn--full {
		width: 100%;
	}

	.btn--primary {
		background: var(--color-accent);
		color: #0a0a0f;
	}

	.btn--primary:hover:not(:disabled) {
		background: var(--color-accent-dim);
	}

	.btn--secondary {
		background: var(--color-surface);
		color: var(--color-text);
		border: 1px solid var(--color-border);
	}

	.btn--secondary:hover:not(:disabled) {
		background: var(--color-surface-hover);
	}

	.btn--danger {
		background: transparent;
		color: var(--color-overdue);
		border: 1px solid var(--color-overdue);
	}

	.btn--ghost {
		background: transparent;
		color: var(--color-text-muted);
	}
</style>

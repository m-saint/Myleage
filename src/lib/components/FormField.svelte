<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		label: string;
		id: string;
		hint?: string;
		error?: string | null;
		children: Snippet;
	}

	let { label, id, hint, error, children }: Props = $props();
</script>

<div class="field">
	<label class="field__label" for={id}>{label}</label>
	{@render children()}
	{#if hint && !error}
		<p class="field__hint" id="{id}-hint">{hint}</p>
	{/if}
	{#if error}
		<p class="field__error" id="{id}-error" role="alert">{error}</p>
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		margin-bottom: var(--space-md);
	}

	.field__label {
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
		font-weight: var(--font-weight-medium);
	}

	.field__hint {
		margin: 0;
		font-size: var(--font-size-xs);
		color: var(--color-text-subtle);
	}

	.field__error {
		margin: 0;
		font-size: var(--font-size-xs);
		color: var(--color-overdue);
	}

	.field :global(input),
	.field :global(select),
	.field :global(textarea) {
		width: 100%;
		padding: 0.75rem var(--space-md);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
		background: var(--color-surface);
		color: var(--color-text);
	}

	.field :global(input:focus),
	.field :global(select:focus),
	.field :global(textarea:focus) {
		border-color: var(--color-accent);
		outline: none;
	}
</style>

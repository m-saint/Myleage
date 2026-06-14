<script lang="ts">
	interface Props {
		value: number;
		min?: number;
		max?: number;
		step?: number;
		onchange?: (value: number) => void;
	}

	let { value = $bindable(), min = 0, max = 2100, step = 1, onchange }: Props = $props();

	function decrement(): void {
		const next = Math.max(min, value - step);
		value = next;
		onchange?.(next);
	}

	function increment(): void {
		const next = Math.min(max, value + step);
		value = next;
		onchange?.(next);
	}
</script>

<div class="stepper">
	<button type="button" class="stepper__btn" aria-label="Decrease" onclick={decrement}>−</button>
	<span class="stepper__value">{value}</span>
	<button type="button" class="stepper__btn" aria-label="Increase" onclick={increment}>+</button>
</div>

<style>
	.stepper {
		display: flex;
		align-items: center;
		gap: var(--space-sm);
	}

	.stepper__btn {
		width: 2.5rem;
		height: 2.5rem;
		border-radius: var(--radius-md);
		background: var(--color-surface);
		border: 1px solid var(--color-border);
		color: var(--color-text);
		font-size: var(--font-size-lg);
	}

	.stepper__value {
		min-width: 3rem;
		text-align: center;
		font-weight: var(--font-weight-semibold);
		font-size: var(--font-size-lg);
	}
</style>

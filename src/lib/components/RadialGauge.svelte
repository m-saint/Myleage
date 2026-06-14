<script lang="ts">
	import { healthScoreColor } from '$lib/utils/health';

	interface Props {
		score: number;
		size?: number;
	}

	let { score, size = 160 }: Props = $props();

	const strokeWidth = 10;
	const radius = $derived((size - strokeWidth) / 2);
	const circumference = $derived(2 * Math.PI * radius);
	const offset = $derived(circumference - (score / 100) * circumference);
	const color = $derived(healthScoreColor(score));
</script>

<div class="gauge" style="width: {size}px; height: {size}px">
	<svg width={size} height={size} viewBox="0 0 {size} {size}" aria-hidden="true">
		<circle
			cx={size / 2}
			cy={size / 2}
			r={radius}
			fill="none"
			stroke="var(--color-border-subtle)"
			stroke-width={strokeWidth}
		/>
		<circle
			cx={size / 2}
			cy={size / 2}
			r={radius}
			fill="none"
			stroke={color}
			stroke-width={strokeWidth}
			stroke-linecap="round"
			stroke-dasharray={circumference}
			stroke-dashoffset={offset}
			transform="rotate(-90 {size / 2} {size / 2})"
			class="gauge__arc"
		/>
	</svg>
	<div class="gauge__label">
		<span class="gauge__score">{score}%</span>
		<span class="gauge__text">Health Score</span>
	</div>
</div>

<style>
	.gauge {
		position: relative;
		margin: 0 auto;
	}

	.gauge__arc {
		transition: stroke-dashoffset var(--transition-normal);
		filter: drop-shadow(0 0 8px currentColor);
	}

	.gauge__label {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.gauge__score {
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-bold);
		line-height: 1;
	}

	.gauge__text {
		font-size: var(--font-size-xs);
		color: var(--color-text-muted);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		margin-top: var(--space-xs);
	}
</style>

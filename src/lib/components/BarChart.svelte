<script lang="ts">
	import type { MonthlySpendBucket } from '$lib/utils/types';

	interface Props {
		buckets: MonthlySpendBucket[];
		height?: number;
	}

	let { buckets, height = 120 }: Props = $props();

	const maxTotal = $derived(Math.max(100, ...buckets.map((b) => b.total)));
	const barWidth = 24;
	const gap = 8;
	const chartWidth = $derived(buckets.length * (barWidth + gap));
	const padding = { top: 8, bottom: 24, left: 36, right: 8 };
</script>

<figure class="chart" aria-label="Monthly spending chart">
	<svg
		width="100%"
		height={height}
		viewBox="0 0 {chartWidth + padding.left + padding.right} {height}"
		preserveAspectRatio="xMidYMid meet"
	>
		{#each [0, 25, 50, 100] as tick (tick)}
			{@const y = padding.top + (1 - tick / maxTotal) * (height - padding.top - padding.bottom)}
			<line
				x1={padding.left}
				y1={y}
				x2={chartWidth + padding.left}
				y2={y}
				stroke="var(--color-border-subtle)"
				stroke-width="1"
			/>
			<text x={padding.left - 4} y={y + 4} text-anchor="end" class="chart__tick">${tick}</text>
		{/each}

		{#each buckets as bucket, i (bucket.year + '-' + bucket.month)}
			{@const barHeight = (bucket.total / maxTotal) * (height - padding.top - padding.bottom)}
			{@const x = padding.left + i * (barWidth + gap)}
			{@const y = height - padding.bottom - barHeight}
			<rect
				{x}
				{y}
				width={barWidth}
				height={Math.max(barHeight, bucket.total > 0 ? 4 : 0)}
				rx="4"
				class="chart__bar"
			/>
			<text x={x + barWidth / 2} y={height - 4} text-anchor="middle" class="chart__label">
				{bucket.label}
			</text>
		{/each}
	</svg>
</figure>

<style>
	.chart {
		margin: 0;
		width: 100%;
	}

	.chart :global(.chart__tick),
	.chart :global(.chart__label) {
		fill: var(--color-text-subtle);
		font-size: 10px;
	}

	.chart :global(.chart__bar) {
		fill: var(--color-accent);
	}
</style>

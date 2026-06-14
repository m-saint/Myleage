<script lang="ts">
	import type { ServiceStatus } from '$lib/utils/types';

	interface Props {
		progress: number;
		status: ServiceStatus;
	}

	let { progress, status }: Props = $props();
</script>

<div class="progress" role="progressbar" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
	<div class="progress__fill progress__fill--{status}" style="width: {Math.min(100, Math.max(0, progress * 100))}%"></div>
</div>

<style>
	.progress {
		height: 4px;
		border-radius: var(--radius-full);
		background: var(--color-border-subtle);
		overflow: hidden;
	}

	.progress__fill {
		height: 100%;
		border-radius: var(--radius-full);
		transition: width var(--transition-normal);
	}

	.progress__fill--good {
		background: var(--color-good);
	}

	.progress__fill--warning {
		background: var(--color-warning);
	}

	.progress__fill--overdue {
		background: var(--color-overdue);
	}
</style>

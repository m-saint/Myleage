<script lang="ts">
	interface Props {
		iconKey: string;
		size?: number;
	}

	let { iconKey, size = 24 }: Props = $props();
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" class="icon">
	{#if iconKey === 'oil'}
		<path d="M12 3v4M8 7h8M10 11h4v8H10z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
		<path d="M12 7c-2 3-4 5-4 8a4 4 0 108 0c0-3-2-5-4-8z" stroke="currentColor" stroke-width="1.5"/>
	{:else if iconKey === 'filter' || iconKey === 'air-filter'}
		<rect x="6" y="4" width="12" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/>
		<path d="M9 8h6M9 12h6M9 16h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
	{:else if iconKey === 'cabin-filter'}
		<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/>
		<path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
	{:else if iconKey === 'tire'}
		<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/>
		<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/>
	{:else if iconKey === 'brake'}
		<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/>
		<path d="M12 4v16" stroke="currentColor" stroke-width="1.5"/>
	{:else if iconKey === 'fluid'}
		<path d="M12 3c-3 5-6 8-6 12a6 6 0 1012 0c0-4-3-7-6-12z" stroke="currentColor" stroke-width="1.5"/>
	{:else if iconKey === 'spark'}
		<path d="M13 3L8 13h4l-1 8 7-12h-4l-1-6z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
	{:else if iconKey === 'wiper'}
		<path d="M4 16l8-10 8 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
		<path d="M6 18h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
	{:else if iconKey === 'inspection'}
		<path d="M9 11l2 2 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
		<rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/>
	{:else}
		<circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.5"/>
		<path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
	{/if}
</svg>

<style>
	.icon {
		color: var(--color-text-muted);
	}
</style>

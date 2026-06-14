<script lang="ts">
	import { base, resolve } from '$app/paths';
	import { page } from '$app/stores';
	import { getOverdueCount } from '$lib/stores/app.svelte';

	const tabs = [
		{ href: '/', label: 'Dashboard', icon: 'dashboard' },
		{ href: '/services', label: 'Services', icon: 'services' },
		{ href: '/history', label: 'History', icon: 'history' },
		{ href: '/settings', label: 'Settings', icon: 'settings' }
	] as const;

	const overdueCount = $derived(getOverdueCount());

	function isActive(pathname: string, href: string): boolean {
		const normalized = pathname.replace(/\/$/, '') || '/';
		const target = href.replace(/\/$/, '') || '/';
		return normalized === target || normalized === `${base}${target}`.replace(/\/$/, '');
	}
</script>

<nav class="nav" aria-label="Main navigation">
	{#each tabs as tab (tab.href)}
		<a
			href={resolve(tab.href)}
			class="nav__item"
			class:nav__item--active={isActive($page.url.pathname, tab.href)}
			aria-current={isActive($page.url.pathname, tab.href) ? 'page' : undefined}
		>
			<span class="nav__icon-wrap">
				<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
					{#if tab.icon === 'dashboard'}
						<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/>
						<path d="M12 7v5l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
					{:else if tab.icon === 'services'}
						<path d="M14 6l-8 8v4h4l8-8-4-4z" stroke="currentColor" stroke-width="1.5"/>
						<path d="M16 4l4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
					{:else if tab.icon === 'history'}
						<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5"/>
						<path d="M12 7v5h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
					{:else}
						<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/>
						<path d="M12 3v2M12 19v2M3 12h2M19 12h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
					{/if}
				</svg>
				{#if tab.icon === 'services' && overdueCount > 0}
					<span class="nav__badge" aria-label="{overdueCount} overdue"></span>
				{/if}
			</span>
			<span class="nav__label">{tab.label}</span>
		</a>
	{/each}
</nav>

<style>
	.nav {
		position: fixed;
		bottom: 0;
		left: 50%;
		transform: translateX(-50%);
		width: min(var(--max-width-app), 100%);
		display: flex;
		justify-content: space-around;
		padding: var(--space-sm) var(--space-md) calc(var(--space-sm) + var(--safe-bottom));
		background: var(--color-bg-elevated);
		border-top: 1px solid var(--color-border-subtle);
		z-index: var(--z-nav);
	}

	.nav__item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2px;
		color: var(--color-text-muted);
		text-decoration: none;
		font-size: var(--font-size-xs);
		padding: var(--space-xs);
		min-width: 4rem;
	}

	.nav__item--active {
		color: var(--color-accent);
	}

	.nav__icon-wrap {
		position: relative;
	}

	.nav__badge {
		position: absolute;
		top: -2px;
		right: -4px;
		width: 8px;
		height: 8px;
		background: var(--color-overdue);
		border-radius: var(--radius-full);
	}
</style>

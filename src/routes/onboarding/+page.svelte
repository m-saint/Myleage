<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import Button from '$lib/components/Button.svelte';
	import FormField from '$lib/components/FormField.svelte';
	import Stepper from '$lib/components/Stepper.svelte';
	import { vehicleProfiles } from '$lib/profiles/manifest';
	import { createVehicle, importData } from '$lib/stores/app.svelte';

	let year = $state(new Date().getFullYear());
	let make = $state('');
	let model = $state('');
	let trim = $state('');
	let currentOdometer = $state(0);
	let profileId = $state('');
	let importError = $state<string | null>(null);

	async function handleImport(event: Event): Promise<void> {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];

		if (!file) {
			return;
		}

		importError = null;

		try {
			const { readJsonFile } = await import('$lib/utils/serialize');
			const data = await readJsonFile(file);
			importData(data, 'replace');
			goto(resolve('/'));
		} catch (error) {
			importError = error instanceof Error ? error.message : 'Import failed.';
		}

		input.value = '';
	}

	function handleSubmit(event: Event): void {
		event.preventDefault();

		if (!make.trim() || !model.trim()) {
			return;
		}

		createVehicle({
			year,
			make,
			model,
			trim: trim || undefined,
			currentOdometer,
			profileId: profileId || undefined
		});

		goto(resolve('/'));
	}
</script>

<div class="onboarding">
	<header class="onboarding__header">
		<h1 class="onboarding__title">Myleage</h1>
		<p class="onboarding__subtitle">Set up your vehicle to start tracking maintenance.</p>
	</header>

	<form class="onboarding__form" onsubmit={handleSubmit}>
		{#if vehicleProfiles.length > 0}
			<FormField label="Pre-configured profile (optional)" id="profile">
				<select id="profile" bind:value={profileId}>
					<option value="">Custom — build your own schedule</option>
					{#each vehicleProfiles as profile (profile.id)}
						<option value={profile.id}>{profile.label}</option>
					{/each}
				</select>
			</FormField>
		{/if}

		<FormField label="Year" id="year">
			<Stepper bind:value={year} min={1980} max={new Date().getFullYear() + 1} />
		</FormField>

		<FormField label="Make" id="make">
			<input id="make" type="text" bind:value={make} required placeholder="Toyota" />
		</FormField>

		<FormField label="Model" id="model">
			<input id="model" type="text" bind:value={model} required placeholder="Camry" />
		</FormField>

		<FormField label="Trim (optional)" id="trim">
			<input id="trim" type="text" bind:value={trim} placeholder="XSE" />
		</FormField>

		<FormField label="Starting odometer" id="odometer">
			<input id="odometer" type="number" min="0" bind:value={currentOdometer} required />
		</FormField>

		<Button type="submit" fullWidth>Get Started</Button>
	</form>

	<div class="onboarding__restore">
		<p class="onboarding__restore-label">Restoring from a backup?</p>
		<label class="onboarding__restore-btn">
			Import Data
			<input type="file" accept="application/json,.json" class="sr-only" onchange={handleImport} />
		</label>
		{#if importError}
			<p class="onboarding__error" role="alert">{importError}</p>
		{/if}
	</div>
</div>

<style>
	.onboarding {
		min-height: 100dvh;
		max-width: var(--max-width-app);
		margin: 0 auto;
		padding: var(--space-xl) var(--space-md);
	}

	.onboarding__title {
		margin: 0;
		font-size: var(--font-size-2xl);
		font-weight: var(--font-weight-bold);
	}

	.onboarding__subtitle {
		margin: var(--space-sm) 0 var(--space-xl);
		color: var(--color-text-muted);
	}

	.onboarding__form {
		display: flex;
		flex-direction: column;
	}

	.onboarding__restore {
		margin-top: var(--space-xl);
		text-align: center;
	}

	.onboarding__restore-label {
		margin: 0 0 var(--space-sm);
		font-size: var(--font-size-sm);
		color: var(--color-text-muted);
	}

	.onboarding__restore-btn {
		color: var(--color-accent);
		font-weight: var(--font-weight-semibold);
		cursor: pointer;
		text-decoration: underline;
	}

	.onboarding__error {
		margin: var(--space-sm) 0 0;
		color: var(--color-overdue);
		font-size: var(--font-size-sm);
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		border: 0;
	}
</style>

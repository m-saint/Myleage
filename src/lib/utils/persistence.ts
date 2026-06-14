import { STORAGE_KEY } from '../utils/constants';
import { createEmptyAppData, validateAppData } from '../utils/validate';
import { parseAppData } from '../utils/serialize';
import type { AppData } from '../utils/types';

function migrate(data: AppData): AppData {
	// Future schema migrations go here; v1 passes through unchanged.
	return data;
}

export function loadAppData(): AppData {
	if (typeof localStorage === 'undefined') {
		return createEmptyAppData();
	}

	const raw = localStorage.getItem(STORAGE_KEY);

	if (!raw) {
		return createEmptyAppData();
	}

	try {
		const parsed = parseAppData(raw);
		return migrate(parsed);
	} catch {
		return createEmptyAppData();
	}
}

export function saveAppData(data: AppData): void {
	if (typeof localStorage === 'undefined') {
		return;
	}

	localStorage.setItem(STORAGE_KEY, JSON.stringify(validateAppData(data)));
}

export function clearAppData(): void {
	if (typeof localStorage === 'undefined') {
		return;
	}

	localStorage.removeItem(STORAGE_KEY);
}

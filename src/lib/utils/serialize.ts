import type { AppData } from './types';
import { validateAppData } from './validate';

export function serializeAppData(data: AppData): string {
	return JSON.stringify(data, null, 2);
}

export function parseAppData(json: string): AppData {
	const parsed: unknown = JSON.parse(json);
	return validateAppData(parsed);
}

export function downloadJson(data: AppData, filename = 'myleage-backup.json'): void {
	const blob = new Blob([serializeAppData(data)], { type: 'application/json' });
	const url = URL.createObjectURL(blob);
	const anchor = document.createElement('a');
	anchor.href = url;
	anchor.download = filename;
	anchor.click();
	URL.revokeObjectURL(url);
}

export async function readJsonFile(file: File): Promise<AppData> {
	const text = await file.text();
	return parseAppData(text);
}

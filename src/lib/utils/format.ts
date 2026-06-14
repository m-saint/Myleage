import { STATUS_LABELS } from './constants';
import type { MaintenanceItem, ServiceStatus, StatusResult } from './types';

export function formatMileage(miles: number): string {
	return `${miles.toLocaleString('en-US')} mi`;
}

export function formatCurrency(amount: number): string {
	if (amount === 0) {
		return 'Free';
	}

	return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

export function formatDate(iso: string, style: 'short' | 'long' = 'short'): string {
	const date = new Date(iso);

	if (style === 'long') {
		return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
	}

	return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatInterval(item: MaintenanceItem): string {
	const parts: string[] = [];

	if (item.mileageInterval) {
		parts.push(`${item.mileageInterval.toLocaleString('en-US')} mi`);
	}

	if (item.monthInterval) {
		parts.push(`${item.monthInterval} mo`);
	}

	return parts.join(' · ');
}

function formatRemainingMiles(remaining: number): string {
	const abs = Math.abs(remaining);
	const formatted = abs.toLocaleString('en-US');

	if (remaining < 0) {
		return `${formatted} mi past due`;
	}

	return `${formatted} mi remaining`;
}

function formatRemainingMonths(remaining: number): string {
	const abs = Math.abs(remaining);

	if (remaining < 0) {
		return `${abs} mo past due`;
	}

	return `${abs} mo remaining`;
}

/** Human-readable remaining/past-due text for a status result. */
export function formatStatusDetail(result: StatusResult): string {
	const parts: string[] = [];

	if (result.remainingMiles != null) {
		parts.push(formatRemainingMiles(result.remainingMiles));
	}

	if (result.remainingMonths != null) {
		parts.push(formatRemainingMonths(result.remainingMonths));
	}

	if (parts.length === 0) {
		return 'No interval set';
	}

	if (parts.length === 1) {
		return parts[0];
	}

	const milesPart = parts[0];
	const monthsPart = parts[1];

	const isPastDue = result.status === 'overdue';
	const connector = isPastDue ? ' and ' : ' or ';

	return `${milesPart}${connector}${monthsPart}`;
}

export function formatLastService(result: StatusResult): string {
	if (!result.lastServiceDate) {
		return 'Never serviced';
	}

	return `Last ${formatDate(result.lastServiceDate)}`;
}

export function formatVehicleName(year: number, make: string, model: string, trim?: string): string {
	const base = `${year} ${make} ${model}`;
	return trim ? `${base} ${trim}` : base;
}

export function statusLabel(status: ServiceStatus): string {
	return STATUS_LABELS[status];
}

export function formatRecordMeta(date: string, mileage: number, location: string): string {
	return `${formatDate(date)} · ${formatMileage(mileage)} · ${location}`;
}

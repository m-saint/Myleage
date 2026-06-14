import { WARN_MILES, WARN_MONTHS } from './constants';
import type { MaintenanceItem, ServiceRecord, ServiceStatus, StatusResult } from './types';

/** Whole months between two ISO date strings (floor). */
export function monthsBetween(fromIso: string, toIso: string): number {
	const from = new Date(fromIso);
	const to = new Date(toIso);
	const months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());

	if (to.getDate() < from.getDate()) {
		return months - 1;
	}

	return months;
}

function worstStatus(a: ServiceStatus, b: ServiceStatus): ServiceStatus {
	const rank = { overdue: 0, warning: 1, good: 2 };
	return rank[a] <= rank[b] ? a : b;
}

function statusFromRemainingMiles(remaining: number): ServiceStatus {
	if (remaining <= 0) {
		return 'overdue';
	}

	if (remaining <= WARN_MILES) {
		return 'warning';
	}

	return 'good';
}

function statusFromRemainingMonths(remaining: number): ServiceStatus {
	if (remaining <= 0) {
		return 'overdue';
	}

	if (remaining <= WARN_MONTHS) {
		return 'warning';
	}

	return 'good';
}

function computeProgress(remaining: number, interval: number): number {
	if (interval <= 0) {
		return 0;
	}

	const used = interval - remaining;
	return Math.min(1, Math.max(0, used / interval));
}

function getLastRecord(records: ServiceRecord[], itemId: string): ServiceRecord | null {
	const itemRecords = records
		.filter((record) => record.maintenanceItemId === itemId)
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

	return itemRecords[0] ?? null;
}

function statusWithoutRecord(item: MaintenanceItem): StatusResult {
	const hasMileage = item.mileageInterval != null && item.mileageInterval > 0;
	const hasTime = item.monthInterval != null && item.monthInterval > 0;

	return {
		status: hasMileage || hasTime ? 'overdue' : 'good',
		remainingMiles: hasMileage ? 0 : null,
		remainingMonths: hasTime ? 0 : null,
		progress: hasMileage || hasTime ? 1 : 0,
		lastServiceDate: null,
		lastServiceMileage: null
	};
}

function applyMileageDimension(
	item: MaintenanceItem,
	lastRecord: ServiceRecord,
	currentOdometer: number,
	status: ServiceStatus,
	progress: number
): { status: ServiceStatus; remainingMiles: number | null; progress: number } {
	if (item.mileageInterval == null || item.mileageInterval <= 0) {
		return { status, remainingMiles: null, progress };
	}

	const milesSince = currentOdometer - lastRecord.mileage;
	const remainingMiles = item.mileageInterval - milesSince;

	return {
		status: worstStatus(status, statusFromRemainingMiles(remainingMiles)),
		remainingMiles,
		progress: Math.max(progress, computeProgress(remainingMiles, item.mileageInterval))
	};
}

function applyTimeDimension(
	item: MaintenanceItem,
	lastRecord: ServiceRecord,
	referenceDate: string,
	status: ServiceStatus,
	progress: number
): { status: ServiceStatus; remainingMonths: number | null; progress: number } {
	if (item.monthInterval == null || item.monthInterval <= 0) {
		return { status, remainingMonths: null, progress };
	}

	const monthsSince = monthsBetween(lastRecord.date, referenceDate);
	const remainingMonths = item.monthInterval - monthsSince;

	return {
		status: worstStatus(status, statusFromRemainingMonths(remainingMonths)),
		remainingMonths,
		progress: Math.max(progress, computeProgress(remainingMonths, item.monthInterval))
	};
}

/**
 * Derive per-item status from the most recent service record and current odometer.
 * Uses the worst active dimension (mileage vs time).
 */
export function computeItemStatus(
	item: MaintenanceItem,
	currentOdometer: number,
	records: ServiceRecord[],
	referenceDate: string = new Date().toISOString()
): StatusResult {
	const lastRecord = getLastRecord(records, item.id);

	if (!lastRecord) {
		return statusWithoutRecord(item);
	}

	let status: ServiceStatus = 'good';
	let progress = 0;

	const mileage = applyMileageDimension(item, lastRecord, currentOdometer, status, progress);
	status = mileage.status;
	progress = mileage.progress;

	const time = applyTimeDimension(item, lastRecord, referenceDate, status, progress);

	return {
		status: time.status,
		remainingMiles: mileage.remainingMiles,
		remainingMonths: time.remainingMonths,
		progress: time.progress,
		lastServiceDate: lastRecord.date,
		lastServiceMileage: lastRecord.mileage
	};
}

export function countByStatus(statuses: ServiceStatus[]): Record<ServiceStatus, number> {
	return statuses.reduce(
		(counts, status) => {
			counts[status] += 1;
			return counts;
		},
		{ good: 0, warning: 0, overdue: 0 }
	);
}

export function countOverdue(statuses: ServiceStatus[]): number {
	return statuses.filter((status) => status === 'overdue').length;
}

import { browser } from '$app/environment';
import { getProfileById } from '$lib/profiles/manifest';
import { createId, nowIso } from '$lib/utils/ids';
import { clearAppData, loadAppData, saveAppData } from '$lib/utils/persistence';
import { computeItemStatus, countByStatus, countOverdue } from '$lib/utils/status';
import { computeHealthScore } from '$lib/utils/health';
import {
	distinctServiceCount,
	filterRecordsByItem,
	monthlySpendBuckets,
	recentRecords,
	sortRecords,
	spentThisYear,
	totalSpent
} from '$lib/utils/aggregations';
import { createEmptyAppData, validateMaintenanceItemDraft } from '$lib/utils/validate';
import type {
	AppData,
	MaintenanceItem,
	MaintenanceItemWithStatus,
	ServiceRecord,
	SortDirection,
	SortField,
	Vehicle
} from '$lib/utils/types';

let data = $state<AppData>(createEmptyAppData());
let loaded = $state(false);
let toastMessage = $state<string | null>(null);
let toastTimeout: ReturnType<typeof setTimeout> | null = null;

export function initStore(): void {
	if (!browser || loaded) {
		return;
	}

	data = loadAppData();
	loaded = true;
}

function persist(): void {
	saveAppData(data);
}

function showToast(message: string): void {
	toastMessage = message;

	if (toastTimeout) {
		clearTimeout(toastTimeout);
	}

	toastTimeout = setTimeout(() => {
		toastMessage = null;
	}, 3000);
}

export function getLoaded(): boolean {
	return loaded;
}

export function getData(): AppData {
	return data;
}

export function getToast(): string | null {
	return toastMessage;
}

export function dismissToast(): void {
	toastMessage = null;
}

export function hasVehicle(): boolean {
	return data.vehicle !== null;
}

export function getVehicle(): Vehicle | null {
	return data.vehicle;
}

export function getSchedule(): MaintenanceItem[] {
	return data.schedule;
}

export function getRecords(): ServiceRecord[] {
	return data.records;
}

export function getScheduleWithStatus(): MaintenanceItemWithStatus[] {
	if (!data.vehicle) {
		return [];
	}

	return data.schedule.map((item) => ({
		...item,
		statusResult: computeItemStatus(item, data.vehicle!.currentOdometer, data.records)
	}));
}

export function getHealthScore(): number {
	const statuses = getScheduleWithStatus().map((item) => item.statusResult.status);
	return computeHealthScore(statuses);
}

export function getStatusCounts(): Record<'good' | 'warning' | 'overdue', number> {
	const statuses = getScheduleWithStatus().map((item) => item.statusResult.status);
	return countByStatus(statuses);
}

export function getOverdueCount(): number {
	const statuses = getScheduleWithStatus().map((item) => item.statusResult.status);
	return countOverdue(statuses);
}

export function getNeedsAttention(): MaintenanceItemWithStatus[] {
	return getScheduleWithStatus()
		.filter((item) => item.statusResult.status !== 'good')
		.sort((a, b) => {
			const rank = { overdue: 0, warning: 1, good: 2 };
			return rank[a.statusResult.status] - rank[b.statusResult.status];
		});
}

export function getGroupedSchedule(): Record<'overdue' | 'warning' | 'good', MaintenanceItemWithStatus[]> {
	const items = getScheduleWithStatus();
	return {
		overdue: items.filter((i) => i.statusResult.status === 'overdue'),
		warning: items.filter((i) => i.statusResult.status === 'warning'),
		good: items.filter((i) => i.statusResult.status === 'good')
	};
}

export function getRecentRecords() {
	return recentRecords(data.records);
}

export function getFilteredRecords(itemId: string | null, sortField: SortField, sortDir: SortDirection) {
	const filtered = filterRecordsByItem(data.records, itemId);
	return sortRecords(filtered, sortField, sortDir);
}

export function getStats() {
	return {
		recordCount: data.records.length,
		serviceCount: data.schedule.length,
		distinctServices: distinctServiceCount(data.records),
		totalSpent: totalSpent(data.records),
		thisYearSpent: spentThisYear(data.records),
		monthlyBuckets: monthlySpendBuckets(data.records)
	};
}

export function createVehicle(input: {
	year: number;
	make: string;
	model: string;
	trim?: string;
	currentOdometer: number;
	profileId?: string;
}): void {
	const now = nowIso();
	const vehicle: Vehicle = {
		id: createId(),
		year: input.year,
		make: input.make.trim(),
		model: input.model.trim(),
		trim: input.trim?.trim() || undefined,
		currentOdometer: input.currentOdometer,
		odometerUpdatedAt: now,
		createdAt: now,
		updatedAt: now
	};

	let schedule: MaintenanceItem[] = [];

	if (input.profileId) {
		const profile = getProfileById(input.profileId);

		if (profile) {
			schedule = profile.schedule.map((item) => ({
				...item,
				id: createId()
			}));
		}
	}

	data = { ...data, vehicle, schedule };
	persist();
	showToast('Vehicle saved');
}

export function updateVehicle(input: {
	year: number;
	make: string;
	model: string;
	trim?: string;
}): void {
	if (!data.vehicle) {
		return;
	}

	const now = nowIso();
	data = {
		...data,
		vehicle: {
			...data.vehicle,
			year: input.year,
			make: input.make.trim(),
			model: input.model.trim(),
			trim: input.trim?.trim() || undefined,
			updatedAt: now
		}
	};
	persist();
	showToast('Vehicle updated');
}

export function updateOdometer(mileage: number): void {
	if (!data.vehicle || mileage < 0) {
		return;
	}

	const now = nowIso();
	data = {
		...data,
		vehicle: {
			...data.vehicle,
			currentOdometer: mileage,
			odometerUpdatedAt: now,
			updatedAt: now
		}
	};
	persist();
	showToast('Odometer updated');
}

export function addMaintenanceItem(item: {
	name: string;
	category: string;
	iconKey: string;
	mileageInterval?: number;
	monthInterval?: number;
}): string | null {
	const error = validateMaintenanceItemDraft(item);

	if (error) {
		return error;
	}

	const newItem: MaintenanceItem = {
		id: createId(),
		name: item.name.trim(),
		category: item.category.trim(),
		iconKey: item.iconKey,
		mileageInterval: item.mileageInterval,
		monthInterval: item.monthInterval
	};

	data = { ...data, schedule: [...data.schedule, newItem] };
	persist();
	showToast('Maintenance item added');
	return null;
}

export function updateMaintenanceItem(
	id: string,
	item: {
		name: string;
		category: string;
		iconKey: string;
		mileageInterval?: number;
		monthInterval?: number;
	}
): string | null {
	const error = validateMaintenanceItemDraft(item);

	if (error) {
		return error;
	}

	data = {
		...data,
		schedule: data.schedule.map((existing) =>
			existing.id === id
				? {
						...existing,
						name: item.name.trim(),
						category: item.category.trim(),
						iconKey: item.iconKey,
						mileageInterval: item.mileageInterval,
						monthInterval: item.monthInterval
					}
				: existing
		)
	};
	persist();
	showToast('Maintenance item updated');
	return null;
}

export function removeMaintenanceItem(id: string): void {
	data = {
		...data,
		schedule: data.schedule.filter((item) => item.id !== id),
		records: data.records.filter((record) => record.maintenanceItemId !== id)
	};
	persist();
	showToast('Maintenance item removed');
}

export function logService(input: {
	maintenanceItemId: string;
	date: string;
	mileage: number;
	cost: number;
	location: string;
	notes?: string;
}): void {
	const record: ServiceRecord = {
		id: createId(),
		maintenanceItemId: input.maintenanceItemId,
		date: input.date,
		mileage: input.mileage,
		cost: input.cost,
		location: input.location.trim(),
		notes: input.notes?.trim() || undefined,
		createdAt: nowIso()
	};

	data = { ...data, records: [...data.records, record] };
	persist();
	showToast('Service logged');
}

export function updateServiceRecord(
	id: string,
	input: {
		date: string;
		mileage: number;
		cost: number;
		location: string;
		notes?: string;
	}
): void {
	data = {
		...data,
		records: data.records.map((record) =>
			record.id === id
				? {
						...record,
						date: input.date,
						mileage: input.mileage,
						cost: input.cost,
						location: input.location.trim(),
						notes: input.notes?.trim() || undefined
					}
				: record
		)
	};
	persist();
	showToast('Record updated');
}

export function deleteServiceRecord(id: string): void {
	data = { ...data, records: data.records.filter((record) => record.id !== id) };
	persist();
	showToast('Record deleted');
}

export function importData(newData: AppData, mode: 'replace' | 'merge'): void {
	if (mode === 'replace') {
		data = newData;
	} else {
		data = {
			...newData,
			vehicle: data.vehicle ?? newData.vehicle,
			schedule: [...data.schedule, ...newData.schedule],
			records: [...data.records, ...newData.records]
		};
	}

	persist();
	showToast('Data imported');
}

export function clearAllData(): void {
	data = createEmptyAppData();
	clearAppData();
	showToast('All data cleared');
}

export function getMaintenanceItemName(id: string): string {
	return data.schedule.find((item) => item.id === id)?.name ?? 'Unknown';
}

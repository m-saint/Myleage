import { SCHEMA_VERSION } from './constants';
import type { AppData, MaintenanceItem, ServiceRecord, Vehicle } from './types';

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isVehicle(value: unknown): value is Vehicle {
	if (!isObject(value)) {
		return false;
	}

	return (
		typeof value.id === 'string' &&
		typeof value.year === 'number' &&
		typeof value.make === 'string' &&
		typeof value.model === 'string' &&
		typeof value.currentOdometer === 'number' &&
		typeof value.odometerUpdatedAt === 'string'
	);
}

function hasValidInterval(value: unknown): boolean {
	return typeof value.mileageInterval === 'number' && value.mileageInterval > 0
		|| typeof value.monthInterval === 'number' && value.monthInterval > 0;
}

function isMaintenanceItem(value: unknown): value is MaintenanceItem {
	if (!isObject(value)) {
		return false;
	}

	const hasMileage = value.mileageInterval == null || typeof value.mileageInterval === 'number';
	const hasMonths = value.monthInterval == null || typeof value.monthInterval === 'number';

	return (
		typeof value.id === 'string' &&
		typeof value.name === 'string' &&
		typeof value.category === 'string' &&
		typeof value.iconKey === 'string' &&
		hasMileage &&
		hasMonths &&
		hasValidInterval(value)
	);
}

function isServiceRecord(value: unknown): value is ServiceRecord {
	if (!isObject(value)) {
		return false;
	}

	return (
		typeof value.id === 'string' &&
		typeof value.maintenanceItemId === 'string' &&
		typeof value.date === 'string' &&
		typeof value.mileage === 'number' &&
		typeof value.cost === 'number' &&
		typeof value.location === 'string'
	);
}

export function createEmptyAppData(): AppData {
	return {
		schemaVersion: SCHEMA_VERSION,
		vehicle: null,
		schedule: [],
		records: []
	};
}

export function validateAppData(value: unknown): AppData {
	if (!isObject(value)) {
		throw new Error('Invalid backup: root must be an object.');
	}

	if (typeof value.schemaVersion !== 'number') {
		throw new Error('Invalid backup: missing schemaVersion.');
	}

	if (value.schemaVersion > SCHEMA_VERSION) {
		throw new Error('This backup was created with a newer version of Myleage.');
	}

	if (value.vehicle !== null && !isVehicle(value.vehicle)) {
		throw new Error('Invalid backup: vehicle data is malformed.');
	}

	if (!Array.isArray(value.schedule) || !value.schedule.every(isMaintenanceItem)) {
		throw new Error('Invalid backup: schedule data is malformed.');
	}

	if (!Array.isArray(value.records) || !value.records.every(isServiceRecord)) {
		throw new Error('Invalid backup: records data is malformed.');
	}

	return {
		schemaVersion: SCHEMA_VERSION,
		vehicle: value.vehicle as Vehicle | null,
		schedule: value.schedule as MaintenanceItem[],
		records: value.records as ServiceRecord[]
	};
}

export function validateMaintenanceItemDraft(item: {
	name: string;
	category: string;
	mileageInterval?: number;
	monthInterval?: number;
}): string | null {
	if (!item.name.trim()) {
		return 'Name is required.';
	}

	if (!item.category.trim()) {
		return 'Category is required.';
	}

	const hasMileage = item.mileageInterval != null && item.mileageInterval > 0;
	const hasMonths = item.monthInterval != null && item.monthInterval > 0;

	if (!hasMileage && !hasMonths) {
		return 'Set at least one interval (miles or months).';
	}

	return null;
}

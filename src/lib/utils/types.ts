/** Maintenance urgency derived from mileage and time intervals. */
export type ServiceStatus = 'good' | 'warning' | 'overdue';

export interface Vehicle {
	id: string;
	year: number;
	make: string;
	model: string;
	trim?: string;
	currentOdometer: number;
	odometerUpdatedAt: string;
	createdAt: string;
	updatedAt: string;
}

/** User-defined schedule entry — what to track and when. */
export interface MaintenanceItem {
	id: string;
	name: string;
	category: string;
	iconKey: string;
	mileageInterval?: number;
	monthInterval?: number;
}

export interface ServiceRecord {
	id: string;
	maintenanceItemId: string;
	date: string;
	mileage: number;
	cost: number;
	location: string;
	notes?: string;
	createdAt: string;
}

export interface AppData {
	schemaVersion: number;
	vehicle: Vehicle | null;
	schedule: MaintenanceItem[];
	records: ServiceRecord[];
}

export interface StatusResult {
	status: ServiceStatus;
	remainingMiles: number | null;
	remainingMonths: number | null;
	progress: number;
	lastServiceDate: string | null;
	lastServiceMileage: number | null;
}

export interface MaintenanceItemWithStatus extends MaintenanceItem {
	statusResult: StatusResult;
}

export interface MonthlySpendBucket {
	label: string;
	year: number;
	month: number;
	total: number;
}

export interface VehicleProfile {
	id: string;
	label: string;
	year: number;
	make: string;
	model: string;
	trim?: string;
	schedule: Omit<MaintenanceItem, 'id'>[];
}

export type SortField = 'date' | 'mileage';
export type SortDirection = 'asc' | 'desc';

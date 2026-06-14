import { describe, expect, it } from 'vitest';
import { spentThisYear, totalSpent } from '../../src/lib/utils/aggregations';
import { computeHealthScore } from '../../src/lib/utils/health';
import { computeItemStatus } from '../../src/lib/utils/status';
import type { MaintenanceItem, ServiceRecord } from '../../src/lib/utils/types';

/** Mockup-aligned fixture — used only in tests, never shipped. */
const MOCK_SCHEDULE: MaintenanceItem[] = [
	{ id: 'oil', name: 'Oil Change', category: 'Oil Change', iconKey: 'oil', mileageInterval: 5000, monthInterval: 6 },
	{ id: 'cabin', name: 'Cabin Air Filter', category: 'Cabin Air Filter', iconKey: 'cabin-filter', mileageInterval: 15000, monthInterval: 12 },
	{ id: 'engine-filter', name: 'Engine Air Filter', category: 'Engine Air Filter', iconKey: 'air-filter', mileageInterval: 15000, monthInterval: 12 },
	{ id: 'wiper', name: 'Wiper Blades', category: 'Wiper Blades', iconKey: 'wiper', monthInterval: 12 },
	{ id: 'trans', name: 'Transmission Fluid', category: 'Transmission Fluid', iconKey: 'fluid', mileageInterval: 30000, monthInterval: 24 },
	{ id: 'tire', name: 'Tire Rotation', category: 'Tire Rotation', iconKey: 'tire', mileageInterval: 7500, monthInterval: 6 },
	{ id: 'brake', name: 'Brake Inspection', category: 'Brake Inspection', iconKey: 'brake', mileageInterval: 12000, monthInterval: 12 },
	{ id: 'spark', name: 'Spark Plugs', category: 'Spark Plugs', iconKey: 'spark', mileageInterval: 60000, monthInterval: 48 }
];

const MOCK_RECORDS: ServiceRecord[] = [
	{ id: '1', maintenanceItemId: 'oil', date: '2026-04-10', mileage: 45100, cost: 64.99, location: 'Jiffy Lube', createdAt: '2026-04-10' },
	{ id: '2', maintenanceItemId: 'cabin', date: '2026-04-10', mileage: 45000, cost: 28.5, location: 'Jiffy Lube', createdAt: '2026-04-10' },
	{ id: '3', maintenanceItemId: 'tire', date: '2026-01-15', mileage: 43000, cost: 0, location: 'Discount Tire', createdAt: '2026-01-15' },
	{ id: '4', maintenanceItemId: 'oil', date: '2025-10-20', mileage: 40500, cost: 72, location: 'Valvoline', createdAt: '2025-10-20' },
	{ id: '5', maintenanceItemId: 'brake', date: '2025-07-01', mileage: 36000, cost: 45, location: 'Toyota', createdAt: '2025-07-01' },
	{ id: '6', maintenanceItemId: 'wiper', date: '2025-04-01', mileage: 33000, cost: 32.5, location: 'AutoZone', createdAt: '2025-04-01' },
	{ id: '7', maintenanceItemId: 'oil', date: '2025-01-10', mileage: 35100, cost: 64.99, location: 'Jiffy Lube', createdAt: '2025-01-10' },
	{ id: '8', maintenanceItemId: 'oil', date: '2024-10-05', mileage: 32500, cost: 64.99, location: 'Jiffy Lube', createdAt: '2024-10-05' },
	{ id: '9', maintenanceItemId: 'engine-filter', date: '2024-06-01', mileage: 32000, cost: 38, location: 'Toyota', createdAt: '2024-06-01' },
	{ id: '10', maintenanceItemId: 'tire', date: '2024-04-15', mileage: 30100, cost: 0, location: 'Discount Tire', createdAt: '2024-04-15' },
	{ id: '11', maintenanceItemId: 'trans', date: '2024-01-15', mileage: 15000, cost: 125, location: 'Toyota', createdAt: '2024-01-15' },
	{ id: '12', maintenanceItemId: 'spark', date: '2022-09-01', mileage: 25000, cost: 180, location: 'Toyota', createdAt: '2022-09-01' }
];

const CURRENT_ODO = 47230;
const REFERENCE_DATE = '2026-06-14';

describe('health score', () => {
	it('matches mockup: 2 good + 3 warning + 3 overdue = 44%', () => {
		const statuses = MOCK_SCHEDULE.map((item) =>
			computeItemStatus(item, CURRENT_ODO, MOCK_RECORDS, REFERENCE_DATE).status
		);

		expect(statuses.filter((s) => s === 'good')).toHaveLength(2);
		expect(statuses.filter((s) => s === 'warning')).toHaveLength(3);
		expect(statuses.filter((s) => s === 'overdue')).toHaveLength(3);
		expect(computeHealthScore(statuses)).toBe(44);
	});
});

describe('spend aggregations', () => {
	it('matches mockup this-year total', () => {
		expect(spentThisYear(MOCK_RECORDS, 2026)).toBeCloseTo(93.49, 2);
	});

	it('matches mockup all-time total', () => {
		expect(totalSpent(MOCK_RECORDS)).toBeCloseTo(715.97, 2);
	});
});

describe('status engine', () => {
	it('marks oil change as good with 4 months remaining', () => {
		const oil = MOCK_SCHEDULE[0];
		const result = computeItemStatus(oil, CURRENT_ODO, MOCK_RECORDS, REFERENCE_DATE);
		expect(result.status).toBe('good');
	});

	it('marks engine air filter as overdue', () => {
		const filter = MOCK_SCHEDULE[2];
		const result = computeItemStatus(filter, CURRENT_ODO, MOCK_RECORDS, REFERENCE_DATE);
		expect(result.status).toBe('overdue');
	});
});

import type { MonthlySpendBucket, ServiceRecord } from './types';

export function totalSpent(records: ServiceRecord[]): number {
	return records.reduce((sum, record) => sum + record.cost, 0);
}

export function spentThisYear(records: ServiceRecord[], year: number = new Date().getFullYear()): number {
	return records
		.filter((record) => new Date(record.date).getFullYear() === year)
		.reduce((sum, record) => sum + record.cost, 0);
}

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function monthlySpendBuckets(
	records: ServiceRecord[],
	monthCount: number = 12,
	referenceDate: Date = new Date()
): MonthlySpendBucket[] {
	const buckets: MonthlySpendBucket[] = [];

	for (let offset = monthCount - 1; offset >= 0; offset -= 1) {
		const date = new Date(referenceDate.getFullYear(), referenceDate.getMonth() - offset, 1);
		const year = date.getFullYear();
		const month = date.getMonth();

		const total = records
			.filter((record) => {
				const recordDate = new Date(record.date);
				return recordDate.getFullYear() === year && recordDate.getMonth() === month;
			})
			.reduce((sum, record) => sum + record.cost, 0);

		buckets.push({
			label: MONTH_LABELS[month],
			year,
			month,
			total
		});
	}

	return buckets;
}

export function distinctServiceCount(records: ServiceRecord[]): number {
	return new Set(records.map((record) => record.maintenanceItemId)).size;
}

export function recentRecords(records: ServiceRecord[], limit: number = 4): ServiceRecord[] {
	return [...records].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);
}

export function sortRecords(
	records: ServiceRecord[],
	field: 'date' | 'mileage',
	direction: 'asc' | 'desc' = 'desc'
): ServiceRecord[] {
	const sorted = [...records].sort((a, b) => {
		if (field === 'date') {
			return new Date(a.date).getTime() - new Date(b.date).getTime();
		}

		return a.mileage - b.mileage;
	});

	return direction === 'desc' ? sorted.reverse() : sorted;
}

export function filterRecordsByItem(records: ServiceRecord[], maintenanceItemId: string | null): ServiceRecord[] {
	if (!maintenanceItemId) {
		return records;
	}

	return records.filter((record) => record.maintenanceItemId === maintenanceItemId);
}

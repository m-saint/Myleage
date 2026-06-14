import { STATUS_WEIGHTS } from './constants';
import type { ServiceStatus } from './types';

/** Health score = rounded mean of status weights (Good=100%, Warning=50%, Overdue=0%). */
export function computeHealthScore(statuses: ServiceStatus[]): number {
	if (statuses.length === 0) {
		return 100;
	}

	const total = statuses.reduce((sum, status) => sum + STATUS_WEIGHTS[status], 0);
	return Math.round((100 * total) / statuses.length);
}

export function healthScoreColor(score: number): string {
	if (score >= 75) {
		return 'var(--color-good)';
	}

	if (score >= 40) {
		return 'var(--color-warning)';
	}

	return 'var(--color-overdue)';
}

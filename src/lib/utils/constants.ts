/** Current persisted schema — bump when AppData shape changes. */
export const SCHEMA_VERSION = 1;

export const STORAGE_KEY = 'myleage-app-data';

/** Warn when remaining miles/months fall at or below these thresholds. */
export const WARN_MILES = 1000;
export const WARN_MONTHS = 3;

/** Status weights for health score calculation. */
export const STATUS_WEIGHTS = {
	good: 1,
	warning: 0.5,
	overdue: 0
} as const;

export const STATUS_LABELS = {
	good: 'Good',
	warning: 'Warning',
	overdue: 'Overdue'
} as const;

export const STATUS_GROUP_LABELS = {
	overdue: 'Overdue',
	warning: 'Due Soon',
	good: 'Up to Date'
} as const;

/** Common icon keys for maintenance items. */
export const ICON_KEYS = [
	'oil',
	'filter',
	'air-filter',
	'cabin-filter',
	'tire',
	'brake',
	'fluid',
	'spark',
	'wiper',
	'inspection',
	'generic'
] as const;

export type IconKey = (typeof ICON_KEYS)[number];

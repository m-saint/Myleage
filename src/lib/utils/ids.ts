/** Generate a short unique id for client-side entities. */
export function createId(): string {
	if (typeof crypto !== 'undefined' && crypto.randomUUID) {
		return crypto.randomUUID();
	}

	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

/** ISO timestamp for persisted entity fields. */
export function nowIso(): string {
	return new Date().toISOString();
}

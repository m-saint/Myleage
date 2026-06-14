import type { VehicleProfile } from '../utils/types';

/**
 * Community vehicle profiles — populated via static JSON imports as they are contributed.
 * Ships empty at launch; add profiles by importing JSON files here.
 */
export const vehicleProfiles: VehicleProfile[] = [];

export function getProfileById(id: string): VehicleProfile | undefined {
	return vehicleProfiles.find((profile) => profile.id === id);
}

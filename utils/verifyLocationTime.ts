// utils/verifyLocationTime.ts
import * as Location from "expo-location";

export type VerifiedLocation = {
  coords: Location.LocationObjectCoords;
  ageMs: number;
  accurateEnough: boolean;
  freshEnough: boolean;
  verified: boolean;
  detail: string;
};

export const isValidLatLon = (lat?: number, lon?: number) =>
  typeof lat === "number" &&
  typeof lon === "number" &&
  isFinite(lat) &&
  isFinite(lon) &&
  lat >= -90 &&
  lat <= 90 &&
  lon >= -180 &&
  lon <= 180;

/**
 * Get a high-accuracy location and check its freshness/accuracy.
 * - requiredAccuracyM: maximum allowed horizontal accuracy (meters)
 * - maxAgeMs: maximum allowed reading age
 */
export async function getVerifiedLocation({
  requiredAccuracyM = 50,
  maxAgeMs = 15_000,
}: {
  requiredAccuracyM?: number;
  maxAgeMs?: number;
} = {}): Promise<VerifiedLocation> {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    throw new Error("Location permission not granted");
  }

  // Try current precise reading
  const reading = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Highest,
    mayShowUserSettingsDialog: true, // Android: can hint user to enable location services
  });

  const now = Date.now();
  const ageMs = Math.max(0, now - (reading.timestamp ?? now));
  const { latitude, longitude, accuracy } = reading.coords;

  const accurateEnough = typeof accuracy === "number" && accuracy <= requiredAccuracyM;
  const freshEnough = ageMs <= maxAgeMs;

  if (!isValidLatLon(latitude, longitude)) {
    throw new Error("Invalid coordinates received");
  }

  const verified = accurateEnough && freshEnough;
  const detail = `accuracy=${accuracy ?? "n/a"}m; age=${Math.round(ageMs / 1000)}s`;

  return { coords: reading.coords, ageMs, accurateEnough, freshEnough, verified, detail };
}

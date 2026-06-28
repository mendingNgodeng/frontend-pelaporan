// hooks/useCurrentLocation.ts

import { useState } from "react";
import * as Location from "expo-location";

type CurrentLocation = {
  latitude: number;
  longitude: number;
};

export function useCurrentLocation() {
  const [location, setLocation] = useState<CurrentLocation | null>(null);
  const [loading, setLoading] = useState(false);

  async function getCurrentLocation() {
    setLoading(true);

    try {
      const permission = await Location.requestForegroundPermissionsAsync();

      if (permission.status !== "granted") {
        throw new Error("Izin lokasi ditolak");
      }

      const currentPosition = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const coords = {
        latitude: currentPosition.coords.latitude,
        longitude: currentPosition.coords.longitude,
      };

      setLocation(coords);

      return coords;
    } finally {
      setLoading(false);
    }
  }

  return {
    location,
    loading,
    getCurrentLocation,
  };
}
// hooks/usePhotoPicker.ts

import { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import type { SelectedPhoto } from "../types/report";

export function usePhotoPicker() {
  const [photo, setPhoto] = useState<SelectedPhoto | null>(null);
  const [loading, setLoading] = useState(false);

  async function openCamera() {
    setLoading(true);

    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (permission.status !== "granted") {
        throw new Error("Izin kamera ditolak");
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled) {
        const asset = result.assets[0];

        const selectedPhoto = {
          uri: asset.uri,
          fileName: asset.fileName || `report-${Date.now()}.jpg`,
          mimeType: asset.mimeType || "image/jpeg",
        };

        setPhoto(selectedPhoto);

        return selectedPhoto;
      }

      return null;
    } finally {
      setLoading(false);
    }
  }

  async function openGallery() {
    setLoading(true);

    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permission.status !== "granted") {
        throw new Error("Izin galeri ditolak");
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled) {
        const asset = result.assets[0];

        const selectedPhoto = {
          uri: asset.uri,
          fileName: asset.fileName || `report-${Date.now()}.jpg`,
          mimeType: asset.mimeType || "image/jpeg",
        };

        setPhoto(selectedPhoto);

        return selectedPhoto;
      }

      return null;
    } finally {
      setLoading(false);
    }
  }

  return {
    photo,
    loading,
    openCamera,
    openGallery,
    setPhoto,
  };
}
// app/reports/create.tsx

import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { Screen } from "../../components/ui/Screen";
import { AppInput } from "../../components/ui/AppInput";
import { AppButton } from "../../components/ui/AppButton";
import { ImagePickerBox } from "../../components/reports/ImagePickerBox";
import { LocationBox } from "../../components/reports/LocationBox";
import { usePhotoPicker } from "../../hooks/usePhotoPicker";
import { useCurrentLocation } from "../../hooks/useCurrentLocation";
import { useCreateReport } from "../../hooks/api/useCreateReport";

export default function CreateReportScreen() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const {
    photo,
    loading: photoLoading,
    openCamera,
    openGallery,
  } = usePhotoPicker();

  const {
    location,
    loading: locationLoading,
    getCurrentLocation,
  } = useCurrentLocation();

  const { loading: submitLoading, createReport } = useCreateReport();

  async function handleGetLocation() {
    try {
      await getCurrentLocation();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal mengambil lokasi";
      Alert.alert("Lokasi gagal", message);
    }
  }

  async function handleOpenCamera() {
    try {
      await openCamera();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal membuka kamera";
      Alert.alert("Kamera gagal", message);
    }
  }

  async function handleOpenGallery() {
    try {
      await openGallery();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal membuka galeri";
      Alert.alert("Galeri gagal", message);
    }
  }

  async function handleSubmit() {
    if (!title.trim()) {
      Alert.alert("Validasi", "Judul wajib diisi");
      return;
    }

    if (!description.trim()) {
      Alert.alert("Validasi", "Deskripsi wajib diisi");
      return;
    }

    if (!photo) {
      Alert.alert("Validasi", "Foto wajib dipilih");
      return;
    }

    if (!location) {
      Alert.alert("Validasi", "Lokasi wajib diambil");
      return;
    }

    try {
      await createReport({
        title,
        description,
        latitude: location.latitude,
        longitude: location.longitude,
        photo,
      });

      Alert.alert("Berhasil", "Laporan berhasil dibuat");
      router.replace("/reports");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal membuat laporan";
      Alert.alert("Gagal", message);
    }
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <AppInput
            label="Judul"
            placeholder="Contoh: Jalan berlubang"
            value={title}
            onChangeText={setTitle}
          />

          <AppInput
            label="Deskripsi"
            placeholder="Tuliskan detail masalah"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={5}
            style={styles.textArea}
          />

          <ImagePickerBox
            photo={photo}
            loading={photoLoading}
            onCameraPress={handleOpenCamera}
            onGalleryPress={handleOpenGallery}
          />

          <LocationBox
            latitude={location?.latitude}
            longitude={location?.longitude}
            loading={locationLoading}
            onGetLocationPress={handleGetLocation}
          />

          <AppButton
            title="Kirim Laporan"
            onPress={handleSubmit}
            loading={submitLoading}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
});
// components/reports/ImagePickerBox.tsx

import { Image, StyleSheet, Text, View } from "react-native";
import { AppButton } from "../../components/ui/AppButton";
import type { SelectedPhoto } from "../../types/report";

type ImagePickerBoxProps = {
  photo: SelectedPhoto | null;
  loading?: boolean;
  onCameraPress: () => void;
  onGalleryPress: () => void;
};

export function ImagePickerBox({
  photo,
  loading = false,
  onCameraPress,
  onGalleryPress,
}: ImagePickerBoxProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Foto Laporan</Text>

      {photo ? (
        <Image source={{ uri: photo.uri }} style={styles.preview} />
      ) : (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Belum ada foto</Text>
        </View>
      )}

      <View style={styles.row}>
        <AppButton
          title="Buka Kamera"
          onPress={onCameraPress}
          loading={loading}
          style={styles.button}
        />

        <AppButton
          title="Pilih Galeri"
          onPress={onGalleryPress}
          loading={loading}
          variant="secondary"
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
  },
  label: {
    marginBottom: 6,
    fontWeight: "700",
    color: "#0f172a",
  },
  preview: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 10,
    backgroundColor: "#e2e8f0",
  },
  emptyBox: {
    height: 180,
    borderRadius: 12,
    backgroundColor: "#e2e8f0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  emptyText: {
    color: "#64748b",
    fontWeight: "600",
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
  button: {
    flex: 1,
  },
});
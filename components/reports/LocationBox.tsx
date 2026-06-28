// components/reports/LocationBox.tsx

import { StyleSheet, Text, View } from "react-native";
import { AppButton } from "../../components/ui/AppButton";

type LocationBoxProps = {
  latitude?: number;
  longitude?: number;
  loading?: boolean;
  onGetLocationPress: () => void;
};

export function LocationBox({
  latitude,
  longitude,
  loading = false,
  onGetLocationPress,
}: LocationBoxProps) {
  const hasLocation = latitude !== undefined && longitude !== undefined;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Koordinat Lokasi</Text>

      <View style={styles.box}>
        {hasLocation ? (
          <>
            <Text style={styles.text}>Latitude: {latitude}</Text>
            <Text style={styles.text}>Longitude: {longitude}</Text>
          </>
        ) : (
          <Text style={styles.emptyText}>Lokasi belum diambil</Text>
        )}
      </View>

      <AppButton
        title="Ambil Lokasi Saat Ini"
        onPress={onGetLocationPress}
        loading={loading}
      />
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
  box: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 12,
    marginBottom: 10,
  },
  text: {
    color: "#0f172a",
    fontWeight: "600",
    marginBottom: 4,
  },
  emptyText: {
    color: "#64748b",
  },
});
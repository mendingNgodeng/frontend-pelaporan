// app/reports/[id].tsx

import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Screen } from "../../components/ui/Screen";
import { AppButton } from "../../components/ui/AppButton";
import { useReportDetail } from "../../hooks/api/useReportDetail";
import { useDeleteReport } from "../../hooks/api/useDeleteReport";
import { getImageUrl } from "../../lib/imageUrl";

export default function ReportDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const id = params.id;

  const { report, loading, error } = useReportDetail(id);
  const { loading: deleteLoading, deleteReport } = useDeleteReport();

  async function handleDelete() {
    Alert.alert("Hapus Laporan", "Yakin ingin menghapus laporan ini?", [
      {
        text: "Batal",
        style: "cancel",
      },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteReport(id);
            Alert.alert("Berhasil", "Laporan berhasil dihapus");
            router.replace("/reports");
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "Gagal menghapus laporan";
            Alert.alert("Gagal", message);
          }
        },
      },
    ]);
  }

  if (loading) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.text}>Mengambil detail laporan...</Text>
        </View>
      </Screen>
    );
  }

  if (error || !report) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.error}>{error || "Laporan tidak ditemukan"}</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Image
          source={{ uri: getImageUrl(report.photoUrl) }}
          style={styles.image}
        />

        <View style={styles.card}>
          <Text style={styles.title}>{report.title}</Text>
          <Text style={styles.description}>{report.description}</Text>

          <View style={styles.locationBox}>
            <Text style={styles.locationTitle}>Koordinat Lokasi</Text>
            <Text style={styles.locationText}>Latitude: {report.latitude}</Text>
            <Text style={styles.locationText}>Longitude: {report.longitude}</Text>
          </View>

          <Text style={styles.date}>
            Dibuat: {new Date(report.createdAt).toLocaleString("id-ID")}
          </Text>
        </View>

        <AppButton
          title="Hapus Laporan"
          variant="danger"
          onPress={handleDelete}
          loading={deleteLoading}
        />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  image: {
    width: "100%",
    height: 240,
    borderRadius: 14,
    backgroundColor: "#e2e8f0",
    marginBottom: 14,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0f172a",
    marginBottom: 10,
  },
  description: {
    color: "#334155",
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  locationBox: {
    backgroundColor: "#eff6ff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  locationTitle: {
    fontWeight: "800",
    color: "#1d4ed8",
    marginBottom: 6,
  },
  locationText: {
    color: "#1e293b",
    fontWeight: "600",
  },
  date: {
    color: "#64748b",
    fontSize: 13,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#475569",
    fontWeight: "600",
  },
  error: {
    color: "#dc2626",
    fontWeight: "700",
  },
});
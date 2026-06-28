
// app/reports/index.tsx

import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Screen } from "../../components/ui/Screen";
import { AppButton } from "../../components/ui/AppButton";
import { ReportCard } from "../../components/reports/ReportCard";
import { useReports } from "../../hooks/api/useReports";

export default function ReportListScreen() {
  const router = useRouter();
  const { reports, loading, error, fetchReports } = useReports();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Daftar Laporan</Text>
        <AppButton
          title="+ Tambah"
          onPress={() => router.push("/reports/create")}
          style={styles.addButton}
        />
      </View>

      {loading && reports.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={styles.centerText}>Mengambil laporan...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <AppButton title="Coba Lagi" onPress={fetchReports} />
        </View>
      ) : (
        <FlatList
          data={reports}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={loading} onRefresh={fetchReports} />
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.centerText}>Belum ada laporan</Text>
            </View>
          }
          renderItem={({ item }) => (
            <ReportCard
              report={item}
              onPress={() =>
                router.push({
                  pathname: "/reports/[id]",
                  params: { id: item.id },
                })
              }
            />
          )}
          contentContainerStyle={reports.length === 0 && styles.emptyList}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0f172a",
  },
  addButton: {
    paddingHorizontal: 18,
  },
  center: {
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 20,
  },
  centerText: {
    color: "#475569",
    fontWeight: "600",
  },
  error: {
    color: "#dc2626",
    fontWeight: "700",
    textAlign: "center",
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
});
// components/reports/ReportCard.tsx

import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import type { Report } from "../../types/report";
import { getImageUrl } from "../..//lib/imageUrl";

type ReportCardProps = {
  report: Report;
  onPress: () => void;
};

export function ReportCard({ report, onPress }: ReportCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image source={{ uri: getImageUrl(report.photoUrl) }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{report.title}</Text>
        <Text numberOfLines={2} style={styles.description}>
          {report.description}
        </Text>

        <Text style={styles.location}>
          {report.latitude}, {report.longitude}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  image: {
    width: "100%",
    height: 180,
    backgroundColor: "#e2e8f0",
  },
  content: {
    padding: 14,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 6,
  },
  description: {
    color: "#475569",
    marginBottom: 8,
  },
  location: {
    color: "#2563eb",
    fontWeight: "700",
  },
});
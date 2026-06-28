// hooks/api/useCreateReport.ts

import { useState } from "react";
import { apiFetch } from "../../lib/api";
import type { ApiResponse, Report, SelectedPhoto } from "../../types/report";

type CreateReportPayload = {
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  photo: SelectedPhoto;
};

export function useCreateReport() {
  const [loading, setLoading] = useState(false);

  async function createReport(payload: CreateReportPayload) {
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("title", payload.title);
      formData.append("description", payload.description);
      formData.append("latitude", String(payload.latitude));
      formData.append("longitude", String(payload.longitude));

      formData.append("photo", {
        uri: payload.photo.uri,
        name: payload.photo.fileName || `report-${Date.now()}.jpg`,
        type: payload.photo.mimeType || "image/jpeg",
      } as any);

      const result = await apiFetch<ApiResponse<Report>>("/api/reports", {
        method: "POST",
        body: formData,
      });

      return result.data;
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    createReport,
  };
}
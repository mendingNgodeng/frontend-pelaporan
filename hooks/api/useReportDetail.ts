// hooks/api/useReportDetail.ts

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import type { ApiResponse, Report } from "../../types/report";

export function useReportDetail(id: string) {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchReportDetail() {
    setLoading(true);
    setError("");

    try {
      const result = await apiFetch<ApiResponse<Report>>(`/api/reports/${id}`);
      setReport(result.data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal mengambil detail laporan";
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (id) {
      fetchReportDetail();
    }
  }, [id]);

  return {
    report,
    loading,
    error,
    fetchReportDetail,
  };
}
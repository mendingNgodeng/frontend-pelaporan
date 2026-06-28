// hooks/api/useReports.ts

import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../../lib/api";
import type { ApiResponse, Report } from "../../types/report";

export function useReports() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await apiFetch<ApiResponse<Report[]>>("/api/reports");
      setReports(result.data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal mengambil laporan";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  return {
    reports,
    loading,
    error,
    fetchReports,
  };
}
// hooks/api/useDeleteReport.ts

import { useState } from "react";
import { apiFetch } from "../../lib/api";
import type { ApiResponse } from "../../types/report";

export function useDeleteReport() {
  const [loading, setLoading] = useState(false);

  async function deleteReport(id: string) {
    setLoading(true);

    try {
      await apiFetch<ApiResponse<null>>(`/api/reports/${id}`, {
        method: "DELETE",
      });
    } finally {
      setLoading(false);
    }
  }

  return {
    loading,
    deleteReport,
  };
}
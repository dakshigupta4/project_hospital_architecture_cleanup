/**
 * FE-HOOK-001: Dashboard data fetching hook
 */
import { useEffect, useState } from "react";
import {
  getSuperAdminCounts,
  getRecentHospitals,
} from "../services/superAdminDashboard.service";

export function useSuperAdminDashboard(token: string) {
  const [counts, setCounts] = useState<any>(null);
  const [recentHospitals, setRecentHospitals] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;

    setLoading(true);

    Promise.all([
      getSuperAdminCounts(token),
      getRecentHospitals(token),
    ])
      .then(([countsRes, hospitalsRes]) => {
        setCounts(countsRes);
        setRecentHospitals(hospitalsRes?.hospitals || []);
      })
      .finally(() => setLoading(false));
  }, [token]);

  return { counts, recentHospitals, loading };
}

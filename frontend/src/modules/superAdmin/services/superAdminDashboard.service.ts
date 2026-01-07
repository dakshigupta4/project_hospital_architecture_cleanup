/**
 * FE-SVC-001: Super Admin dashboard API service
 */
import { authFetch } from "../../../axios/useAuthFetch";

export async function getSuperAdminCounts(token: string) {
  try {
    return await authFetch("/hospital/count", token);
  } catch (e) {
    throw {
      errorCode: "FE-SVC-001",
      message: "Failed to fetch Super Admin counts",
    };
  }
}

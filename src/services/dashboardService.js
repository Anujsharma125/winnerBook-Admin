import { apiRequest } from "./apiClient";

export async function getDashboardOverview() {
  const res = await apiRequest("/api/v1/admin/dashboard/overview", { method: "GET" });
  return res?.data || res;
}

export async function getRecentStudents(limit = 5) {
  const res = await apiRequest(`/api/v1/admin/dashboard/recent-students?limit=${limit}`, {
    method: "GET",
  });
  return res?.data?.students || [];
}

export async function getStudentGrowth(period = "monthly") {
  const res = await apiRequest(`/api/v1/admin/dashboard/student-growth?period=${period}`, {
    method: "GET",
  });
  return res?.data?.growth || [];
}

export async function getRecentActivity(limit = 10) {
  const res = await apiRequest(`/api/v1/admin/dashboard/activity?limit=${limit}`, {
    method: "GET",
  });
  return res?.data?.activities || [];
}

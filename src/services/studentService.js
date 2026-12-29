import { apiRequest } from "./apiClient";

const STUDENTS_ENDPOINT = "/api/v1/admin/students";

export function getStudentsEndpoint() {
  return STUDENTS_ENDPOINT;
}

function normalizeListResponse(res) {
  const items =
    (Array.isArray(res) && res) ||
    (Array.isArray(res?.data) && res.data) ||
    (Array.isArray(res?.students) && res.students) ||
    (Array.isArray(res?.data?.students) && res.data.students) ||
    (Array.isArray(res?.data?.items) && res.data.items) ||
    (Array.isArray(res?.items) && res.items) ||
    [];

  const pagination =
    res?.pagination ||
    res?.data?.pagination ||
    res?.meta ||
    {
      page: res?.page || 1,
      limit: res?.limit || 10,
      total: res?.total ?? items.length,
      totalPages: res?.totalPages || 1,
    };

  return { items, pagination };
}

function normalizeItemResponse(res) {
  if (res?.data?.student && !Array.isArray(res.data.student)) {
    return res.data.student;
  }
  if (res?.student && !Array.isArray(res.student)) {
    return res.student;
  }
  if (res?.data && !Array.isArray(res.data)) {
    return res.data;
  }
  return res;
}

export async function getAllStudents(params = {}) {
  const endpoint = getStudentsEndpoint();
  const query = new URLSearchParams();

  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.search && params.search.trim()) query.set("search", params.search.trim());
  if (params.isActive !== undefined && params.isActive !== "all") {
    query.set("isActive", String(params.isActive));
  }

  const qs = query.toString();
  const res = await apiRequest(qs ? `${endpoint}?${qs}` : endpoint, {
    method: "GET",
  });
  return normalizeListResponse(res);
}

export async function getStudentStats() {
  const endpoint = getStudentsEndpoint();
  const res = await apiRequest(`${endpoint}/stats`, { method: "GET" });
  return res?.data?.stats || res?.stats || res?.data || res;
}

export async function getStudentById(id) {
  const endpoint = getStudentsEndpoint();
  const res = await apiRequest(`${endpoint}/${id}`, { method: "GET" });
  return normalizeItemResponse(res);
}

export async function createStudent(payload) {
  const endpoint = getStudentsEndpoint();
  const res = await apiRequest(endpoint, {
    method: "POST",
    body: {
      name: payload.name.trim(),
      email: payload.email.trim().toLowerCase(),
      mobile: String(payload.mobile).trim(),
      countryCode: (payload.countryCode || "+91").trim(),
      password: payload.password,
      isActive: Boolean(payload.isActive ?? true),
      isMobileVerified: Boolean(payload.isMobileVerified ?? true),
      isEmailVerified: Boolean(payload.isEmailVerified ?? false),
    },
  });
  return normalizeItemResponse(res);
}

export async function updateStudentDetails(id, payload) {
  const endpoint = getStudentsEndpoint();
  const body = {
    name: payload.name.trim(),
    email: payload.email.trim().toLowerCase(),
    mobile: String(payload.mobile).trim(),
    countryCode: (payload.countryCode || "+91").trim(),
    isActive: Boolean(payload.isActive),
    isMobileVerified: Boolean(payload.isMobileVerified),
    isEmailVerified: Boolean(payload.isEmailVerified),
  };
  if (payload.password && payload.password.length > 0) {
    body.password = payload.password;
  }

  const res = await apiRequest(`${endpoint}/${id}`, {
    method: "PATCH",
    body,
  });
  return normalizeItemResponse(res);
}

export async function activateStudent(id) {
  const endpoint = getStudentsEndpoint();
  const res = await apiRequest(`${endpoint}/${id}/activate`, {
    method: "PATCH",
  });
  return normalizeItemResponse(res);
}

export async function deactivateStudent(id) {
  const endpoint = getStudentsEndpoint();
  const res = await apiRequest(`${endpoint}/${id}/deactivate`, {
    method: "PATCH",
  });
  return normalizeItemResponse(res);
}

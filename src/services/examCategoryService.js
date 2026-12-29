import { apiRequest, getApiOrigin } from "./apiClient";

const EXAM_CATEGORY_ENDPOINT = "/api/v1/admin/exam-categories";

export function getExamCategoryEndpoint() {
  return EXAM_CATEGORY_ENDPOINT;
}

export function resolveCategoryImageUrl(imagePath) {
  if (!imagePath) return "";
  if (/^https?:\/\//i.test(imagePath) || imagePath.startsWith("data:")) {
    return imagePath;
  }
  const normalized = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
  return `${getApiOrigin()}${normalized}`;
}

function normalizeListResponse(res) {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.data)) return res.data;
  if (Array.isArray(res?.categories)) return res.categories;
  if (Array.isArray(res?.data?.categories)) return res.data.categories;
  if (Array.isArray(res?.data?.items)) return res.data.items;
  return [];
}

function normalizeItemResponse(res) {
  if (res?.data?.examCategory && !Array.isArray(res.data.examCategory)) {
    return res.data.examCategory;
  }
  if (res?.examCategory && !Array.isArray(res.examCategory)) {
    return res.examCategory;
  }
  if (res?.data?.category && !Array.isArray(res.data.category)) {
    return res.data.category;
  }
  if (res?.category && !Array.isArray(res.category)) {
    return res.category;
  }
  if (res?.data && !Array.isArray(res.data)) {
    return res.data;
  }
  return res;
}

function buildCategoryFormData(payload) {
  const formData = new FormData();
  formData.append("name", payload.name.trim());
  formData.append("slug", payload.slug.trim().toLowerCase());
  formData.append("description", (payload.description || "").trim());
  formData.append("status", payload.status || "active");
  formData.append("priority", String(Number(payload.priority ?? 0)));

  if (payload.imageFile instanceof File) {
    formData.append("image", payload.imageFile);
  }
  return formData;
}

export async function getExamCategories(params = {}) {
  const endpoint = getExamCategoryEndpoint();
  const query = new URLSearchParams();
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.search) query.set("search", params.search.trim());
  const qs = query.toString();
  const res = await apiRequest(qs ? `${endpoint}?${qs}` : endpoint, { method: "GET" });
  return normalizeListResponse(res);
}

export async function getExamCategoryById(id) {
  const endpoint = getExamCategoryEndpoint();
  const res = await apiRequest(`${endpoint}/${id}`, { method: "GET" });
  return normalizeItemResponse(res);
}

export async function createExamCategory(payload) {
  const endpoint = getExamCategoryEndpoint();
  const formData = buildCategoryFormData(payload);
  const res = await apiRequest(endpoint, {
    method: "POST",
    body: formData,
    isFormData: true,
  });
  return normalizeItemResponse(res);
}

export async function updateExamCategory(id, payload) {
  const endpoint = getExamCategoryEndpoint();
  const formData = buildCategoryFormData(payload);
  const res = await apiRequest(`${endpoint}/${id}`, {
    method: "PATCH",
    body: formData,
    isFormData: true,
  });
  return normalizeItemResponse(res);
}

export async function updateExamCategoryStatus(id, status) {
  const endpoint = getExamCategoryEndpoint();
  const res = await apiRequest(`${endpoint}/${id}`, {
    method: "PATCH",
    body: { status },
  });
  return normalizeItemResponse(res);
}

export async function deleteExamCategory(id) {
  const endpoint = getExamCategoryEndpoint();
  return apiRequest(`${endpoint}/${id}`, {
    method: "DELETE",
  });
}

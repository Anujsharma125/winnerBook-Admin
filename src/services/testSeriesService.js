import { apiRequest, getAdminToken, getApiBaseUrl, getApiOrigin } from "./apiClient";

const TEST_SERIES_ENDPOINT = "/api/v1/admin/test-series";

export function getTestSeriesEndpoint() {
  return TEST_SERIES_ENDPOINT;
}

export function resolveSeriesAssetUrl(assetPath) {
  if (!assetPath) return "";
  if (/^https?:\/\//i.test(assetPath) || assetPath.startsWith("data:")) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${getApiOrigin()}${normalized}`;
}

function normalizeListResponse(res) {
  const list =
    (Array.isArray(res) && res) ||
    (Array.isArray(res?.data) && res.data) ||
    (Array.isArray(res?.testSeries) && res.testSeries) ||
    (Array.isArray(res?.data?.testSeries) && res.data.testSeries) ||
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
      total: res?.total ?? list.length,
      totalPages: res?.totalPages || 1,
    };

  return { items: list, pagination };
}

function normalizeItemResponse(res) {
  if (res?.data?.testSeries && !Array.isArray(res.data.testSeries)) {
    return res.data.testSeries;
  }
  if (res?.testSeries && !Array.isArray(res.testSeries)) {
    return res.testSeries;
  }
  if (res?.data && !Array.isArray(res.data)) {
    return res.data;
  }
  return res;
}

function buildTestSeriesFormData(payload, { isUpdate = false } = {}) {
  const formData = new FormData();

  if (!isUpdate || payload.name !== undefined) {
    formData.append("name", payload.name.trim());
  }
  if (payload.slug !== undefined && payload.slug.trim() !== "") {
    formData.append("slug", payload.slug.trim().toLowerCase());
  }
  if (!isUpdate || payload.description !== undefined) {
    formData.append("description", (payload.description || "").trim());
  }
  if (!isUpdate || payload.examCategory !== undefined) {
    formData.append("examCategory", payload.examCategory);
  }
  if (!isUpdate || payload.price !== undefined) {
    formData.append("price", String(Number(payload.price ?? 0)));
  }
  if (!isUpdate || payload.gstPercentage !== undefined) {
    formData.append("gstPercentage", String(Number(payload.gstPercentage ?? 0)));
  }
  if (payload.purchaseType) {
    formData.append("purchaseType", payload.purchaseType);
  }
  if (!isUpdate || payload.status !== undefined) {
    formData.append("status", payload.status || "active");
  }
  if (!isUpdate || payload.priority !== undefined) {
    formData.append("priority", String(Number(payload.priority ?? 0)));
  }
  if (payload.validityDays !== undefined && payload.validityDays !== null && payload.validityDays !== "") {
    formData.append("validityDays", String(Number(payload.validityDays)));
  }

  if (payload.imageFile instanceof File) {
    formData.append("image", payload.imageFile);
  }
  if (payload.questionPdfFile instanceof File) {
    formData.append("questionPdf", payload.questionPdfFile);
  }

  return formData;
}

export async function getAllTestSeries(params = {}) {
  const endpoint = getTestSeriesEndpoint();
  const query = new URLSearchParams();

  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.search && params.search.trim()) query.set("search", params.search.trim());
  if (params.examCategory) query.set("examCategory", params.examCategory);
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.purchaseType && params.purchaseType !== "all") {
    query.set("purchaseType", params.purchaseType);
  }
  if (params.sortBy) query.set("sortBy", params.sortBy);
  if (params.sortOrder) query.set("sortOrder", params.sortOrder);

  const qs = query.toString();
  const res = await apiRequest(qs ? `${endpoint}?${qs}` : endpoint, {
    method: "GET",
  });
  return normalizeListResponse(res);
}

export async function getTestSeriesById(id) {
  const endpoint = getTestSeriesEndpoint();
  const res = await apiRequest(`${endpoint}/${id}`, { method: "GET" });
  return normalizeItemResponse(res);
}

export async function createTestSeries(payload) {
  const endpoint = getTestSeriesEndpoint();
  const formData = buildTestSeriesFormData(payload, { isUpdate: false });
  const res = await apiRequest(endpoint, {
    method: "POST",
    body: formData,
    isFormData: true,
  });
  return normalizeItemResponse(res);
}

export async function updateTestSeries(id, payload) {
  const endpoint = getTestSeriesEndpoint();
  const formData = buildTestSeriesFormData(payload, { isUpdate: true });
  const res = await apiRequest(`${endpoint}/${id}`, {
    method: "PATCH",
    body: formData,
    isFormData: true,
  });
  return normalizeItemResponse(res);
}

export async function updateTestSeriesStatus(id, status) {
  const endpoint = getTestSeriesEndpoint();
  const res = await apiRequest(`${endpoint}/${id}`, {
    method: "PATCH",
    body: { status },
  });
  return normalizeItemResponse(res);
}

export async function deleteTestSeries(id) {
  const endpoint = getTestSeriesEndpoint();
  return apiRequest(`${endpoint}/${id}`, {
    method: "DELETE",
  });
}

export async function fetchTestSeriesQuestionPdfUrl(id) {
  const endpoint = getTestSeriesEndpoint();
  const baseUrl = getApiBaseUrl();
  const cleanEndpoint = baseUrl.endsWith("/api/v1") && endpoint.startsWith("/api/v1/")
    ? endpoint.slice("/api/v1".length)
    : endpoint;
  const url = `${baseUrl}${cleanEndpoint}/${id}/question-pdf`;
  const token = getAdminToken();

  const response = await fetch(url, {
    method: "GET",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!response.ok) {
    const err = new Error(`Failed to load Question PDF (${response.status})`);
    err.status = response.status;
    throw err;
  }

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

export async function openTestSeriesQuestionPdf(id) {
  const blobUrl = await fetchTestSeriesQuestionPdfUrl(id);
  window.open(blobUrl, "_blank", "noopener,noreferrer");
}

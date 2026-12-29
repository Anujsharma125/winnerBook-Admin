import { apiRequest } from "./apiClient";

const TESTS_ENDPOINT = "/api/v1/admin/tests";
const ATTEMPTS_ENDPOINT = "/api/v1/admin/attempts";

export async function getTests(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.testSeriesId) query.set("testSeriesId", params.testSeriesId);
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.search && params.search.trim()) query.set("search", params.search.trim());

  const qs = query.toString();
  const res = await apiRequest(qs ? `${TESTS_ENDPOINT}?${qs}` : TESTS_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.tests || res?.data?.items || res?.tests || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getTestById(id) {
  const res = await apiRequest(`${TESTS_ENDPOINT}/${id}`, { method: "GET" });
  return res?.data?.test || res?.data || res;
}

export async function createTest(payload) {
  const res = await apiRequest(TESTS_ENDPOINT, {
    method: "POST",
    body: {
      testSeriesId: payload.testSeriesId,
      title: payload.title.trim(),
      description: (payload.description || "").trim(),
      instructions: (payload.instructions || "").trim(),
      durationMinutes: Number(payload.durationMinutes),
      totalMarks: Number(payload.totalMarks),
      passingMarks: Number(payload.passingMarks),
      totalQuestions: Number(payload.totalQuestions),
      marksPerQuestion: Number(payload.marksPerQuestion ?? 1),
      negativeMarks: Number(payload.negativeMarks ?? 0),
      allowMultipleAttempts: Boolean(payload.allowMultipleAttempts),
      maxAttempts: Number(payload.maxAttempts ?? 1),
      status: payload.status || "draft",
      priority: Number(payload.priority ?? 0),
    },
  });
  return res?.data?.test || res?.data || res;
}

export async function updateTest(id, payload) {
  const res = await apiRequest(`${TESTS_ENDPOINT}/${id}`, {
    method: "PATCH",
    body: {
      title: payload.title.trim(),
      description: (payload.description || "").trim(),
      instructions: (payload.instructions || "").trim(),
      durationMinutes: Number(payload.durationMinutes),
      totalMarks: Number(payload.totalMarks),
      passingMarks: Number(payload.passingMarks),
      totalQuestions: Number(payload.totalQuestions),
      marksPerQuestion: Number(payload.marksPerQuestion ?? 1),
      negativeMarks: Number(payload.negativeMarks ?? 0),
      allowMultipleAttempts: Boolean(payload.allowMultipleAttempts),
      maxAttempts: Number(payload.maxAttempts ?? 1),
      status: payload.status || "draft",
      priority: Number(payload.priority ?? 0),
    },
  });
  return res?.data?.test || res?.data || res;
}

export async function deleteTest(id) {
  return apiRequest(`${TESTS_ENDPOINT}/${id}`, { method: "DELETE" });
}

export async function getTestPerformance(testId) {
  const res = await apiRequest(`${TESTS_ENDPOINT}/${testId}/performance`, {
    method: "GET",
  });
  return res?.data || res;
}

export async function getAttempts(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.testSeriesId) query.set("testSeriesId", params.testSeriesId);
  if (params.testId) query.set("testId", params.testId);
  if (params.studentId) query.set("studentId", params.studentId);
  if (params.status && params.status !== "all") query.set("status", params.status);

  const qs = query.toString();
  const res = await apiRequest(qs ? `${ATTEMPTS_ENDPOINT}?${qs}` : ATTEMPTS_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.attempts || res?.data?.items || res?.attempts || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getAttemptDetails(attemptId) {
  const res = await apiRequest(`${ATTEMPTS_ENDPOINT}/${attemptId}`, {
    method: "GET",
  });
  return res?.data?.attempt || res?.data || res;
}

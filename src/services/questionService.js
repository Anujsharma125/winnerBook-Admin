import { apiRequest } from "./apiClient";

const QUESTIONS_ENDPOINT = "/api/v1/admin/questions";

export async function getQuestions(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.testSeriesId) query.set("testSeriesId", params.testSeriesId);
  if (params.testId) query.set("testId", params.testId);
  if (params.subject) query.set("subject", params.subject);
  if (params.difficulty && params.difficulty !== "all") {
    query.set("difficulty", params.difficulty);
  }
  if (params.status && params.status !== "all") {
    query.set("status", params.status);
  }
  if (params.search && params.search.trim()) {
    query.set("search", params.search.trim());
  }

  const qs = query.toString();
  const res = await apiRequest(qs ? `${QUESTIONS_ENDPOINT}?${qs}` : QUESTIONS_ENDPOINT, {
    method: "GET",
  });

  const items = res?.data?.questions || res?.data?.items || res?.questions || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getQuestionById(id) {
  const res = await apiRequest(`${QUESTIONS_ENDPOINT}/${id}`, { method: "GET" });
  return res?.data?.question || res?.data || res;
}

export async function createQuestion(payload) {
  if (payload.imageFile instanceof File) {
    const formData = new FormData();
    formData.append("testSeriesId", payload.testSeriesId);
    if (payload.testId) formData.append("testId", payload.testId);
    formData.append("questionText", payload.questionText.trim());
    formData.append("subject", payload.subject.trim());
    formData.append("topic", (payload.topic || "").trim());
    formData.append("difficulty", payload.difficulty || "medium");
    formData.append("options", JSON.stringify(payload.options));
    formData.append("correctOptionKey", payload.correctOptionKey);
    formData.append("explanation", (payload.explanation || "").trim());
    formData.append("marks", String(Number(payload.marks ?? 1)));
    formData.append("negativeMarks", String(Number(payload.negativeMarks ?? 0)));
    formData.append("status", payload.status || "active");
    formData.append("image", payload.imageFile);

    const res = await apiRequest(QUESTIONS_ENDPOINT, {
      method: "POST",
      body: formData,
      isFormData: true,
    });
    return res?.data?.question || res?.data || res;
  }

  const body = {
    testSeriesId: payload.testSeriesId,
    testId: payload.testId || null,
    questionText: payload.questionText.trim(),
    subject: payload.subject.trim(),
    topic: (payload.topic || "").trim(),
    difficulty: payload.difficulty || "medium",
    options: payload.options,
    correctOptionKey: payload.correctOptionKey,
    explanation: (payload.explanation || "").trim(),
    marks: Number(payload.marks ?? 1),
    negativeMarks: Number(payload.negativeMarks ?? 0),
    status: payload.status || "active",
  };

  const res = await apiRequest(QUESTIONS_ENDPOINT, { method: "POST", body });
  return res?.data?.question || res?.data || res;
}

export async function updateQuestion(id, payload) {
  if (payload.imageFile instanceof File) {
    const formData = new FormData();
    if (payload.testId !== undefined) formData.append("testId", payload.testId || "");
    if (payload.questionText !== undefined) formData.append("questionText", payload.questionText.trim());
    if (payload.subject !== undefined) formData.append("subject", payload.subject.trim());
    if (payload.topic !== undefined) formData.append("topic", payload.topic.trim());
    if (payload.difficulty !== undefined) formData.append("difficulty", payload.difficulty);
    if (payload.options !== undefined) formData.append("options", JSON.stringify(payload.options));
    if (payload.correctOptionKey !== undefined) formData.append("correctOptionKey", payload.correctOptionKey);
    if (payload.explanation !== undefined) formData.append("explanation", payload.explanation.trim());
    if (payload.marks !== undefined) formData.append("marks", String(Number(payload.marks)));
    if (payload.negativeMarks !== undefined) formData.append("negativeMarks", String(Number(payload.negativeMarks)));
    if (payload.status !== undefined) formData.append("status", payload.status);
    formData.append("image", payload.imageFile);

    const res = await apiRequest(`${QUESTIONS_ENDPOINT}/${id}`, {
      method: "PATCH",
      body: formData,
      isFormData: true,
    });
    return res?.data?.question || res?.data || res;
  }

  const body = {
    testId: payload.testId || null,
    questionText: payload.questionText.trim(),
    subject: payload.subject.trim(),
    topic: (payload.topic || "").trim(),
    difficulty: payload.difficulty || "medium",
    options: payload.options,
    correctOptionKey: payload.correctOptionKey,
    explanation: (payload.explanation || "").trim(),
    marks: Number(payload.marks ?? 1),
    negativeMarks: Number(payload.negativeMarks ?? 0),
    status: payload.status || "active",
  };

  const res = await apiRequest(`${QUESTIONS_ENDPOINT}/${id}`, { method: "PATCH", body });
  return res?.data?.question || res?.data || res;
}

export async function deleteQuestion(id) {
  return apiRequest(`${QUESTIONS_ENDPOINT}/${id}`, { method: "DELETE" });
}

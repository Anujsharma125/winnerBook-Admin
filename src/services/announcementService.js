import { apiRequest } from "./apiClient";

const ANNOUNCEMENTS_ENDPOINT = "/api/v1/admin/announcements";

export async function getAnnouncements(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.search && params.search.trim()) query.set("search", params.search.trim());
  if (params.includeExpired !== undefined) {
    query.set("includeExpired", String(params.includeExpired));
  }

  const qs = query.toString();
  const res = await apiRequest(
    qs ? `${ANNOUNCEMENTS_ENDPOINT}?${qs}` : ANNOUNCEMENTS_ENDPOINT,
    { method: "GET" }
  );
  const items = res?.data?.announcements || res?.data?.items || res?.announcements || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getAnnouncementById(id) {
  const res = await apiRequest(`${ANNOUNCEMENTS_ENDPOINT}/${id}`, { method: "GET" });
  return res?.data?.announcement || res?.data || res;
}

export async function createAnnouncement(payload) {
  const body = {
    title: payload.title.trim(),
    description: payload.description.trim(),
    status: payload.status || "draft",
    targetAudience: payload.targetAudience || "all_students",
    expiresAt: payload.expiresAt || null,
  };
  if (payload.publishAt) body.publishAt = payload.publishAt;

  const res = await apiRequest(ANNOUNCEMENTS_ENDPOINT, {
    method: "POST",
    body,
  });
  return res?.data?.announcement || res?.data || res;
}

export async function updateAnnouncement(id, payload) {
  const body = {
    title: payload.title.trim(),
    description: payload.description.trim(),
    status: payload.status || "draft",
    targetAudience: payload.targetAudience || "all_students",
    expiresAt: payload.expiresAt || null,
  };
  if (payload.publishAt) body.publishAt = payload.publishAt;

  const res = await apiRequest(`${ANNOUNCEMENTS_ENDPOINT}/${id}`, {
    method: "PATCH",
    body,
  });
  return res?.data?.announcement || res?.data || res;
}

export async function deleteAnnouncement(id) {
  return apiRequest(`${ANNOUNCEMENTS_ENDPOINT}/${id}`, { method: "DELETE" });
}

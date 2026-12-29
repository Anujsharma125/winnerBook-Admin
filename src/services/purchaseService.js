import { apiRequest } from "./apiClient";

const PURCHASES_ENDPOINT = "/api/v1/admin/purchases";
const REFUNDS_ENDPOINT = "/api/v1/admin/refunds";

export async function getPurchaseStats() {
  const res = await apiRequest(`${PURCHASES_ENDPOINT}/stats`, { method: "GET" });
  return res?.data?.stats || res?.data || res;
}

export async function getPurchases(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.paymentStatus && params.paymentStatus !== "all") {
    query.set("paymentStatus", params.paymentStatus);
  }
  if (params.purchaseStatus && params.purchaseStatus !== "all") {
    query.set("purchaseStatus", params.purchaseStatus);
  }
  if (params.search && params.search.trim()) {
    query.set("search", params.search.trim());
  }

  const qs = query.toString();
  const res = await apiRequest(qs ? `${PURCHASES_ENDPOINT}?${qs}` : PURCHASES_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.purchases || res?.data?.items || res?.purchases || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getPurchaseDetails(orderId) {
  const res = await apiRequest(`${PURCHASES_ENDPOINT}/${orderId}`, { method: "GET" });
  return res?.data?.purchase || res?.data || res;
}

export async function getPurchaseRefunds(orderId) {
  const res = await apiRequest(`${PURCHASES_ENDPOINT}/${orderId}/refunds`, {
    method: "GET",
  });
  return res?.data?.refunds || res?.data || [];
}

export async function initiateRefund(orderId, payload = {}) {
  const body = {
    reason: (payload.reason || "Admin initiated refund").trim(),
  };
  if (payload.amount !== undefined && payload.amount !== "" && payload.amount !== null) {
    body.amount = Number(payload.amount);
  }
  const res = await apiRequest(`${PURCHASES_ENDPOINT}/${orderId}/refund`, {
    method: "POST",
    body,
  });
  return res?.data?.refund || res?.data || res;
}

export async function getRefundStats() {
  const res = await apiRequest(`${REFUNDS_ENDPOINT}/stats`, { method: "GET" });
  return res?.data?.stats || res?.data || res;
}

export async function getRefunds(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.refundStatus && params.refundStatus !== "all") {
    query.set("refundStatus", params.refundStatus);
  }
  if (params.orderId && params.orderId.trim()) {
    query.set("orderId", params.orderId.trim());
  }

  const qs = query.toString();
  const res = await apiRequest(qs ? `${REFUNDS_ENDPOINT}?${qs}` : REFUNDS_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.refunds || res?.data?.items || res?.refunds || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getRefundDetails(refundId) {
  const res = await apiRequest(`${REFUNDS_ENDPOINT}/${refundId}`, { method: "GET" });
  return res?.data?.refund || res?.data || res;
}

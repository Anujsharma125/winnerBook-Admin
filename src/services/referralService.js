import { apiRequest } from "./apiClient";

const REFERRALS_ENDPOINT = "/api/v1/admin/referrals";

export async function getReferralSettings() {
  const res = await apiRequest(`${REFERRALS_ENDPOINT}/settings`, { method: "GET" });
  return res?.data?.settings || res?.data || res;
}

export async function updateReferralSettings(payload) {
  const res = await apiRequest(`${REFERRALS_ENDPOINT}/settings`, {
    method: "PATCH",
    body: {
      enabled: Boolean(payload.enabled),
      rewardAmount: Number(payload.rewardAmount),
      minPurchaseAmount: Number(payload.minPurchaseAmount),
    },
  });
  return res?.data?.settings || res?.data || res;
}

export async function getReferralStats() {
  const res = await apiRequest(`${REFERRALS_ENDPOINT}/stats`, { method: "GET" });
  return res?.data?.stats || res?.data || res;
}

export async function getReferrals(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.search && params.search.trim()) query.set("search", params.search.trim());

  const qs = query.toString();
  const res = await apiRequest(qs ? `${REFERRALS_ENDPOINT}?${qs}` : REFERRALS_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.referrals || res?.data?.items || res?.referrals || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getReferralDetails(id) {
  const res = await apiRequest(`${REFERRALS_ENDPOINT}/${id}`, { method: "GET" });
  return res?.data?.referral || res?.data || res;
}

export async function getWalletTransactions(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.transactionType && params.transactionType !== "all") {
    query.set("transactionType", params.transactionType);
  }
  if (params.referenceType && params.referenceType !== "all") {
    query.set("referenceType", params.referenceType);
  }

  const qs = query.toString();
  const res = await apiRequest(
    qs ? `${REFERRALS_ENDPOINT}/transactions?${qs}` : `${REFERRALS_ENDPOINT}/transactions`,
    { method: "GET" }
  );
  const items = res?.data?.transactions || res?.data?.items || res?.transactions || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

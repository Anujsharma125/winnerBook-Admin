import { apiRequest } from "./apiClient";

const COUPONS_ENDPOINT = "/api/v1/admin/coupons";

export async function getCoupons(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.status && params.status !== "all") query.set("status", params.status);
  if (params.discountType && params.discountType !== "all") {
    query.set("discountType", params.discountType);
  }
  if (params.search && params.search.trim()) query.set("search", params.search.trim());

  const qs = query.toString();
  const res = await apiRequest(qs ? `${COUPONS_ENDPOINT}?${qs}` : COUPONS_ENDPOINT, {
    method: "GET",
  });
  const items = res?.data?.coupons || res?.data?.items || res?.coupons || [];
  const pagination = res?.data?.pagination || res?.pagination || {
    page: 1,
    limit: 10,
    total: items.length,
    totalPages: 1,
  };
  return { items, pagination };
}

export async function getCouponById(id) {
  const res = await apiRequest(`${COUPONS_ENDPOINT}/${id}`, { method: "GET" });
  return res?.data?.coupon || res?.data || res;
}

export async function createCoupon(payload) {
  const res = await apiRequest(COUPONS_ENDPOINT, {
    method: "POST",
    body: {
      couponCode: payload.couponCode.trim().toUpperCase(),
      description: (payload.description || "").trim(),
      discountType: payload.discountType,
      discountValue: Number(payload.discountValue),
      maximumDiscountAmount:
        payload.maximumDiscountAmount !== "" && payload.maximumDiscountAmount !== null
          ? Number(payload.maximumDiscountAmount)
          : null,
      minimumPurchaseAmount: Number(payload.minimumPurchaseAmount || 0),
      applicableTestSeries: payload.applicableTestSeries || [],
      applicableCategories: payload.applicableCategories || [],
      usageLimit:
        payload.usageLimit !== "" && payload.usageLimit !== null
          ? Number(payload.usageLimit)
          : null,
      usageLimitPerStudent:
        payload.usageLimitPerStudent !== "" && payload.usageLimitPerStudent !== null
          ? Number(payload.usageLimitPerStudent)
          : null,
      startDate: payload.startDate || null,
      expiryDate: payload.expiryDate,
      status: payload.status || "active",
    },
  });
  return res?.data?.coupon || res?.data || res;
}

export async function updateCoupon(id, payload) {
  const res = await apiRequest(`${COUPONS_ENDPOINT}/${id}`, {
    method: "PATCH",
    body: {
      description: (payload.description || "").trim(),
      discountType: payload.discountType,
      discountValue: Number(payload.discountValue),
      maximumDiscountAmount:
        payload.maximumDiscountAmount !== "" && payload.maximumDiscountAmount !== null
          ? Number(payload.maximumDiscountAmount)
          : null,
      minimumPurchaseAmount: Number(payload.minimumPurchaseAmount || 0),
      usageLimit:
        payload.usageLimit !== "" && payload.usageLimit !== null
          ? Number(payload.usageLimit)
          : null,
      usageLimitPerStudent:
        payload.usageLimitPerStudent !== "" && payload.usageLimitPerStudent !== null
          ? Number(payload.usageLimitPerStudent)
          : null,
      startDate: payload.startDate || null,
      expiryDate: payload.expiryDate,
      status: payload.status || "active",
    },
  });
  return res?.data?.coupon || res?.data || res;
}

export async function deleteCoupon(id) {
  return apiRequest(`${COUPONS_ENDPOINT}/${id}`, { method: "DELETE" });
}

export async function getCouponUsage(id, params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.status && params.status !== "all") query.set("status", params.status);
  const qs = query.toString();
  const res = await apiRequest(
    qs ? `${COUPONS_ENDPOINT}/${id}/usage?${qs}` : `${COUPONS_ENDPOINT}/${id}/usage`,
    { method: "GET" }
  );
  return res?.data || res;
}

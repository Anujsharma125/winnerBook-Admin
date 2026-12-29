const ACCESS_TOKEN_KEY = "winnerbook_access_token";
const REFRESH_TOKEN_KEY = "winnerbook_refresh_token";
const USER_STORAGE_KEY = "winnerbook_admin_user";

let refreshPromise = null;
let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export function getApiBaseUrl() {
  const envUrl = import.meta.env.VITE_API_BASE_URL;
  if (!envUrl || !envUrl.trim()) {
    throw new Error("VITE_API_BASE_URL is not configured in .env");
  }
  return envUrl.trim().replace(/\/+$/, "");
}

export function getApiOrigin() {
  const baseUrl = getApiBaseUrl();
  try {
    return new URL(baseUrl).origin;
  } catch {
    return baseUrl;
  }
}

function buildApiUrl(path) {
  const baseUrl = getApiBaseUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  if (baseUrl.endsWith("/api/v1") && normalizedPath.startsWith("/api/v1/")) {
    return `${baseUrl}${normalizedPath.slice("/api/v1".length)}`;
  }
  if (!baseUrl.endsWith("/api/v1") && !normalizedPath.startsWith("/api/v1/")) {
    return `${baseUrl}/api/v1${normalizedPath}`;
  }
  return `${baseUrl}${normalizedPath}`;
}

export function getAdminToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY) || "";
}

export function setAdminToken(token) {
  const cleaned = (token || "").trim();
  if (cleaned) {
    localStorage.setItem(ACCESS_TOKEN_KEY, cleaned);
  } else {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY) || "";
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAuthSession({ accessToken, refreshToken, user }) {
  if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  if (user !== undefined) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  }
}

export function updateTokens({ accessToken, refreshToken }) {
  if (accessToken) localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  if (refreshToken) localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
}

export function clearAuthSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

async function parseResponseBody(response) {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json().catch(() => null);
  }
  return response.text().catch(() => null);
}

function buildApiError(response, data) {
  const message =
    (data && (data.message || data.error || data.msg)) ||
    `Request failed with status ${response.status}`;
  const err = new Error(message);
  err.status = response.status;
  err.data = data;
  err.errors = Array.isArray(data?.errors) ? data.errors : [];
  return err;
}

async function refreshAccessTokenOnce() {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const storedRefreshToken = getRefreshToken();
    if (!storedRefreshToken) {
      throw new Error("No refresh token available");
    }

    const url = buildApiUrl("/api/v1/admin/auth/refresh-token");
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: storedRefreshToken }),
    });

    const data = await parseResponseBody(response);
    if (!response.ok || !data?.data?.accessToken || !data?.data?.refreshToken) {
      throw buildApiError(response, data);
    }

    updateTokens({
      accessToken: data.data.accessToken,
      refreshToken: data.data.refreshToken,
    });

    return data.data.accessToken;
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export async function apiRequest(path, options = {}) {
  const {
    method = "GET",
    body,
    headers = {},
    isFormData = false,
    skipAuth = false,
    _retry = false,
  } = options;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = buildApiUrl(normalizedPath);

  const requestHeaders = { ...headers };
  if (!skipAuth) {
    const token = getAdminToken();
    if (token && !requestHeaders.Authorization) {
      requestHeaders.Authorization = `Bearer ${token}`;
    }
  }

  if (!isFormData && body !== undefined && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    method,
    headers: requestHeaders,
    body:
      body === undefined
        ? undefined
        : isFormData
          ? body
          : JSON.stringify(body),
  });

  const isAuthEndpoint =
    normalizedPath.includes("/auth/login") ||
    normalizedPath.includes("/auth/refresh-token");

  if (response.status === 401 && !skipAuth && !isAuthEndpoint && !_retry) {
    try {
      const newAccessToken = await refreshAccessTokenOnce();
      return apiRequest(path, {
        ...options,
        headers: {
          ...headers,
          Authorization: `Bearer ${newAccessToken}`,
        },
        _retry: true,
      });
    } catch (refreshErr) {
      clearAuthSession();
      unauthorizedHandler?.();
      throw refreshErr;
    }
  }

  const data = await parseResponseBody(response);
  if (!response.ok) {
    throw buildApiError(response, data);
  }

  return data;
}

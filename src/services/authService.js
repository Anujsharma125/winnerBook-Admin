import {
  apiRequest,
  clearAuthSession,
  getRefreshToken,
  setAuthSession,
} from "./apiClient";

export async function loginAdmin({ email, password }) {
  const res = await apiRequest("/api/v1/admin/auth/login", {
    method: "POST",
    skipAuth: true,
    body: {
      email: email.trim().toLowerCase(),
      password,
    },
  });

  const payload = res?.data;
  if (!payload?.accessToken || !payload?.user) {
    throw new Error("Invalid login response from server");
  }

  if (payload.user.role !== "admin") {
    throw new Error("Access denied. Admin privileges required.");
  }

  setAuthSession({
    accessToken: payload.accessToken,
    refreshToken: payload.refreshToken,
    user: payload.user,
  });

  return payload.user;
}

export async function getCurrentAdmin() {
  const res = await apiRequest("/api/v1/admin/auth/me", {
    method: "GET",
  });
  const user = res?.data?.user;
  if (!user || user.role !== "admin") {
    throw new Error("Unauthorized admin session");
  }
  return user;
}

export async function logoutAdmin() {
  const refreshToken = getRefreshToken();
  try {
    if (refreshToken) {
      await apiRequest("/api/v1/admin/auth/logout", {
        method: "POST",
        skipAuth: true,
        body: { refreshToken },
      });
    }
  } catch {
    // Always clear local session even if logout API fails
  } finally {
    clearAuthSession();
  }
}

export async function changeAdminPassword({ currentPassword, newPassword }) {
  return apiRequest("/api/v1/admin/auth/change-password", {
    method: "PATCH",
    body: { currentPassword, newPassword },
  });
}

export async function uploadAdminProfileImage(imageFile) {
  const formData = new FormData();
  formData.append("image", imageFile);
  return apiRequest("/api/v1/admin/auth/profile-image", {
    method: "PATCH",
    body: formData,
    isFormData: true,
  });
}

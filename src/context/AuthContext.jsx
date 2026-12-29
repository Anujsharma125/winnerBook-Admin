import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  clearAuthSession,
  getAdminToken,
  getStoredUser,
  setAuthSession,
  setUnauthorizedHandler,
} from "../services/apiClient";
import { getCurrentAdmin, loginAdmin, logoutAdmin } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [hydrating, setHydrating] = useState(() => Boolean(getAdminToken()));

  const handleUnauthorized = useCallback(() => {
    clearAuthSession();
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized);
    return () => setUnauthorizedHandler(null);
  }, [handleUnauthorized]);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setHydrating(false);
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const me = await getCurrentAdmin();
        if (!cancelled) {
          setUser(me);
          setAuthSession({ user: me });
        }
      } catch {
        if (!cancelled) {
          clearAuthSession();
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setHydrating(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async ({ email, password }) => {
    const loggedInUser = await loginAdmin({ email, password });
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const logout = useCallback(async () => {
    await logoutAdmin();
    setUser(null);
  }, []);

  const value = {
    user,
    isAuthenticated: Boolean(user && getAdminToken()),
    hydrating,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}

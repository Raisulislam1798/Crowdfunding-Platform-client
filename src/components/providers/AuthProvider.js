"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getToken, setToken, clearToken } from "@/lib/authClient";
import { apiFetch } from "@/lib/api";

const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  setSession: () => {},
  refreshUser: async () => {},
  clearSession: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Reload persistence: resolve the session from localStorage token + /api/auth/me
  // before deciding anything, so a refresh never prematurely logs a user out.
  // Also completes the Google OAuth redirect (token + role in the URL).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get("token");
    const roleParam = params.get("role");

    if (tokenParam) {
      setToken(tokenParam);
      params.delete("token");
      params.delete("role");
      const qs = params.toString();
      window.history.replaceState({}, "", window.location.pathname + (qs ? `?${qs}` : ""));
    }

    const stored = tokenParam || getToken();
    if (!stored) {
      setLoading(false);
      return;
    }
    setTokenState(stored);
    apiFetch("/api/auth/me")
      .then((data) => {
        if (data?.ok && data.user) {
          setUser(data.user);
          // Google sign-in: send the user straight to their role dashboard.
          if (tokenParam && roleParam) {
            const DASH = {
              supporter: "/supporter/dashboard",
              creator: "/creator/dashboard",
              admin: "/admin/dashboard",
            };
            window.location.href = DASH[roleParam] || "/";
          }
        } else {
          clearToken();
          setTokenState(null);
        }
      })
      .catch(() => {
        clearToken();
        setTokenState(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const setSession = useCallback((t, u) => {
    setToken(t);
    setTokenState(t);
    setUser(u);
    setLoading(false);
  }, []);

  // Re-fetch the current user (e.g. after a credit purchase) so the topbar
  // credit badge and all user state update immediately without a reload.
  const refreshUser = useCallback(async () => {
    const t = getToken();
    if (!t) {
      setUser(null);
      return null;
    }
    try {
      const data = await apiFetch("/api/auth/me");
      if (data?.ok && data.user) {
        setUser(data.user);
        return data.user;
      }
    } catch {
      // keep existing user on transient errors
    }
    return null;
  }, []);

  const clearSession = useCallback(() => {
    clearToken();
    setTokenState(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        setSession,
        refreshUser,
        clearSession,
        logout: clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
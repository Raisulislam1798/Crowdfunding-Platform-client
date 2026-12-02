"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getToken, setToken, clearToken } from "@/lib/authClient";
import { apiFetch } from "@/lib/api";

const AuthContext = createContext({
  user: null,
  token: null,
  loading: true,
  setSession: () => {},
  clearSession: () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Reload persistence: resolve the session from localStorage token + /api/auth/me
  // before deciding anything, so a refresh never prematurely logs a user out.
  useEffect(() => {
    const stored = getToken();
    if (!stored) {
      setLoading(false);
      return;
    }
    setTokenState(stored);
    apiFetch("/api/auth/me")
      .then((data) => {
        if (data?.ok && data.user) {
          setUser(data.user);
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

  const clearSession = useCallback(() => {
    clearToken();
    setTokenState(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, token, loading, setSession, clearSession, logout: clearSession }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
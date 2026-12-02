"use client";

import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // Better Auth is mounted on the Express API server under /api/auth/better/*.
  // Pointing the client at the Next.js origin (3000) with the default basePath
  // caused the /api/auth/sign-in/social 404s.
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "https://crowdfunding-platform-server-jade.vercel.app",
  basePath: "/api/auth/better",
});

export const TOKEN_KEY = "access-token";

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token) {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_KEY);
}
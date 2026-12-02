"use client";

import { createAuthClient } from "better-auth/react";

const DEFAULT_API_URL = "https://crowdfunding-platform-server-jade.vercel.app";
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || "";
const IS_LOCAL = /localhost|127\.0\.0\.1/i.test(RAW_API_URL);
const IS_PROD = process.env.NODE_ENV === "production";
const IS_HTTPS =
  typeof window !== "undefined" && window.location.protocol === "https:";
const API_BASE =
  IS_LOCAL && (IS_PROD || IS_HTTPS)
    ? DEFAULT_API_URL
    : RAW_API_URL || DEFAULT_API_URL;

export const authClient = createAuthClient({
  // Better Auth is mounted on the Express API server under /api/auth/better/*.
  baseURL: API_BASE,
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
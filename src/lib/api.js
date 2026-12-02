// Resolve the API base URL. In production (HTTPS) we never allow a localhost
// fallback, so OAuth start/callback always hit the deployed server. For local
// dev (http://localhost:3000) NEXT_PUBLIC_API_URL=http://localhost:5000 is used.
const DEFAULT_API_URL = "https://crowdfunding-platform-server-jade.vercel.app";
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL || "";

function resolveApiUrl() {
  const isLocal = /localhost|127\.0\.0\.1/i.test(RAW_API_URL);
  // Never use a localhost API URL in a production build (Vercel) or over HTTPS.
  const isProd = process.env.NODE_ENV === "production";
  const isHttps = typeof window !== "undefined" && window.location.protocol === "https:";
  if (isLocal && (isProd || isHttps)) return DEFAULT_API_URL;
  return RAW_API_URL || DEFAULT_API_URL;
}

export const API_URL = resolveApiUrl();

export function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("access-token");
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || `Request failed (${res.status})`);
  }
  return data;
}
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiMail, FiLock, FiLogIn } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { apiFetch, API_URL } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";

const DASH = {
  supporter: "/supporter/dashboard",
  creator: "/creator/dashboard",
  admin: "/admin/dashboard",
};

export default function LoginPage() {
  const { setSession } = useAuth();
  const { pushToast } = useToast();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    if (error) {
      pushToast(error, "error");
      params.delete("error");
      const qs = params.toString();
      window.history.replaceState({}, "", window.location.pathname + (qs ? `?${qs}` : ""));
    }
  }, [pushToast]);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const d = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      setSession(d.token, d.user);
      pushToast("Welcome back.", "success");
      router.push(DASH[d.user.role] || "/");
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(false);
    }
  };

  const google = () => {
    window.location.href = `${API_URL}/api/auth/google/start`;
  };

  return (
    <div className="card border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
      <p className="mb-6 text-body">Log in to your FundPulse account.</p>

      <button
        onClick={google}
        className="btn btn-outline mb-4 w-full gap-2"
      >
        <FcGoogle size={20} /> Continue with Google
      </button>

      <div className="divider my-2">or</div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">
            Email
          </label>
          <div className="relative">
            <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-body" />
            <input
              type="email"
              className="input input-bordered w-full pl-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>
        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">
            Password
          </label>
          <div className="relative">
            <FiLock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-body" />
            <input
              type="password"
              className="input input-bordered w-full pl-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>
        <button type="submit" className="btn btn-primary w-full gap-2" disabled={busy}>
          <FiLogIn /> {busy ? "Logging in…" : "Login"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-body">
        New here?{" "}
        <Link href="/register" className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
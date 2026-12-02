"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FiUser, FiMail, FiLock, FiUpload } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { apiFetch, API_URL } from "@/lib/api";
import { uploadImage } from "@/lib/uploadImage";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";

const DASH = {
  supporter: "/supporter/dashboard",
  creator: "/creator/dashboard",
};

function passwordStrength(pw) {
  if (!pw) return { score: 0, pct: 0, label: "", color: "" };
  let checks = 0;
  if (pw.length >= 8) checks++;
  if (pw.length >= 12) checks++;
  if (/[a-z]/.test(pw)) checks++;
  if (/[A-Z]/.test(pw)) checks++;
  if (/\d/.test(pw)) checks++;
  if (/[^A-Za-z0-9]/.test(pw)) checks++;
  if (pw.length < 8) checks = Math.min(checks, 2);
  const score = checks >= 6 ? 4 : checks >= 4 ? 3 : checks >= 2 ? 2 : 1;
  const map = {
    1: { pct: 25, label: "Weak", color: "bg-rose-500" },
    2: { pct: 50, label: "Fair", color: "bg-amber-500" },
    3: { pct: 75, label: "Good", color: "bg-lime-500" },
    4: { pct: 100, label: "Strong", color: "bg-emerald-500" },
  };
  return { score, ...map[score] };
}

export default function RegisterPage() {
  const { setSession } = useAuth();
  const { pushToast } = useToast();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "supporter",
    photo_url: "",
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const strength = passwordStrength(form.password);

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      let photo = form.photo_url;
      if (file) {
        setUploading(true);
        photo = await uploadImage(file);
        setUploading(false);
      }
      const d = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
          photo_url: photo,
        }),
      });
      setSession(d.token, d.user);
      pushToast("Account created. Credits added.", "success");
      router.push(DASH[d.user.role] || "/");
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(false);
      setUploading(false);
    }
  };

  const google = () => {
    window.location.href = `${API_URL}/api/auth/google/start`;
  };

  return (
    <div className="card border border-base-300 bg-base-100 p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold text-ink">Create your account</h1>
      <p className="mb-6 text-body">
        Join as a Supporter or Creator. Credits are granted once on signup.
      </p>

      <button onClick={google} className="btn btn-outline mb-4 w-full gap-2">
        <FcGoogle size={20} /> Sign up with Google
      </button>

      <div className="divider my-2">or</div>

      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">Name</label>
          <div className="relative">
            <FiUser className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-body" />
            <input
              className="input input-bordered w-full pl-10"
              value={form.name}
              onChange={set("name")}
              required
            />
          </div>
        </div>
        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">Email</label>
          <div className="relative">
            <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-body" />
            <input
              type="email"
              className="input input-bordered w-full pl-10"
              value={form.email}
              onChange={set("email")}
              required
            />
          </div>
        </div>
        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">Password</label>
          <div className="relative">
            <FiLock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-body" />
            <input
              type="password"
              className="input input-bordered w-full pl-10"
              value={form.password}
              onChange={set("password")}
              required
            />
          </div>
          {form.password && (
            <div className="mt-2 w-full max-w-full min-w-0">
              <div className="h-2 w-full max-w-full overflow-hidden rounded-full bg-base-200">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                  style={{ width: `${strength.pct}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-body">
                Strength:{" "}
                <span className="font-medium text-ink">{strength.label}</span>
              </p>
            </div>
          )}
        </div>

        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">
            Profile Picture
          </label>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="btn btn-outline btn-sm cursor-pointer gap-2">
              <FiUpload /> Upload
              <input type="file" accept="image/*" className="hidden" onChange={onFile} />
            </label>
            <input
              className="input input-bordered flex-1"
              placeholder="or paste image URL"
              value={form.photo_url}
              onChange={set("photo_url")}
            />
          </div>
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-3 h-16 w-16 rounded-full border border-base-300 object-cover"
            />
          )}
        </div>

        <div>
          <label className="label-text mb-1 block text-sm font-medium text-ink">Role</label>
          <select className="select select-bordered w-full" value={form.role} onChange={set("role")}>
            <option value="supporter">Supporter (20 credits)</option>
            <option value="creator">Creator (50 credits)</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary w-full" disabled={busy || uploading}>
          {uploading ? "Uploading image…" : busy ? "Creating…" : "Register"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-body">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-primary hover:underline">
          Login
        </Link>
      </p>
    </div>
  );
}
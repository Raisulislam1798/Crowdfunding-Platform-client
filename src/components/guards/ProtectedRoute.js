"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/providers/AuthProvider";

const DASHBOARD_BY_ROLE = {
  supporter: "/supporter/dashboard",
  creator: "/creator/dashboard",
  admin: "/admin/dashboard",
};

export default function ProtectedRoute({ role, children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (role && user.role !== role) {
      router.replace(DASHBOARD_BY_ROLE[user.role] || "/");
    }
  }, [loading, user, role, router]);

  // Reload-safe: hold a skeleton until the session resolves.
  if (loading || !user || (role && user.role !== role)) {
    return (
      <div className="container-page py-20">
        <div className="skeleton h-24 w-full" />
      </div>
    );
  }

  return children;
}
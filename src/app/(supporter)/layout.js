"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import DashboardTopbar from "@/components/navigation/DashboardTopbar";
import SupporterSidebar from "@/components/navigation/SupporterSidebar";

export default function SupporterLayout({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <ProtectedRoute role="supporter">
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-canvas">
        <DashboardTopbar onMenuClick={() => setOpen(true)} />
        <div className="flex w-full min-w-0 flex-1">
          <aside className="hidden w-64 shrink-0 border-r border-base-300 bg-base-100 lg:block">
            <SupporterSidebar />
          </aside>
          {open && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-black/40"
                onClick={() => setOpen(false)}
              />
              <div className="absolute left-0 top-0 h-full w-64 bg-base-100 shadow-lg">
                <SupporterSidebar onNavigate={() => setOpen(false)} />
              </div>
            </div>
          )}
          <main className="min-w-0 flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
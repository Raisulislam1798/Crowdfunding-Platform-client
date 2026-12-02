"use client";

import { useState } from "react";
import Link from "next/link";
import { FiBell, FiMenu } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import NotificationPopup from "./NotificationPopup";

export default function DashboardTopbar({ onMenuClick }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-base-300 bg-base-100 px-4">
      <div className="flex items-center gap-3">
        <button
          className="btn btn-ghost btn-square btn-sm lg:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <FiMenu />
        </button>
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-content">
            F
          </span>
          <span className="hidden sm:inline">FundPulse</span>
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <span className="badge badge-secondary">{user?.credits ?? 0} credits</span>
        <div className="relative">
          <button
            className="btn btn-ghost btn-circle btn-sm"
            onClick={() => setOpen((v) => !v)}
            aria-label="Notifications"
          >
            <FiBell />
          </button>
          {open && (
            <NotificationPopup
              email={user?.email}
              onClose={() => setOpen(false)}
            />
          )}
        </div>
        <div className="flex items-center gap-2">
          {user?.photo_url ? (
            <img
              src={user.photo_url}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover"
            />
          ) : (
            <span className="grid h-9 w-9 place-items-center rounded-full bg-base-300 font-semibold">
              {user?.name?.charAt(0) || "U"}
            </span>
          )}
          <div className="hidden leading-tight sm:block">
            <p className="text-sm font-semibold text-ink">{user?.name}</p>
            <p className="text-xs capitalize text-body">{user?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
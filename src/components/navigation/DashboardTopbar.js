"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  FiBell,
  FiMenu,
  FiZap,
  FiLogOut,
  FiSun,
  FiMoon,
  FiChevronDown,
} from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import NotificationPopup from "./NotificationPopup";

export default function DashboardTopbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const menuRef = useRef(null);

  // Show the user's actual spendable credit balance (e.g. 50 for a new Creator,
  // 20 for a new Supporter) so the topbar reflects the real account credits.
  const badgeCredits = Math.max(0, user?.credits ?? 0);

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-base-300 bg-base-100 px-2 sm:px-4">
      {/* Left: brand logo + mobile menu */}
      <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2 font-bold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
            F
          </span>
          <span className="hidden text-lg sm:inline">FundPulse</span>
        </Link>
        <button
          className="btn btn-ghost btn-square btn-sm lg:hidden"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <FiMenu />
        </button>
      </div>

      {/* Right: credits pill -> notification bell -> profile dropdown */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
        <span className="inline-flex items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-2 py-1 text-sm font-semibold text-secondary sm:px-3">
          <FiZap className="text-secondary" />
          {badgeCredits}
          <span className="hidden font-normal text-body sm:inline">credits</span>
        </span>

        <div className="relative">
          <button
            className="btn btn-ghost btn-circle btn-sm"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="Notifications"
          >
            <FiBell />
          </button>
          {notifOpen && (
            <NotificationPopup
              email={user?.email}
              onClose={() => setNotifOpen(false)}
            />
          )}
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex items-center gap-1.5 rounded-full border border-base-300 bg-base-100 py-1 pl-1 pr-1 text-left transition hover:border-primary/40 sm:gap-2 sm:pr-3"
            aria-label="Account menu"
          >
            {user?.photo_url ? (
              <img
                src={user.photo_url}
                alt={user.name}
                onError={(e) => {
                  if (!e.currentTarget.src.endsWith("/avatar.svg"))
                    e.currentTarget.src = "/avatar.svg";
                }}
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-content">
                {user?.name?.charAt(0) || "U"}
              </span>
            )}
            <span className="hidden min-w-0 text-left leading-tight sm:block">
              <span className="block truncate text-sm font-semibold text-ink">
                {user?.name}
              </span>
              <span className="block truncate text-xs capitalize text-body">
                {user?.role}
              </span>
            </span>
            <FiChevronDown className="shrink-0 text-body" />
          </button>

          {open && (
            <div className="absolute right-0 top-12 z-50 w-64 rounded-xl border border-base-300 bg-base-100 p-3 shadow-lg">
              <div className="mb-2 flex items-center gap-2 border-b border-base-300 pb-2">
                {user?.photo_url ? (
                  <img
                    src={user.photo_url}
                    alt={user.name}
                    onError={(e) => {
                      if (!e.currentTarget.src.endsWith("/avatar.svg"))
                        e.currentTarget.src = "/avatar.svg";
                    }}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-content">
                    {user?.name?.charAt(0) || "U"}
                  </span>
                )}
                <div className="min-w-0 text-left">
                  <p className="truncate text-sm font-semibold text-ink">
                    {user?.name}
                  </p>
                  <p className="truncate text-xs text-body">{user?.email}</p>
                  <p className="mt-0.5 text-xs capitalize text-body">
                    Role: <span className="font-medium text-ink">{user?.role}</span>
                  </p>
                </div>
              </div>

              {/* Theme toggle */}
              <div className="mb-2">
                <p className="mb-1 text-xs font-medium text-body">Appearance</p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={theme === "dark"}
                  aria-label="Toggle dark mode"
                  onClick={toggle}
                  className="flex w-full items-center justify-between rounded-lg px-1 py-1 transition hover:bg-base-200"
                >
                  <span className="flex items-center gap-2 text-sm text-ink">
                    {theme === "dark" ? <FiMoon /> : <FiSun />}
                    {theme === "dark" ? "Dark" : "Light"} mode
                  </span>
                  <span
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      theme === "dark" ? "bg-primary" : "bg-base-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                        theme === "dark" ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </span>
                </button>
              </div>

              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="btn btn-error btn-sm w-full gap-2"
              >
                <FiLogOut /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
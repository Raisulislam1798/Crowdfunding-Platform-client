"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiLogOut, FiGrid, FiGithub, FiMenu, FiX, FiZap, FiSun, FiMoon } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";
import { useTheme } from "@/components/providers/ThemeProvider";

const DASHBOARD_BY_ROLE = {
  supporter: "/supporter/dashboard",
  creator: "/creator/dashboard",
  admin: "/admin/dashboard",
};

export default function PublicNavbar() {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content">
            F
          </span>
          <span className="text-lg">FundPulse</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/campaigns"
            className={`btn btn-ghost btn-sm ${pathname === "/campaigns" ? "text-primary" : ""}`}
          >
            Explore Campaigns
          </Link>
          {user ? (
            <>
              <Link href={DASHBOARD_BY_ROLE[user.role] || "/"} className="btn btn-ghost btn-sm">
                <FiGrid className="mr-1" /> Dashboard
              </Link>
              <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary">
                <FiZap /> {user.credits}
                <span className="font-normal text-body">credits</span>
              </span>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm">
                Login
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            className="btn btn-ghost btn-square btn-sm"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm hidden sm:inline-flex"
          >
            <FiGithub className="mr-1" /> Join as Developer
          </a>
          {user && (
            <button onClick={logout} className="btn btn-ghost btn-sm hidden sm:inline-flex">
              <FiLogOut className="mr-1" /> Logout
            </button>
          )}
          <button
            className="btn btn-ghost btn-square btn-sm md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-base-300 bg-base-100 md:hidden">
          <nav className="container-page flex flex-col gap-1 py-3">
            <Link
              href="/campaigns"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-body hover:bg-base-200 hover:text-ink"
            >
              Explore Campaigns
            </Link>
            {user ? (
              <>
                <Link
                  href={DASHBOARD_BY_ROLE[user.role] || "/"}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-body hover:bg-base-200 hover:text-ink"
                >
                  Dashboard
                </Link>
                <span className="inline-flex w-fit items-center gap-1 rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-semibold text-secondary">
                  <FiZap /> {user.credits}
                  <span className="font-normal text-body">credits</span>
                </span>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                  className="rounded-lg px-3 py-2 text-left text-sm font-medium text-body hover:bg-base-200 hover:text-ink"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-body hover:bg-base-200 hover:text-ink"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-primary hover:bg-base-200"
                >
                  Register
                </Link>
              </>
            )}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg px-3 py-2 text-sm font-medium text-body hover:bg-base-200 hover:text-ink"
            >
              Join as Developer
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
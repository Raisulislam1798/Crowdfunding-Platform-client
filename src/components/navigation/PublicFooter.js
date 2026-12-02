"use client";

import Link from "next/link";
import { FiLinkedin, FiFacebook, FiGithub } from "react-icons/fi";
import { useAuth } from "@/components/providers/AuthProvider";

const DASHBOARD_BY_ROLE = {
  supporter: "/supporter/dashboard",
  creator: "/creator/dashboard",
  admin: "/admin/dashboard",
};

export default function PublicFooter() {
  const { user } = useAuth();

  return (
    <footer className="border-t border-base-300 bg-base-100">
      <div className="container-page flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-primary-content font-bold">
            F
          </span>
          <div>
            <p className="font-bold text-ink">FundPulse</p>
            <p className="text-xs text-body">Trust-first crowdfunding for verified impact.</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="btn btn-ghost btn-circle btn-sm"
          >
            <FiLinkedin />
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="btn btn-ghost btn-circle btn-sm"
          >
            <FiFacebook />
          </a>
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="btn btn-ghost btn-circle btn-sm"
          >
            <FiGithub />
          </a>
        </div>
        <nav className="flex gap-4 text-sm text-body">
          <Link href="/campaigns" className="hover:text-primary">
            Explore
          </Link>
          {user ? (
            <Link
              href={DASHBOARD_BY_ROLE[user.role] || "/"}
              className="hover:text-primary"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="hover:text-primary">
                Login
              </Link>
              <Link href="/register" className="hover:text-primary">
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
      <div className="border-t border-base-300 py-4 text-center text-xs text-body">
        © {new Date().getFullYear()} FundPulse. All rights reserved.
      </div>
    </footer>
  );
}
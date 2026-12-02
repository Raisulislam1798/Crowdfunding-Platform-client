"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiUsers,
  FiTarget,
  FiDollarSign,
  FiFlag,
} from "react-icons/fi";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: FiGrid },
  { href: "/admin/users", label: "Manage Users", icon: FiUsers },
  { href: "/admin/campaigns", label: "Manage Campaigns", icon: FiTarget },
  { href: "/admin/withdrawals", label: "Withdrawal Requests", icon: FiDollarSign },
  { href: "/admin/reports", label: "Reports", icon: FiFlag },
];

export default function AdminSidebar({ onNavigate }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1 p-3">
      {LINKS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
              active
                ? "bg-primary text-primary-content"
                : "text-body hover:bg-base-200 hover:text-ink"
            }`}
          >
            <Icon />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
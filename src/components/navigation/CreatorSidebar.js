"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiPlusSquare,
  FiLayers,
  FiDollarSign,
  FiClock,
} from "react-icons/fi";

const LINKS = [
  { href: "/creator/dashboard", label: "Dashboard", icon: FiGrid },
  { href: "/creator/add-campaign", label: "Add Campaign", icon: FiPlusSquare },
  { href: "/creator/my-campaigns", label: "My Campaigns", icon: FiLayers },
  { href: "/creator/withdrawals", label: "Withdrawals", icon: FiDollarSign },
  { href: "/creator/payment-history", label: "Payment History", icon: FiClock },
];

export default function CreatorSidebar({ onNavigate }) {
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
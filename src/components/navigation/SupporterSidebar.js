"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiGrid,
  FiCompass,
  FiCreditCard,
  FiShoppingCart,
  FiClock,
} from "react-icons/fi";

const LINKS = [
  { href: "/supporter/dashboard", label: "Dashboard", icon: FiGrid },
  { href: "/supporter/explore", label: "Explore", icon: FiCompass },
  { href: "/supporter/contributions", label: "My Contributions", icon: FiCreditCard },
  { href: "/supporter/purchase-credit", label: "Purchase Credit", icon: FiShoppingCart },
  { href: "/supporter/payment-history", label: "Payment History", icon: FiClock },
];

export default function SupporterSidebar({ onNavigate }) {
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
"use client";

import { useEffect, useState } from "react";
import { FiUsers, FiUserCheck, FiCreditCard, FiDollarSign } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;
    apiFetch("/api/admin/stats")
      .then((d) => active && d?.ok && setStats(d.stats))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const cards = [
    { label: "Supporters", value: stats?.supporters, icon: FiUsers },
    { label: "Creators", value: stats?.creators, icon: FiUserCheck },
    { label: "Total Credits", value: stats?.totalCredits, icon: FiCreditCard },
    { label: "Payments Processed", value: stats?.paymentsProcessed, icon: FiDollarSign },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Admin Dashboard</h1>
      <p className="mb-6 text-body">Platform-wide health and totals.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="card border border-base-300 bg-base-100 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-body">{label}</p>
              <Icon className="text-primary" />
            </div>
            <p className="mt-2 text-3xl font-bold text-ink">
              {value === undefined ? <span className="skeleton block h-8 w-12" /> : value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
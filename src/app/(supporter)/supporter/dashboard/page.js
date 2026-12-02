"use client";

import { useEffect, useState } from "react";
import { FiCreditCard, FiClock, FiTrendingUp } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function SupporterDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/supporter/dashboard")
      .then((d) => active && d?.ok && setData(d))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const stats = data?.stats;

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Supporter Dashboard</h1>
      <p className="mb-6 text-body">Your contribution activity and impact at a glance.</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Contributions", value: stats?.totalContributions, icon: FiCreditCard },
          { label: "Pending Review", value: stats?.pendingContributions, icon: FiClock },
          { label: "Credits Contributed", value: stats?.totalContributedCredits, icon: FiTrendingUp },
        ].map(({ label, value, icon: Icon }) => (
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

      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          <h2 className="text-lg font-semibold text-ink">Approved Contributions</h2>
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Campaign</th>
                    <th>Credits</th>
                    <th>Creator</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.approved || []).length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-body">
                        No approved contributions yet.
                      </td>
                    </tr>
                  ) : (
                    data.approved.map((c) => (
                      <tr key={c._id}>
                        <td className="font-medium text-ink">{c.campaign_title}</td>
                        <td>{c.Contribution_amount}</td>
                        <td>{c.creator_name}</td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
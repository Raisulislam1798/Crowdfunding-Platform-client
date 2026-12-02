"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function CreatorPaymentHistoryPage() {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/creator/withdrawals")
      .then((d) => active && d?.ok && setWithdrawals(d.withdrawals || []))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Payment History</h1>
      <p className="mb-6 text-body">Your withdrawal requests and their status.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Credits</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Account</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawals.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-body">
                        No withdrawals yet.
                      </td>
                    </tr>
                  ) : (
                    withdrawals.map((w) => (
                      <tr key={w._id}>
                        <td>{w.withdrawal_credit}</td>
                        <td>${w.withdrawal_amount}</td>
                        <td>{w.payment_system}</td>
                        <td>{w.account_number}</td>
                        <td>{new Date(w.withdraw_date).toLocaleDateString()}</td>
                        <td>
                          <StatusBadge status={w.status} />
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
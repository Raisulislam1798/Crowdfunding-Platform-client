"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function SupporterPaymentHistoryPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/supporter/payments")
      .then((d) => active && d?.ok && setPayments(d.payments || []))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Payment History</h1>
      <p className="mb-6 text-body">Your credit purchase transactions.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Transaction</th>
                    <th>Credits</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-body">
                        No payments yet.
                      </td>
                    </tr>
                  ) : (
                    payments.map((p) => (
                      <tr key={p._id}>
                        <td className="font-mono text-xs text-ink">{p.transaction_id}</td>
                        <td>{p.credits_purchased}</td>
                        <td>${p.amount_usd}</td>
                        <td>{p.payment_method}</td>
                        <td>{new Date(p.createdAt).toLocaleDateString()}</td>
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
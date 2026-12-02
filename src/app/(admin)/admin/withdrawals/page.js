"use client";

import { useEffect, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function AdminWithdrawalsPage() {
  const { pushToast } = useToast();
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);

  const load = () => {
    setLoading(true);
    apiFetch("/api/admin/withdrawals")
      .then((d) => d?.ok && setWithdrawals(d.withdrawals || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const approve = async (id) => {
    setBusy(id);
    try {
      await apiFetch(`/api/admin/withdrawals/${id}/approve`, { method: "PATCH" });
      pushToast("Withdrawal approved and credits deducted.", "success");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Withdrawal Requests</h1>
      <p className="mb-6 text-body">Pending creator withdrawal requests.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Creator</th>
                    <th>Credits</th>
                    <th>Amount</th>
                    <th>Method</th>
                    <th>Account</th>
                    <th>Status</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawals.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-body">
                        No pending withdrawal requests.
                      </td>
                    </tr>
                  ) : (
                    withdrawals.map((w) => (
                      <tr key={w._id}>
                        <td className="font-medium text-ink">{w.creator_name}</td>
                        <td>{w.withdrawal_credit}</td>
                        <td>${w.withdrawal_amount}</td>
                        <td>{w.payment_system}</td>
                        <td>{w.account_number}</td>
                        <td>
                          <StatusBadge status={w.status} />
                        </td>
                        <td className="text-right">
                          <button
                            className="btn btn-success btn-xs"
                            onClick={() => approve(w._id)}
                            disabled={busy === w._id}
                          >
                            <FiCheckCircle /> Payment Success
                          </button>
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
"use client";

import { useEffect, useState } from "react";
import { FiLayers, FiActivity, FiTrendingUp, FiEye } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { useAuth } from "@/components/providers/AuthProvider";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function CreatorDashboardPage() {
  const { pushToast } = useToast();
  const { refreshUser } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewing, setViewing] = useState(null);

  const load = () => {
    setLoading(true);
    Promise.all([
      apiFetch("/api/creator/campaigns"),
      apiFetch("/api/creator/pending-contributions"),
    ])
      .then(([c, p]) => {
        setCampaigns(c.campaigns || []);
        setPending(p.contributions || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (id, action) => {
    try {
      await apiFetch(`/api/contributions/${id}/${action}`, { method: "PATCH" });
      // Approval changes the creator's raised/credit balance — sync the session
      // user immediately so the topbar credit badge updates with no reload.
      if (action === "approve") await refreshUser();
      pushToast(`Contribution ${action === "approve" ? "approved" : "rejected"}.`, "success");
      setViewing(null);
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  const now = new Date();
  const active = campaigns.filter(
    (c) => c.status === "approved" && new Date(c.deadline) > now
  ).length;
  const totalRaised = campaigns.reduce((s, c) => s + (c.amount_raised || 0), 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Creator Dashboard</h1>
      <p className="mb-6 text-body">Review contributions and track your campaigns.</p>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total Campaigns", value: campaigns.length, icon: FiLayers },
          { label: "Active Campaigns", value: active, icon: FiActivity },
          { label: "Total Raised (credits)", value: totalRaised, icon: FiTrendingUp },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="card border border-base-300 bg-base-100 p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-body">{label}</p>
              <Icon className="text-primary" />
            </div>
            <p className="mt-2 text-3xl font-bold text-ink">
              {loading ? <span className="skeleton block h-8 w-12" /> : value}
            </p>
          </div>
        ))}
      </div>

      <div className="card mt-6 border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          <h2 className="text-lg font-semibold text-ink">Contributions To Review</h2>
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Supporter</th>
                    <th>Campaign</th>
                    <th>Credits</th>
                    <th>Status</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pending.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-body">
                        No pending contributions to review.
                      </td>
                    </tr>
                  ) : (
                    pending.map((c) => (
                      <tr key={c._id}>
                        <td className="font-medium text-ink">{c.Supporter_name}</td>
                        <td>{c.campaign_title}</td>
                        <td>{c.Contribution_amount}</td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                        <td>
                          <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                            <button
                              className="btn btn-ghost btn-xs"
                              onClick={() => setViewing(c)}
                            >
                              <FiEye /> View
                            </button>
                            <button
                              className="btn btn-success btn-xs"
                              onClick={() => act(c._id, "approve")}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-error btn-xs"
                              onClick={() => act(c._id, "reject")}
                            >
                              Reject
                            </button>
                          </div>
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

      {viewing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Contribution Details</h3>
            <dl className="mt-3 space-y-1 text-sm text-body">
              <div className="flex justify-between">
                <dt>Supporter</dt>
                <dd className="font-medium text-ink">{viewing.Supporter_name}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Campaign</dt>
                <dd className="font-medium text-ink">{viewing.campaign_title}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Credits</dt>
                <dd className="font-medium text-ink">{viewing.Contribution_amount}</dd>
              </div>
            </dl>
            {viewing.message && (
              <p className="mt-3 rounded-lg bg-base-200 p-3 text-sm text-body">
                “{viewing.message}”
              </p>
            )}
            <div className="mt-4 flex flex-wrap justify-end gap-1 sm:gap-2">
              <button className="btn btn-ghost btn-sm" onClick={() => setViewing(null)}>
                Close
              </button>
              <button
                className="btn btn-success btn-sm"
                onClick={() => act(viewing._id, "approve")}
              >
                Approve
              </button>
              <button
                className="btn btn-error btn-sm"
                onClick={() => act(viewing._id, "reject")}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { FiCheck, FiX, FiTrash2 } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function AdminCampaignsPage() {
  const { pushToast } = useToast();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    setLoading(true);
    apiFetch("/api/admin/campaigns")
      .then((d) => d?.ok && setCampaigns(d.campaigns || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const act = async (id, action) => {
    try {
      await apiFetch(`/api/admin/campaigns/${id}/${action}`, { method: "PATCH" });
      pushToast(`Campaign ${action === "approve" ? "approved" : "rejected"}.`, "success");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  const confirmDelete = async () => {
    try {
      const res = await apiFetch(`/api/admin/campaigns/${deleting._id}`, { method: "DELETE" });
      pushToast(`Campaign deleted. ${res.refunded} contribution(s) refunded.`, "success");
      setDeleting(null);
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Manage Campaigns</h1>
      <p className="mb-6 text-body">Approve or reject pending campaigns, or delete any.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : campaigns.length === 0 ? (
            <p className="text-body">No campaigns found.</p>
          ) : (
            <>
              {/* Mobile (< md): structured cards — all details & actions visible */}
              <div className="space-y-3 md:hidden">
                {campaigns.map((c) => (
                  <div
                    key={c._id}
                    className="min-w-0 max-w-full rounded-lg border border-base-300 bg-base-100 p-4"
                  >
                    <p className="break-words text-base font-semibold text-ink">
                      {c.campaign_title}
                    </p>

                    <dl className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="shrink-0 text-body">Creator</dt>
                        <dd className="min-w-0 break-words text-right font-medium text-ink">
                          {c.creator_name}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="shrink-0 text-body">Goal</dt>
                        <dd className="min-w-0 break-words text-right font-medium text-ink">
                          {c.funding_goal}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="shrink-0 text-body">Raised</dt>
                        <dd className="min-w-0 break-words text-right font-medium text-ink">
                          {c.amount_raised}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="shrink-0 text-body">Status</dt>
                        <dd className="flex shrink-0 justify-end">
                          <StatusBadge status={c.status} />
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {c.status === "pending" && (
                        <>
                          <button
                            className="btn btn-success btn-xs"
                            onClick={() => act(c._id, "approve")}
                          >
                            <FiCheck /> Approve
                          </button>
                          <button
                            className="btn btn-warning btn-xs"
                            onClick={() => act(c._id, "reject")}
                          >
                            <FiX /> Reject
                          </button>
                        </>
                      )}
                      <button
                        className="btn btn-error btn-xs"
                        onClick={() => setDeleting(c)}
                      >
                        <FiTrash2 /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop (md+): full table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="table w-full">
                  <thead>
                    <tr className="text-body">
                      <th>Title</th>
                      <th>Creator</th>
                      <th>Goal</th>
                      <th>Raised</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((c) => (
                      <tr key={c._id}>
                        <td className="font-medium text-ink">{c.campaign_title}</td>
                        <td>{c.creator_name}</td>
                        <td>{c.funding_goal}</td>
                        <td>{c.amount_raised}</td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                        <td>
                          <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                            {c.status === "pending" && (
                              <>
                                <button
                                  className="btn btn-success btn-xs"
                                  onClick={() => act(c._id, "approve")}
                                >
                                  <FiCheck /> Approve
                                </button>
                                <button
                                  className="btn btn-warning btn-xs"
                                  onClick={() => act(c._id, "reject")}
                                >
                                  <FiX /> Reject
                                </button>
                              </>
                            )}
                            <button
                              className="btn btn-error btn-xs"
                              onClick={() => setDeleting(c)}
                            >
                              <FiTrash2 /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>

      {deleting && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md min-w-0 rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Delete Campaign</h3>
            <p className="mt-2 text-sm text-body">
              Delete <span className="font-medium text-ink">{deleting.campaign_title}</span>?
              All approved and pending contributions will be refunded.
            </p>
            <div className="mt-4 flex flex-wrap justify-end gap-1 sm:gap-2">
              <button className="btn btn-ghost btn-sm" onClick={() => setDeleting(null)}>
                Cancel
              </button>
              <button className="btn btn-error btn-sm" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
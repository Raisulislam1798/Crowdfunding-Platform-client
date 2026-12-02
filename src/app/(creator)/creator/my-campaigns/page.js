"use client";

import { useEffect, useState } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function MyCampaignsPage() {
  const { pushToast } = useToast();
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const load = () => {
    setLoading(true);
    apiFetch("/api/creator/campaigns")
      .then((d) => d?.ok && setCampaigns(d.campaigns || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const saveEdit = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/api/campaigns/${editing._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          campaign_title: editing.campaign_title,
          campaign_story: editing.campaign_story,
          reward_info: editing.reward_info,
        }),
      });
      pushToast("Campaign updated.", "success");
      setEditing(null);
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  const confirmDelete = async () => {
    try {
      const res = await apiFetch(`/api/campaigns/${deleting._id}`, { method: "DELETE" });
      pushToast(`Campaign deleted. ${res.refunded} contribution(s) refunded.`, "success");
      setDeleting(null);
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">My Campaigns</h1>
      <p className="mb-6 text-body">Sorted by deadline (latest first).</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : campaigns.length === 0 ? (
            <p className="text-body">No campaigns yet.</p>
          ) : (
            <>
              {/* Mobile (< md): stacked cards — every field stays visible */}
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
                        <dt className="shrink-0 text-body">Deadline</dt>
                        <dd className="min-w-0 break-words text-right font-medium text-ink">
                          {new Date(c.deadline).toLocaleDateString()}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <dt className="shrink-0 text-body">Status</dt>
                        <dd className="flex shrink-0 justify-end">
                          <StatusBadge status={c.status} />
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex items-center justify-between gap-2">
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => setEditing(c)}
                      >
                        <FiEdit2 /> Update
                      </button>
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

              {/* Desktop (md+): full table with all columns */}
              <div className="hidden overflow-x-auto md:block">
                <table className="table w-full">
                  <thead>
                    <tr className="text-body">
                      <th>Title</th>
                      <th>Goal</th>
                      <th>Raised</th>
                      <th>Deadline</th>
                      <th>Status</th>
                      <th className="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {campaigns.map((c) => (
                      <tr key={c._id}>
                        <td className="font-medium text-ink">{c.campaign_title}</td>
                        <td>{c.funding_goal}</td>
                        <td>{c.amount_raised}</td>
                        <td>{new Date(c.deadline).toLocaleDateString()}</td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                        <td>
                          <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                            <button
                              className="btn btn-ghost btn-xs"
                              onClick={() => setEditing(c)}
                            >
                              <FiEdit2 /> Update
                            </button>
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

      {editing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-lg min-w-0 rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Update Campaign</h3>
            <form onSubmit={saveEdit} className="mt-3 w-full max-w-full min-w-0 space-y-3">
              <div className="w-full max-w-full min-w-0">
                <label className="label-text mb-1 block w-full max-w-full min-w-0 break-words text-sm font-medium text-ink">
                  Title
                </label>
                <input
                  className="input input-bordered w-full max-w-full min-w-0"
                  value={editing.campaign_title}
                  onChange={(e) =>
                    setEditing({ ...editing, campaign_title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="w-full max-w-full min-w-0">
                <label className="label-text mb-1 block w-full max-w-full min-w-0 break-words text-sm font-medium text-ink">
                  Story
                </label>
                <textarea
                  className="textarea textarea-bordered w-full max-w-full min-w-0"
                  rows={5}
                  value={editing.campaign_story}
                  onChange={(e) =>
                    setEditing({ ...editing, campaign_story: e.target.value })
                  }
                  required
                />
              </div>
              <div className="w-full max-w-full min-w-0">
                <label className="label-text mb-1 block w-full max-w-full min-w-0 break-words text-sm font-medium text-ink">
                  Reward Info
                </label>
                <textarea
                  className="textarea textarea-bordered w-full max-w-full min-w-0"
                  rows={3}
                  value={editing.reward_info || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, reward_info: e.target.value })
                  }
                />
              </div>
              <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md min-w-0 rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Delete Campaign</h3>
            <p className="mt-2 text-sm text-body">
              Deleting <span className="font-medium text-ink">{deleting.campaign_title}</span>{" "}
              will refund credits to all supporters who contributed (approved and pending).
              This cannot be undone.
            </p>
            <div className="mt-4 flex flex-wrap justify-end gap-1 sm:gap-2">
              <button
                className="btn btn-ghost btn-sm"
                onClick={() => setDeleting(null)}
              >
                Cancel
              </button>
              <button className="btn btn-error btn-sm" onClick={confirmDelete}>
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
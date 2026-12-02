"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { FiFlag, FiTarget } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";
import StatusBadge from "@/components/shared/StatusBadge";

export default function CampaignDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reason, setReason] = useState("");

  useEffect(() => {
    let active = true;
    apiFetch(`/api/campaigns/${id}`)
      .then((data) => active && data?.ok && setCampaign(data.campaign))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  const contribute = async (e) => {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    if (user.role !== "supporter") {
      pushToast("Only supporters can contribute.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch("/api/contributions", {
        method: "POST",
        body: JSON.stringify({
          campaign_id: campaign._id,
          Contribution_amount: Number(amount),
          message,
        }),
      });
      // Instantly refresh the global user context so the navbar credit badge
      // and the "Your credits" readout update without a page reload.
      await refreshUser();
      pushToast("Contribution submitted. It is pending creator review.", "success");
      setAmount("");
      setMessage("");
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const submitReport = async (e) => {
    e.preventDefault();
    try {
      await apiFetch("/api/reports", {
        method: "POST",
        body: JSON.stringify({ campaign_id: campaign._id, reason }),
      });
      pushToast("Report submitted to admins.", "success");
      setReportOpen(false);
      setReason("");
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  if (loading)
    return (
      <div className="container-page py-10">
        <div className="skeleton h-64 w-full" />
      </div>
    );
  if (!campaign)
    return <div className="container-page py-10 text-body">Campaign not found.</div>;

  const raised = campaign.amount_raised || 0;
  const goal = campaign.funding_goal || 1;
  const pct = Math.min(100, Math.round((raised / goal) * 100));

  return (
    <div className="container-page py-10">
      <Link href="/campaigns" className="text-sm text-primary hover:underline">
        ← Back to campaigns
      </Link>

      <div className="mt-4 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-base-300 bg-base-200">
            {campaign.campaign_image_url ? (
              <img
                src={campaign.campaign_image_url}
                alt={campaign.campaign_title}
                className="h-72 w-full object-cover sm:h-96"
              />
            ) : (
              <div className="flex h-72 items-center justify-center text-base-content/40 sm:h-96">
                <FiTarget size={48} />
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3">
            <StatusBadge status={campaign.status} />
            <span className="badge badge-ghost badge-sm">{campaign.category}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-ink">{campaign.campaign_title}</h1>
          <p className="mt-1 text-body">
            by <span className="font-medium text-ink">{campaign.creator_name}</span>
          </p>

          <h2 className="mt-8 text-xl font-semibold text-ink">Story</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-body">
            {campaign.campaign_story}
          </p>

          {campaign.reward_info && (
            <>
              <h2 className="mt-8 text-xl font-semibold text-ink">Rewards</h2>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-body">
                {campaign.reward_info}
              </p>
            </>
          )}
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-24 card border border-base-300 bg-base-100 p-6 shadow-sm">
            <p className="text-sm text-body">Raised</p>
            <p className="text-3xl font-bold text-primary">{raised} credits</p>
            <p className="text-sm text-body">of {goal} goal</p>
            <progress className="progress progress-primary mt-2 w-full" value={raised} max={goal} />
            <p className="mt-1 text-right text-xs text-body">{pct}%</p>

            <div className="mt-4 space-y-1 text-sm text-body">
              <p>
                Minimum contribution:{" "}
                <span className="font-semibold text-ink">
                  {campaign.minimum_Contribution} credits
                </span>
              </p>
              <p>
                Deadline:{" "}
                <span className="font-semibold text-ink">
                  {new Date(campaign.deadline).toLocaleDateString()}
                </span>
              </p>
              {user && (
                <p>
                  Your credits:{" "}
                  <span className="font-semibold text-ink">{user.credits}</span>
                </p>
              )}
            </div>

            <form onSubmit={contribute} className="mt-5 space-y-3">
              <div>
                <label className="label-text mb-1 block text-sm font-medium text-ink">
                  Contribution (credits)
                </label>
                <input
                  type="number"
                  min={campaign.minimum_Contribution}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="input input-bordered w-full"
                  placeholder={`Min ${campaign.minimum_Contribution}`}
                  required
                />
              </div>
              <div>
                <label className="label-text mb-1 block text-sm font-medium text-ink">
                  Message (optional)
                </label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="textarea textarea-bordered w-full"
                  rows={3}
                  placeholder="Why does this project matter to you?"
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={submitting}
              >
                {submitting ? "Submitting…" : user ? "Contribute" : "Login to contribute"}
              </button>
            </form>

            <button
              onClick={() => setReportOpen(true)}
              className="btn btn-ghost btn-sm mt-3 w-full text-rose-600"
            >
              <FiFlag className="mr-1" /> Report Campaign
            </button>
          </div>
        </aside>
      </div>

      {reportOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Report Campaign</h3>
            <p className="mb-3 text-sm text-body">
              Tell admins why this campaign should be reviewed.
            </p>
            <form onSubmit={submitReport} className="space-y-3">
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="textarea textarea-bordered w-full"
                rows={4}
                placeholder="Describe the issue"
                required
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setReportOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-error btn-sm">
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
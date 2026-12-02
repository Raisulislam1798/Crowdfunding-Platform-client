"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import CampaignCard from "@/components/shared/CampaignCard";
import { CardSkeletonGrid } from "@/components/shared/SkeletonLoaders";

export default function SupporterExplorePage() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/campaigns?sort=raised")
      .then((data) => active && data?.ok && setCampaigns(data.campaigns || []))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Explore Campaigns</h1>
      <p className="mb-6 text-body">Back verified, active projects with your credits.</p>
      {loading ? (
        <CardSkeletonGrid count={6} />
      ) : campaigns.length === 0 ? (
        <p className="text-body">No active campaigns yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      )}
    </div>
  );
}
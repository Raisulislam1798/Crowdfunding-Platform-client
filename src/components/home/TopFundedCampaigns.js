"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import CampaignCard from "@/components/shared/CampaignCard";
import { CardSkeletonGrid } from "@/components/shared/SkeletonLoaders";

export default function TopFundedCampaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/campaigns/top")
      .then((data) => active && data?.ok && setCampaigns(data.campaigns || []))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="container-page py-12">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold text-ink">Top Funded Campaigns</h2>
          <p className="text-body">
            The most-backed verified projects raising credits right now.
          </p>
        </div>
        <Link href="/campaigns" className="btn btn-ghost btn-sm text-primary">
          View all
        </Link>
      </div>
      {loading ? (
        <CardSkeletonGrid count={6} />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      )}
    </section>
  );
}
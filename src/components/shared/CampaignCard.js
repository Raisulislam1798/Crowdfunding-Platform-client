"use client";

import Link from "next/link";
import { FiTarget } from "react-icons/fi";

export default function CampaignCard({ campaign }) {
  const raised = campaign.amount_raised || 0;
  const goal = campaign.funding_goal || 1;
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  const deadline = campaign.deadline
    ? new Date(campaign.deadline).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "";

  return (
    <div className="card group bg-base-100 border border-base-300 shadow-sm transition hover:shadow-md hover:border-primary/40">
      <figure className="relative h-40 overflow-hidden rounded-t-xl bg-base-200">
        {campaign.campaign_image_url ? (
          <img
            src={campaign.campaign_image_url}
            alt={campaign.campaign_title}
            onError={(e) => {
              if (!e.currentTarget.src.endsWith("/campaign.svg"))
                e.currentTarget.src = "/campaign.svg";
            }}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-base-content/40">
            <FiTarget size={32} />
          </div>
        )}
        <span className="absolute left-3 top-3 badge badge-secondary badge-sm">
          {campaign.category}
        </span>
      </figure>
      <div className="card-body p-5">
        <h3 className="card-title text-base leading-snug text-ink">
          <Link href={`/campaigns/${campaign._id}`} className="hover:text-primary">
            {campaign.campaign_title}
          </Link>
        </h3>
        <p className="text-sm text-body">by {campaign.creator_name}</p>
        <div>
          <div className="mb-1 flex justify-between text-xs text-body">
            <span className="font-semibold text-primary">{raised} credits raised</span>
            <span>Goal {goal}</span>
          </div>
          <progress
            className="progress progress-primary w-full"
            value={raised}
            max={goal}
          />
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-xs text-body">Ends {deadline}</span>
          <Link
            href={`/campaigns/${campaign._id}`}
            className="btn btn-primary btn-sm"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
}
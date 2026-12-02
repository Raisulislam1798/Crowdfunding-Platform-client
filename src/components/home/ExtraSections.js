"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FiShoppingCart,
  FiTarget,
  FiTrendingUp,
  FiZap,
  FiHeart,
  FiBookOpen,
  FiFeather,
  FiSun,
  FiHome,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";

const STEPS = [
  {
    icon: FiShoppingCart,
    title: "Buy Credits",
    text: "Top up with a credit package. Supporters buy at 10 credits = $1, so every dollar is easy to reason about.",
  },
  {
    icon: FiTarget,
    title: "Back Verified Projects",
    text: "Browse approved campaigns, read the full story, and pledge credits to the milestones you believe in.",
  },
  {
    icon: FiTrendingUp,
    title: "Track Milestones",
    text: "Creators are reviewed by admins and post progress. Follow every campaign from pledge to impact.",
  },
];

const CATEGORIES = [
  { icon: FiZap, label: "Clean Technology", color: "text-amber-600" },
  { icon: FiHeart, label: "Community Health", color: "text-rose-500" },
  { icon: FiBookOpen, label: "Education & Literacy", color: "text-primary" },
  { icon: FiFeather, label: "Creative Arts", color: "text-purple-500" },
  { icon: FiSun, label: "Local Agriculture", color: "text-emerald-600" },
  { icon: FiHome, label: "Civic Innovation", color: "text-sky-600" },
];

export default function ExtraSections() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;
    apiFetch("/api/stats")
      .then((data) => active && data?.ok && setStats(data.stats))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* How It Works */}
      <section className="container-page py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-ink">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className="card bg-base-100 border border-base-300 p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={22} />
                </span>
                <span className="text-3xl font-bold text-base-300">0{i + 1}</span>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-ink">{title}</h3>
              <p className="text-sm text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explore by Category */}
      <section className="bg-base-200/60 py-12">
        <div className="container-page">
          <h2 className="mb-8 text-center text-2xl font-bold text-ink">
            Explore by Category
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CATEGORIES.map(({ icon: Icon, label, color }) => (
              <Link
                key={label}
                href="/campaigns"
                className="card bg-base-100 border border-base-300 p-5 text-center shadow-sm transition hover:border-primary/40 hover:shadow-md"
              >
                <Icon size={26} className={`mx-auto mb-2 ${color}`} />
                <span className="text-sm font-medium text-ink">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Impact in Numbers */}
      <section className="container-page py-12">
        <h2 className="mb-8 text-center text-2xl font-bold text-ink">
          Platform Impact in Numbers
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Credits Funded", value: stats?.totalCreditsFunded },
            { label: "Projects Launched", value: stats?.projectsLaunched },
            { label: "Verified Creators", value: stats?.verifiedCreators },
            { label: "Payments Processed", value: stats?.paymentsProcessed },
          ].map((s) => (
            <div
              key={s.label}
              className="card bg-base-100 border border-base-300 p-6 text-center shadow-sm"
            >
              <p className="text-3xl font-bold text-primary">
                {s.value === undefined ? (
                  <span className="skeleton mx-auto block h-8 w-16" />
                ) : (
                  s.value.toLocaleString()
                )}
              </p>
              <p className="mt-1 text-sm text-body">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
"use client";

import { useState } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useAuth } from "@/components/providers/AuthProvider";
import { useToast } from "@/components/providers/ToastProvider";

const PACKAGES = [
  { credits: 100, amount: 10, tag: "Starter" },
  { credits: 300, amount: 25, tag: "Popular" },
  { credits: 800, amount: 60, tag: "Best Value" },
  { credits: 1500, amount: 110, tag: "Bulk" },
];

const PENDING_KEY = "pending_credits";

export default function PurchaseCreditPage() {
  const { pushToast } = useToast();
  const { refreshUser } = useAuth();
  const [busy, setBusy] = useState(null);

  const buy = async (pkg) => {
    setBusy(pkg.credits);
    try {
      const created = await apiFetch("/api/payments/create", {
        method: "POST",
        body: JSON.stringify({ credits: pkg.credits }),
      });

      if (created.simulated) {
        // Simulated (no Stripe key): credit immediately.
        await apiFetch("/api/payments/complete", {
          method: "POST",
          body: JSON.stringify({ credits: pkg.credits }),
        });
        await refreshUser();
        pushToast(`${pkg.credits} credits added to your account.`, "success");
      } else if (created.url) {
        // Real Stripe Checkout: remember the package, credit on return.
        if (typeof window !== "undefined") {
          window.localStorage.setItem(PENDING_KEY, String(pkg.credits));
        }
        window.location.href = created.url;
        return;
      } else {
        throw new Error("Could not start the purchase.");
      }
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Purchase Credits</h1>
      <p className="mb-6 text-body">
        Supporters buy at 10 credits = $1. Pick a package to top up instantly.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PACKAGES.map((p) => (
          <div
            key={p.credits}
            className="card border border-base-300 bg-base-100 p-6 shadow-sm transition hover:border-primary/40 hover:shadow-md"
          >
            <span className="badge badge-secondary badge-sm mb-3">{p.tag}</span>
            <p className="text-3xl font-bold text-ink">{p.credits}</p>
            <p className="text-body">credits</p>
            <p className="mt-3 text-xl font-semibold text-primary">${p.amount}</p>
            <button
              className="btn btn-primary mt-4 w-full gap-2"
              onClick={() => buy(p)}
              disabled={busy === p.credits}
            >
              <FiShoppingCart />
              {busy === p.credits ? "Processing…" : "Buy Now"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
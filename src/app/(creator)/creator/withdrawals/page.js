"use client";

import { useEffect, useState } from "react";
import { FiDollarSign } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";

const METHODS = ["Stripe", "Bkash", "Rocket", "Nagad"];

export default function CreatorWithdrawalsPage() {
  const { pushToast } = useToast();
  const [info, setInfo] = useState(null);
  const [credits, setCredits] = useState("");
  const [method, setMethod] = useState("Stripe");
  const [account, setAccount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    apiFetch("/api/creator/withdrawable")
      .then((d) => d?.ok && setInfo(d))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const amount = credits ? Number(credits) / 20 : 0;
  const insufficient = info ? !info.canWithdraw : true;
  const num = Number(credits);
  const belowMin = credits !== "" && num < 200;
  const overBalance = !!info && credits !== "" && num > info.withdrawable_credit;
  const invalid = insufficient || belowMin || overBalance;
  let warning = "";
  if (insufficient) warning = "Insufficient credit";
  else if (belowMin) warning = "Minimum withdrawal is 200 credits";
  else if (overBalance)
    warning = `Exceeds available ${info.withdrawable_credit} credits`;

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch("/api/withdrawals", {
        method: "POST",
        body: JSON.stringify({
          withdrawal_credit: Number(credits),
          payment_system: method,
          account_number: account,
        }),
      });
      pushToast("Withdrawal request submitted.", "success");
      setCredits("");
      setAccount("");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Withdrawals</h1>
      <p className="mb-6 text-body">
        Convert raised credits to cash at 20 credits = $1 (minimum 200 credits / $10).
      </p>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card border border-base-300 bg-base-100 p-6 shadow-sm lg:col-span-1">
          <p className="text-sm text-body">            Available credits</p>
          <p className="text-3xl font-bold text-primary">
            {info ? info.withdrawable_credit : <span className="skeleton block h-8 w-16" />}
          </p>
          <p className="text-body">
            ≈ ${info ? info.withdrawable_amount.toFixed(2) : "0.00"}
          </p>
          {warning && (
            <p className="mt-3 text-sm font-medium text-rose-600">{warning}</p>
          )}
        </div>

        <form
          onSubmit={submit}
          className="card border border-base-300 bg-base-100 p-6 shadow-sm lg:col-span-2"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text mb-1 block text-sm font-medium text-ink">
                Credits To Withdraw
              </label>
              <input
                type="number"
                min="200"
                className="input input-bordered w-full"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label-text mb-1 block text-sm font-medium text-ink">
                Withdraw Amount ($)
              </label>
              <input
                className="input input-bordered w-full bg-base-200"
                value={amount ? amount.toFixed(2) : ""}
                readOnly
              />
            </div>
            <div>
              <label className="label-text mb-1 block text-sm font-medium text-ink">
                Payment System
              </label>
              <select
                className="select select-bordered w-full"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                {METHODS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text mb-1 block text-sm font-medium text-ink">
                Account Number
              </label>
              <input
                className="input input-bordered w-full"
                value={account}
                onChange={(e) => setAccount(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              className="btn btn-primary gap-2"
              disabled={invalid || submitting}
            >
              <FiDollarSign />
              {invalid ? warning : submitting ? "Submitting…" : "Withdraw"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
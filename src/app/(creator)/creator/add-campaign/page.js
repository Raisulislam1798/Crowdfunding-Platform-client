"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiUpload } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { uploadImage } from "@/lib/uploadImage";
import { useToast } from "@/components/providers/ToastProvider";

const CATEGORIES = [
  "Clean Technology",
  "Community Health",
  "Education & Literacy",
  "Creative Arts",
  "Local Agriculture",
  "Civic Innovation",
];

const empty = {
  campaign_title: "",
  campaign_story: "",
  category: "Clean Technology",
  funding_goal: "",
  minimum_Contribution: "",
  deadline: "",
  reward_info: "",
  campaign_image_url: "",
};

export default function AddCampaignPage() {
  const router = useRouter();
  const { pushToast } = useToast();
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let imageUrl = form.campaign_image_url;
      if (file) {
        setUploading(true);
        imageUrl = await uploadImage(file);
        setUploading(false);
      }
      await apiFetch("/api/campaigns", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          funding_goal: Number(form.funding_goal),
          minimum_Contribution: Number(form.minimum_Contribution),
          campaign_image_url: imageUrl,
        }),
      });
      pushToast("Campaign submitted for admin approval.", "success");
      router.push("/creator/my-campaigns");
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setSubmitting(false);
      setUploading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Add New Campaign</h1>
      <p className="mb-6 text-body">
        New campaigns start as <StatusPill /> and go live after admin approval.
      </p>

      <form
        onSubmit={submit}
        className="card border border-base-300 bg-base-100 p-6 shadow-sm"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Campaign Title
            </label>
            <input
              className="input input-bordered w-full"
              value={form.campaign_title}
              onChange={set("campaign_title")}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Campaign Story
            </label>
            <textarea
              className="textarea textarea-bordered w-full"
              rows={6}
              value={form.campaign_story}
              onChange={set("campaign_story")}
              required
            />
          </div>

          <div>
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Category
            </label>
            <select
              className="select select-bordered w-full"
              value={form.category}
              onChange={set("category")}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Funding Goal (credits)
            </label>
            <input
              type="number"
              min="1"
              className="input input-bordered w-full"
              value={form.funding_goal}
              onChange={set("funding_goal")}
              required
            />
          </div>

          <div>
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Minimum Contribution (credits)
            </label>
            <input
              type="number"
              min="1"
              className="input input-bordered w-full"
              value={form.minimum_Contribution}
              onChange={set("minimum_Contribution")}
              required
            />
          </div>

          <div>
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Deadline
            </label>
            <input
              type="date"
              className="input input-bordered w-full"
              value={form.deadline}
              onChange={set("deadline")}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Reward Info
            </label>
            <textarea
              className="textarea textarea-bordered w-full"
              rows={3}
              value={form.reward_info}
              onChange={set("reward_info")}
            />
          </div>

          <div className="md:col-span-2">
            <label className="label-text mb-1 block text-sm font-medium text-ink">
              Campaign Cover Image
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="btn btn-outline btn-sm cursor-pointer gap-2">
                <FiUpload /> Upload Image
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={onFile}
                />
              </label>
              <input
                className="input input-bordered flex-1"
                placeholder="or paste an image URL"
                value={form.campaign_image_url}
                onChange={set("campaign_image_url")}
              />
            </div>
            {preview && (
              <img
                src={preview}
                alt="preview"
                className="mt-3 h-32 w-48 rounded-lg object-cover border border-base-300"
              />
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting || uploading}
          >
            {uploading ? "Uploading image…" : submitting ? "Submitting…" : "Submit Campaign"}
          </button>
        </div>
      </form>
    </div>
  );
}

function StatusPill() {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
      pending
    </span>
  );
}
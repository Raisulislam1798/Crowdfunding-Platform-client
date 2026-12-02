"use client";

import { useEffect, useState } from "react";
import { FiSlash, FiTrash2 } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import StatusBadge from "@/components/shared/StatusBadge";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function AdminReportsPage() {
  const { pushToast } = useToast();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(null);

  const load = () => {
    setLoading(true);
    apiFetch("/api/admin/reports")
      .then((d) => d?.ok && setReports(d.reports || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const suspend = async (id) => {
    setBusy(id);
    try {
      await apiFetch(`/api/admin/reports/${id}/suspend`, { method: "PATCH" });
      pushToast("Campaign suspended.", "success");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(null);
    }
  };

  const remove = async (id) => {
    setBusy(id);
    try {
      await apiFetch(`/api/admin/reports/${id}`, { method: "DELETE" });
      pushToast("Reported campaign deleted.", "success");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Reported Campaigns</h1>
      <p className="mb-6 text-body">Suspend or delete campaigns flagged by supporters.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Campaign</th>
                    <th>Reporter</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reports.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-body">
                        No reports.
                      </td>
                    </tr>
                  ) : (
                    reports.map((r) => (
                      <tr key={r._id}>
                        <td className="font-medium text-ink">{r.campaign_title}</td>
                        <td>{r.reporter_name}</td>
                        <td className="max-w-xs">{r.reason}</td>
                        <td>
                          <StatusBadge status={r.status} />
                        </td>
                        <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div className="flex flex-wrap justify-end gap-1 sm:gap-2">
                            <button
                              className="btn btn-warning btn-xs"
                              onClick={() => suspend(r._id)}
                              disabled={busy === r._id || r.status === "resolved"}
                            >
                              <FiSlash /> Suspend
                            </button>
                            <button
                              className="btn btn-error btn-xs"
                              onClick={() => remove(r._id)}
                              disabled={busy === r._id}
                            >
                              <FiTrash2 /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import StatusBadge from "@/components/shared/StatusBadge";
import Pagination from "@/components/shared/Pagination";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function SupporterContributionsPage() {
  const [data, setData] = useState({ contributions: [], total: 0, page: 1, pageSize: 10 });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    let active = true;
    setLoading(true);
    apiFetch(`/api/supporter/contributions?page=${page}&pageSize=${pageSize}`)
      .then((d) => active && d?.ok && setData(d))
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [page]);

  const totalPages = Math.max(1, Math.ceil(data.total / pageSize));

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">My Contributions</h1>
      <p className="mb-6 text-body">All your pledges and their review status.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton rows={6} />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Campaign</th>
                    <th>Credits</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.contributions.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-body">
                        No contributions yet.
                      </td>
                    </tr>
                  ) : (
                    data.contributions.map((c) => (
                      <tr key={c._id}>
                        <td className="font-medium text-ink">{c.campaign_title}</td>
                        <td>{c.Contribution_amount}</td>
                        <td>{new Date(c.current_date).toLocaleDateString()}</td>
                        <td>
                          <StatusBadge status={c.status} />
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          <Pagination
            page={data.page}
            totalPages={totalPages}
            totalItems={data.total}
            pageSize={pageSize}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import { useToast } from "@/components/providers/ToastProvider";
import { TableSkeleton } from "@/components/shared/SkeletonLoaders";

export default function AdminUsersPage() {
  const { pushToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(null);

  const load = () => {
    setLoading(true);
    apiFetch("/api/admin/users")
      .then((d) => d?.ok && setUsers(d.users || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    try {
      await apiFetch(`/api/admin/users/${id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role }),
      });
      pushToast("Role updated.", "success");
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  const remove = async () => {
    try {
      await apiFetch(`/api/admin/users/${removing._id}`, { method: "DELETE" });
      pushToast("User removed.", "success");
      setRemoving(null);
      load();
    } catch (err) {
      pushToast(err.message, "error");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-ink">Manage Users</h1>
      <p className="mb-6 text-body">Update roles or remove users.</p>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body p-5">
          {loading ? (
            <TableSkeleton />
          ) : (
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="text-body">
                    <th>Name</th>
                    <th>Email</th>
                    <th>Photo</th>
                    <th>Role</th>
                    <th>Credits</th>
                    <th className="text-right">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td className="font-medium text-ink">{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        {u.photo_url ? (
                          <img src={u.photo_url} alt={u.name} className="h-8 w-8 rounded-full object-cover" />
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        <select
                          className="select select-bordered select-xs"
                          value={u.role}
                          onChange={(e) => changeRole(u._id, e.target.value)}
                        >
                          <option value="admin">Admin</option>
                          <option value="creator">Creator</option>
                          <option value="supporter">Supporter</option>
                        </select>
                      </td>
                      <td>{u.credits}</td>
                      <td className="text-right">
                        <button
                          className="btn btn-error btn-xs"
                          onClick={() => setRemoving(u)}
                        >
                          <FiTrash2 /> Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {removing && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-semibold text-ink">Remove User</h3>
            <p className="mt-2 text-sm text-body">
              Remove <span className="font-medium text-ink">{removing.name}</span> ({removing.email})?
              This cannot be undone.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <button className="btn btn-ghost btn-sm" onClick={() => setRemoving(null)}>
                Cancel
              </button>
              <button className="btn btn-error btn-sm" onClick={remove}>
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
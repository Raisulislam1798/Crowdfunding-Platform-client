"use client";

import { useEffect, useRef, useState } from "react";
import { FiBell } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

export default function NotificationPopup({ email, onClose }) {
  const ref = useRef(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiFetch("/api/notifications")
      .then((data) => {
        if (active && data?.ok) setItems(data.notifications || []);
      })
      .catch(() => {})
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [email]);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="absolute right-0 top-12 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-base-300 bg-base-100 shadow-lg"
    >
      <div className="flex items-center justify-between border-b border-base-300 px-4 py-3">
        <h3 className="font-semibold text-ink">Notifications</h3>
        <FiBell className="text-primary" />
      </div>
      <div className="max-h-80 overflow-y-auto">
        {loading ? (
          <div className="space-y-2 p-4">
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-5/6" />
            <div className="skeleton h-4 w-2/3" />
          </div>
        ) : items.length === 0 ? (
          <p className="p-4 text-sm text-body">No notifications yet.</p>
        ) : (
          <ul className="divide-y divide-base-300">
            {items.map((n) => (
              <li key={n._id} className="px-4 py-3 text-sm">
                <p className="text-ink">{n.message}</p>
                <p className="mt-1 text-xs text-body">
                  {new Date(n.time).toLocaleString()}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
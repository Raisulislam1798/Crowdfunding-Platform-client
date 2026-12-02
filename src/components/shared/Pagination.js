"use client";

import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({ page, totalPages, totalItems, pageSize, onPageChange }) {
  if (totalPages <= 1) {
    return (
      <div className="mt-4 text-sm text-body">
        {totalItems} result{totalItems === 1 ? "" : "s"}
      </div>
    );
  }
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  return (
    <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
      <span className="text-sm text-body">
        Showing {start}–{end} of {totalItems}
      </span>
      <div className="join">
        <button
          className="join-item btn btn-sm"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
        >
          <FiChevronLeft />
        </button>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            className={`join-item btn btn-sm ${page === i + 1 ? "btn-primary" : ""}`}
            onClick={() => onPageChange(i + 1)}
          >
            {i + 1}
          </button>
        ))}
        <button
          className="join-item btn btn-sm"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
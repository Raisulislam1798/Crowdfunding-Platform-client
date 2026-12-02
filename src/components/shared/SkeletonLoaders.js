export function CardSkeletonGrid({ count = 6 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="card bg-base-100 border border-base-300 shadow-sm">
          <div className="skeleton h-40 w-full rounded-t-xl" />
          <div className="card-body gap-3">
            <div className="skeleton h-4 w-24" />
            <div className="skeleton h-5 w-full" />
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 5 }) {
  return (
    <div className="overflow-x-auto">
      <table className="table w-full">
        <tbody>
          {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
              <td colSpan={4}>
                <div className="skeleton h-6 w-full" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function StatSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="card bg-base-100 border border-base-300 p-5">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton mt-3 h-8 w-16" />
        </div>
      ))}
    </div>
  );
}
import { ArrowUpRight } from "lucide-react";
import { useData, money } from "./api";
import { Loading } from "./Forms";
function badgeClass(s) {
  return (
    {
      Pending: "badge-pending",
      Confirmed: "badge-info",
      Preparation: "badge-progress",
      "In Progress": "badge-progress",
      Completed: "badge-success",
      Cancelled: "badge-danger",
      Rejected: "badge-danger",
    }[s] || "badge-neutral"
  );
}
export default function Overview({ root }) {
  const stats = useData("/stats"),
    recent = useData("/bookings");
  if (!stats)
    return stats === null ? (
      <div className="empty-state">
        <p>Statistics unavailable right now.</p>
      </div>
    ) : (
      <Loading />
    );
  const summary = {
    ...stats.summary,
    Pending: 0,
    Confirmed: 0,
    Completed: 0,
    ...Object.fromEntries(stats.statuses.map((s) => [s._id, s.value])),
  };
  return (
    <section className="cp-stack">
      <div>
        <small>Dashboard summary</small>
        <h2 className="m-0">Overview</h2>
      </div>
      <div className="metrics">
        {Object.entries(summary).map(([k, v]) => (
          <div key={k} className="panel metric-card">
            <span className="metric-label">
              {k === "Revenue" && root.endsWith("customer")
                ? "Total paid"
                : k === "Awaiting"
                  ? "Awaiting payment"
                  : k}
            </span>
            <h3>{k === "Revenue" ? money(v) : v}</h3>
          </div>
        ))}
      </div>
      <div className="grid3">
        {Object.entries({
          statuses: "Event status",
          monthly: "Monthly payments",
          popular: "Popular packages",
        }).map(([k, title]) => (
          <div className="panel" key={k}>
            <h3>{title}</h3>
            {!stats[k].length ? (
              <p className="text-sm text-[#52675f] m-0">No data yet</p>
            ) : (
              stats[k].map((x) => (
                <div className="chart-row" key={x._id}>
                  <div className="row">
                    <span className="font-medium">{x._id}</span>
                    <strong>
                      {k === "monthly" ? money(x.value) : x.value}
                    </strong>
                  </div>
                  <progress
                    className="progress"
                    value={x.value}
                    max={Math.max(...stats[k].map((s) => s.value))}
                  />
                </div>
              ))
            )}
          </div>
        ))}
      </div>
      <div>
        <h3>Recent bookings</h3>
        {recent?.length ? (
          recent.slice(0, 5).map((b) => (
            <a
              className="panel recent-row"
              key={b._id}
              href={root + "/bookings/" + b._id}
            >
              <div>
                <strong>{b.package.name}</strong>
                <div className="text-xs text-[#52675f] mt-0.5">
                  {b.date} · {b.guests} guests · {money(b.total)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={"badge-pill " + badgeClass(b.status)}>
                  {b.status}
                </span>
                <ArrowUpRight size={16} className="text-[#52675f]" />
              </div>
            </a>
          ))
        ) : (
          <div className="empty-state">
            <p>No bookings yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}

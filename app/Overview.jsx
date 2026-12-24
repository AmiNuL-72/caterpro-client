import { useData, money } from "./api";
import { Loading } from "./Forms";
export default function Overview({ root }) {
  const stats = useData("/stats"),
    recent = useData("/bookings");
  if (!stats) return stats === null ? "Statistics unavailable" : <Loading />;
  const summary = {
    ...stats.summary,
    Pending: 0,
    Confirmed: 0,
    Completed: 0,
    ...Object.fromEntries(stats.statuses.map((s) => [s._id, s.value])),
  };
  return (
    <section>
      <h2>Overview</h2>
      <div className="metrics">
        {Object.entries(summary).map(([k, v]) => (
          <div key={k} className="panel capitalize">
            {k === "Revenue" && root.endsWith("customer")
              ? "Total paid"
              : k === "Awaiting"
                ? "Awaiting payment"
                : k}
            <h3>{k === "Revenue" ? money(v) : v}</h3>
          </div>
        ))}
      </div>
      <div className="grid3 my-6">
        {Object.entries({
          statuses: "Event status",
          monthly: "Monthly payments",
          popular: "Popular packages",
        }).map(([k, title]) => (
          <div className="panel" key={k}>
            <h3>{title}</h3>
            {!stats[k].length
              ? "No data yet"
              : stats[k].map((x) => (
                  <div key={x._id}>
                    {x._id} · {k === "monthly" ? money(x.value) : x.value}
                    <progress
                      className="progress"
                      value={x.value}
                      max={Math.max(...stats[k].map((s) => s.value))}
                    />
                  </div>
                ))}
          </div>
        ))}
      </div>
      <h3>Recent bookings</h3>
      {recent?.length
        ? recent.slice(0, 5).map((b) => (
            <a
              className="panel block"
              key={b._id}
              href={root + "/bookings/" + b._id}
            >
              {b.package.name} · {b.date} · {b.status}
            </a>
          ))
        : "No bookings yet"}
    </section>
  );
}

import { useState } from "react";
import { api, useData, action } from "./api";
import { Card } from "./Cards";
import { Loading, ErrorPage } from "./Forms";

export function Favorite({ id }) {
  const [version, set] = useState(0);
  const saved = useData("/wishlist", version);
  if (!saved) return null;
  const active = saved.some((p) => p._id === id);
  return (
    <button
      aria-pressed={active}
      onClick={() =>
        action(
          () => api("/wishlist/" + id, active ? "DELETE" : "PUT"),
          () => set(version + 1),
        )
      }
    >
      {active ? "♥ Remove from wishlist" : "♡ Save to wishlist"}
    </button>
  );
}
export function Wishlist() {
  const saved = useData("/wishlist");
  if (!saved)
    return saved === null ? (
      <ErrorPage title="Could not load wishlist" />
    ) : (
      <Loading />
    );
  return (
    <section className="cp-stack">
      <h2>Wishlist</h2>
      <a href="/packages">Explore packages →</a>
      {!saved.length && (
        <p>
          Open a package and select Save to wishlist. Only available packages
          appear here.
        </p>
      )}
      <div className="grid3">
        {saved.map((p) => (
          <Card key={p._id} p={p}>
            <a href={"/packages/" + p._id}>View details →</a>
            <button
              onClick={() => action(() => api("/wishlist/" + p._id, "DELETE"))}
            >
              Remove
            </button>
          </Card>
        ))}
      </div>
    </section>
  );
}
export function Calendar() {
  const bookings = useData("/bookings");
  const today = new Date(Date.now() + 21600000).toISOString().slice(0, 10);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [selected, select] = useState("");
  if (!bookings)
    return bookings === null ? (
      <ErrorPage title="Could not load events" />
    ) : (
      <Loading />
    );
  const first = new Date(month + "-01T00:00:00Z");
  const shift = (n) =>
    new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + n, 1))
      .toISOString()
      .slice(0, 7);
  const days = new Date(Date.parse(shift(1) + "-01") - 86400000).getUTCDate();
  const events = bookings
    .filter(
      (b) =>
        ["Confirmed", "Preparation", "In Progress"].includes(b.status) &&
        b.date.startsWith(month),
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  const visible = events.filter((b) => !selected || b.date === selected);
  function go(m) {
    setMonth(m);
    select("");
  }
  return (
    <section className="panel cp-stack">
      <h2>Event calendar</h2>
      <div className="row">
        <button aria-label="Previous month" onClick={() => go(shift(-1))}>
          ←
        </button>
        <strong>
          {first.toLocaleString("en-GB", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          })}
        </strong>
        <button aria-label="Next month" onClick={() => go(shift(1))}>
          →
        </button>
        <button onClick={() => go(today.slice(0, 7))}>Today</button>
      </div>
      <div className="cp-month">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <b key={d}>{d}</b>
        ))}
        {Array.from({ length: days }, (_, i) => {
          const date = month + "-" + String(i + 1).padStart(2, "0");
          const count = events.filter((b) => b.date === date).length;
          return (
            <button
              key={date}
              style={{
                gridColumnStart: i === 0 ? first.getUTCDay() + 1 : undefined,
              }}
              aria-current={today === date ? "date" : undefined}
              aria-label={date + " · " + count + " events"}
              aria-pressed={selected === date}
              onClick={() => select(date === selected ? "" : date)}
            >
              {i + 1}
              {count > 0 && <span>{count}</span>}
            </button>
          );
        })}
      </div>
      <strong>
        {selected || "Full month"} · {visible.length} scheduled
      </strong>
      {!visible.length && <p>No confirmed events for this period.</p>}
      {visible.map((b) => (
        <a key={b._id} href={"/dashboard/manager/bookings/" + b._id}>
          {b.date} · {b.package.name} · {b.guests} guests · {b.location} ·{" "}
          {b.onHold ? "On hold" : b.status} ↗
        </a>
      ))}
    </section>
  );
}

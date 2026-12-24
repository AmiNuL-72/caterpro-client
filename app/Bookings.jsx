import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Download,
  CreditCard,
  AlertTriangle,
  Calendar,
  MapPin,
  Users,
  RotateCcw,
} from "lucide-react";
import { api, useData, action, money } from "./api";
import { Loading, ErrorPage, Form, Field } from "./Forms";
import { MenuList } from "./Cards";

const stages = [
  "Pending",
  "Confirmed",
  "Preparation",
  "In Progress",
  "Completed",
  "Cancelled",
  "Rejected",
];
const payments = ["Pending", "Paid", "Failed", "Refunded"];
const statusTone = (s) =>
  ({
    Pending: "badge-pending",
    Confirmed: "badge-info",
    Preparation: "badge-progress",
    "In Progress": "badge-progress",
    Completed: "badge-success",
    Cancelled: "badge-danger",
    Rejected: "badge-danger",
  })[s] || "badge-neutral";
const payTone = (p) =>
  ({
    Paid: "badge-success",
    Pending: "badge-pending",
    Failed: "badge-danger",
    Refunded: "badge-info",
  })[p] || "badge-neutral";
function Record({ b, role, root, detail }) {
  const next = {
    Pending: ["Confirmed", "Rejected"],
    Confirmed: ["Preparation"],
    Preparation: ["In Progress"],
    "In Progress": ["Completed"],
  };
  const options =
    role === "manager" && !b.onHold
      ? next[b.status]
      : role === "customer" && b.status === "Pending"
        ? ["Cancelled"]
        : [];
  const due =
    b.status === "Completed" && ["Pending", "Failed"].includes(b.payment);
  const path = "/bookings/" + b._id;
  const patch = (data) => api(path, "PATCH", data);
  return (
    <article className="panel cp-stack">
      <div className="row flex-wrap items-start">
        <div>
          <a href={root + path} className="inline-flex items-center gap-1.5">
            <h3 className="m-0">{b.package.name}</h3>
            <ArrowUpRight size={17} />
          </a>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#52675f] mt-1.5">
            <span className="font-semibold text-[#14332a]">{b.name}</span>
            <span>{b.type}</span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> {b.date}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={13} /> {b.location}
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={"badge-pill " + statusTone(b.status)}>
            {b.status}
          </span>
          <span className={"badge-pill " + payTone(b.payment)}>
            {b.payment}
          </span>
          {due && (
            <span className="badge-pill badge-pending">Awaiting payment</span>
          )}
        </div>
      </div>
      <div className="price-summary">
        <span className="flex items-center gap-1.5">
          <Users size={14} /> {b.guests} guests × {money(b.package.price)}
        </span>
        <strong>{money(b.total)}</strong>
      </div>
      {b.onHold && (
        <div
          className="badge-pill badge-danger w-fit py-2 px-3"
          role="status"
        >
          <AlertTriangle size={14} /> Paused for review · {b.moderationReason}
        </div>
      )}
      {role === "admin" && detail && stages.slice(0, 4).includes(b.status) && (
        <Form
          label={b.onHold ? "Release booking" : "Pause booking"}
          submit={(d) =>
            patch({ ...d, moderation: b.onHold ? "release" : "hold" })
          }
        >
          <Field
            name="reason"
            label="Review reason (visible to customer and manager)"
          />
        </Form>
      )}
      {detail && (
        <>
          <div className="text-sm text-[#52675f]">
            <strong className="text-[#14332a]">{b.email}</strong>
            {b.notes ? " · " + b.notes : ""}
          </div>
          <div className="timeline">
            {b.history.map((h, i) => (
              <span key={i} className="inline-flex items-center gap-1.5">
                <span className={"badge-pill " + statusTone(h)}>{h}</span>
                {i < b.history.length - 1 && (
                  <span className="text-[#7c9189]">→</span>
                )}
              </span>
            ))}
          </div>
          <MenuList p={b.package} />
          {role === "customer" &&
            !b.onHold &&
            stages.slice(1, 5).includes(b.status) && (
              <button
                className="secondary w-fit"
                onClick={() =>
                  action(
                    () => api(path + "/pdf"),
                    (blob) => {
                      const link = document.createElement("a");
                      link.href = URL.createObjectURL(blob);
                      link.download = "CaterPro-" + b._id + ".pdf";
                      link.click();
                      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
                    },
                  )
                }
              >
                <Download size={16} /> Download approved booking (PDF)
              </button>
            )}
        </>
      )}
      {b.transaction && (
        <details className="border-t border-stone-200 pt-3">
          <summary className="text-sm font-semibold text-[#103f33]">
            Transaction details
          </summary>
          <div className="text-xs text-[#52675f] mt-2 space-y-1">
            <p className="m-0">
              {b.method} · {b.transaction} · {money(b.total)} · {b.payment}
            </p>
            <p className="m-0">
              {b.paidAt || b.failedAt || b.startedAt}{" "}
              {b.refundedAt && " · Refunded " + b.refundedAt}
            </p>
            {b.previousAttempts?.map((a) => (
              <p className="m-0" key={a.transaction}>
                {a.method} · {a.transaction} · {money(a.total)} · {a.payment} ·{" "}
                {a.at}
              </p>
            ))}
          </div>
        </details>
      )}
      <div className="flex flex-wrap gap-2">
        {options?.map((status) => (
          <button
            key={status}
            className={
              ["Cancelled", "Rejected"].includes(status) ? "danger-soft" : ""
            }
            onClick={() =>
              confirm("Set status to " + status + "?") &&
              action(() => patch({ from: b.status, status }))
            }
          >
            {status === "Cancelled" ? "Cancel request" : "Mark " + status}
          </button>
        ))}
        {role === "customer" && due && (
          <button
            className="gold"
            onClick={() =>
              action(
                () => api("/pay/" + b._id, "POST", {}),
                (r) => location.assign(r.url),
              )
            }
          >
            <CreditCard size={16} /> Pay {money(b.total)}
          </button>
        )}
      </div>
      {b.review && (
        <div className="price-summary">
          <small>Customer review</small>
          <span>{b.review}</span>
        </div>
      )}
      {b.issue && (
        <div className="badge-pill badge-pending w-fit py-2 px-3">
          Reported · {b.issue} {b.resolution ? "— " + b.resolution : ""}
        </div>
      )}
      {detail &&
        [
          role === "customer" && !b.issue && "issue",
          role === "admin" && b.issue && "resolution",
          role === "customer" && b.payment === "Paid" && !b.review && "review",
        ]
          .filter(Boolean)
          .map((k) => (
            <Form
              key={k}
              label={k === "issue" ? "Report issue" : "Submit " + k}
              submit={patch}
            >
              <Field name={k} />
            </Form>
          ))}
    </article>
  );
}
export default function Bookings({ role, page, id, root }) {
  const [q, set] = useState({
    manager: new URLSearchParams(location.search).get("manager") || "",
  });
  const [version, refresh] = useState(0);
  const data = useData(
    id
      ? "/bookings/" + id
      : "/bookings?" +
          new URLSearchParams({
            ...q,
            ...(["transactions", "payments"].includes(page)
              ? { history: "1" }
              : {}),
          }),
    version,
  );
  const users = useData(role === "admin" ? "/users" : "");
  useEffect(() => {
    const timer = setInterval(() => refresh((v) => v + 1), 15000);
    return () => clearInterval(timer);
  }, []);
  if (id)
    return !data ? (
      data === null ? (
        <ErrorPage title="Booking unavailable. Check that you are signed in with the account used to book." />
      ) : (
        <Loading />
      )
    ) : (
      <Record {...{ role, root }} b={data} detail />
    );
  const financial = ["payments", "transactions"].includes(page);
  const items = data?.filter((b) =>
    financial
      ? b.status === "Completed"
      : page === "events"
        ? stages.slice(1, 5).includes(b.status)
        : true,
  );
  const totals = items?.filter((b) => !q.payment || b.payment === q.payment);
  const bind = (k) => ({
    value: q[k] || "",
    onChange: (e) => set({ ...q, [k]: e.target.value }),
  });
  return (
    <section className="cp-stack">
      <div>
        <small>Operations</small>
        <h2 className="capitalize m-0">{page}</h2>
      </div>
      <div className="filters">
        <input placeholder="Customer name" {...bind("search")} />
        <input type="date" {...bind("date")} />
        <select {...bind("status")}>
          <option value="">All stages</option>
          {stages.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select {...bind("payment")}>
          <option value="">All payments</option>
          {payments.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {users && (
          <select {...bind("manager")}>
            <option value="">All managers</option>
            {users
              .filter((u) => u.role === "manager")
              .map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
          </select>
        )}
        <button className="ghost-btn" onClick={() => set({})}>
          <RotateCcw size={15} /> Reset
        </button>
      </div>
      {financial && items && (
        <div className="metrics">
          <div className="panel metric-card">
            <span className="metric-label">Received</span>
            <h3>
              {money(
                totals
                  .filter((b) => b.payment === "Paid")
                  .reduce((n, b) => n + b.total, 0),
              )}
            </h3>
          </div>
          <div className="panel metric-card">
            <span className="metric-label">Outstanding</span>
            <h3>
              {money(
                totals
                  .filter((b) => ["Pending", "Failed"].includes(b.payment))
                  .reduce((n, b) => n + b.total, 0),
              )}
            </h3>
          </div>
        </div>
      )}
      {data === undefined ? (
        <Loading />
      ) : !items?.length ? (
        <div className="empty-state">
          <p>No records found.</p>
        </div>
      ) : (
        <div className="cp-stack">
          {items.map((b) => {
            const mgr = users?.find((u) => u._id === b.manager)?.name;
            return (
              <div key={b._id} className="space-y-1.5">
                {mgr && (
                  <small className="px-1 text-[#52675f]">Manager · {mgr}</small>
                )}
                <Record {...{ role, root, b }} />
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

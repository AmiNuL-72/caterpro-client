import { useState, useEffect } from "react";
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
      <a href={root + path}>
        <h3>{b.package.name} ↗</h3>
      </a>
      <div>
        {b.name} · {b.type} · {b.date} · {b.location}
      </div>
      <strong>
        {b.guests} guests × {money(b.package.price)} = {money(b.total)}
      </strong>
      <div>
        {b.status} · {b.payment} {due && " · Awaiting payment"}
      </div>
      {b.onHold && (
        <strong role="status">Paused for review · {b.moderationReason}</strong>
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
          <p>
            {b.email} · {b.notes}
          </p>
          <p>{b.history.join(" → ")}</p>
          <MenuList p={b.package} />
          {role === "customer" &&
            !b.onHold &&
            stages.slice(1, 5).includes(b.status) && (
              <button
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
                Download approved booking (PDF)
              </button>
            )}
        </>
      )}
      {b.transaction && (
        <details>
          <summary>Transaction details</summary>
          <p>
            {b.method} · {b.transaction} · {money(b.total)} · {b.payment}
          </p>
          <p>
            {b.paidAt || b.failedAt || b.startedAt}{" "}
            {b.refundedAt && " · Refunded " + b.refundedAt}
          </p>
          {b.previousAttempts?.map((a) => (
            <p key={a.transaction}>
              {a.method} · {a.transaction} · {money(a.total)} · {a.payment} ·{" "}
              {a.at}
            </p>
          ))}
        </details>
      )}
      {options?.map((status) => (
        <button
          key={status}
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
          onClick={() =>
            action(
              () => api("/pay/" + b._id, "POST", {}),
              (r) => location.assign(r.url),
            )
          }
        >
          Pay {money(b.total)}
        </button>
      )}
      {b.review && <p>Review · {b.review}</p>}
      {b.issue && (
        <p>
          Reported · {b.issue} {b.resolution}
        </p>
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
      <h2 className="capitalize">{page}</h2>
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
        <button onClick={() => set({})}>Reset</button>
      </div>
      {financial && items && (
        <b>
          Received{" "}
          {money(
            totals
              .filter((b) => b.payment === "Paid")
              .reduce((n, b) => n + b.total, 0),
          )}{" "}
          · Outstanding{" "}
          {money(
            totals
              .filter((b) => ["Pending", "Failed"].includes(b.payment))
              .reduce((n, b) => n + b.total, 0),
          )}
        </b>
      )}
      {data === undefined ? (
        <Loading />
      ) : !items?.length ? (
        "No records found"
      ) : (
        items.map((b) => (
          <div key={b._id}>
            {users?.find((u) => u._id === b.manager)?.name}
            <Record {...{ role, root, b }} />
          </div>
        ))
      )}
    </section>
  );
}

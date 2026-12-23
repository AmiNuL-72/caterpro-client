import { useState } from "react";
import { api, action, useData } from "./api";
import { Loading } from "./Forms";
export default function People({ role }) {
  const list = useData("/users"),
    [search, set] = useState("");
  const items = list?.filter(
    (u) =>
      u.role === role &&
      (u.name + u.email).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <section>
      <h2>{role === "manager" ? "Managers" : "Customers"}</h2>
      <input
        placeholder="Name or email"
        onChange={(e) => set(e.target.value)}
      />
      {!list ? (
        <Loading />
      ) : !items.length ? (
        <p>No matching accounts</p>
      ) : (
        items.map((u) => {
          function change(data) {
            if (confirm("Change access for " + u.email + "?"))
              action(() => api("/users/" + u._id, "PATCH", data));
          }
          return (
            <details className="panel" key={u._id}>
              <summary>
                {u.name} · {u.email} {u.disabled && "Disabled"}
              </summary>
              <p>
                {u.phone} {u.business} {u.bio} {u.address}
              </p>
              <div className="row flex-wrap">
                {role === "manager" ? (
                  <>
                    <a href={"/dashboard/admin/bookings?manager=" + u._id}>
                      Bookings
                    </a>
                    <a href={"/dashboard/admin/packages?manager=" + u._id}>
                      Packages
                    </a>
                    <button onClick={() => change({ disabled: !u.disabled })}>
                      {u.disabled ? "Activate" : "Deactivate"}
                    </button>
                  </>
                ) : (
                  ["manager", "admin"].map((role) => (
                    <button key={role} onClick={() => change({ role })}>
                      Make {role}
                    </button>
                  ))
                )}
              </div>
            </details>
          );
        })
      )}
    </section>
  );
}

import { Favorite } from "./Extras";
import { useState } from "react";
import { useData, api, money } from "./api";
import { Loading, Form, Field, ErrorPage } from "./Forms";
import { MenuList } from "./Cards";
export default function Details({ path, user }) {
  const p = useData(path),
    categories = useData("/categories");
  const [count, set] = useState();
  if (!p) return p === null ? <ErrorPage /> : <Loading />;
  return (
    <section className="split">
      <div>
        <img className="cover" src={p.image} />
        <p>
          {categories?.find((c) => c._id === p.category)?.name} ·{" "}
          {money(p.price)} per person · Minimum {p.min}
        </p>
        <h2>{p.name}</h2>
        {user?.role === "customer" && <Favorite id={p._id} />}
        <p>{p.description}</p>
        <MenuList p={p} />
        <h3>{p.business?.business || p.business?.name}</h3>
        {p.business?.logo && <img className="thumb" src={p.business.logo} />}
        <p>
          {p.business?.bio} {p.business?.address} {p.business?.phone}
        </p>
      </div>
      <div className="panel">
        <h3>Book this package</h3>
        {!user ? (
          <a href={"/login?next=" + path}>Login to book →</a>
        ) : user.role !== "customer" ? (
          <p>Bookings are available to customers.</p>
        ) : (
          <Form
            label="Submit booking request"
            submit={(d) => api("/bookings", "POST", { ...d, packageId: p._id })}
            done={(r) =>
              location.assign("/dashboard/customer/bookings/" + r.insertedId)
            }
          >
            <Field name="type" label="Event type" />
            <Field
              name="date"
              type="date"
              min={new Date(Date.now() + 21600000).toISOString().slice(0, 10)}
            />
            <Field name="location" />
            <Field
              name="guests"
              type="number"
              min={p.min}
              max={100000}
              value={p.min}
              onChange={(e) => set(+e.target.value)}
            />
            <Field
              name="notes"
              label="Special requests (optional)"
              type="textarea"
              optional
            />
            <b>Total {money(p.price * (count ?? p.min))} · Pay after service</b>
          </Form>
        )}
      </div>
    </section>
  );
}

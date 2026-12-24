import { Favorite } from "./Extras";
import { useState } from "react";
import { Users, MapPin, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { useData, api, money } from "./api";
import { Loading, Form, Field, ErrorPage } from "./Forms";
import { MenuList } from "./Cards";
export default function Details({ path, user }) {
  const p = useData(path),
    categories = useData("/categories");
  const [count, set] = useState();
  if (!p) return p === null ? <ErrorPage /> : <Loading />;
  const catName = categories?.find((c) => c._id === p.category)?.name;
  const guests = count ?? p.min;
  return (
    <section className="split">
      <div className="cp-stack">
        <img className="cover" src={p.image} alt={p.name} />
        <div className="flex flex-wrap items-center gap-2">
          {catName && <span className="badge-pill badge-pending">{catName}</span>}
          <span className="badge-pill badge-neutral">
            {money(p.price)} / person
          </span>
          <span className="badge-pill badge-neutral">
            <Users size={13} /> Minimum {p.min} guests
          </span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h2 className="m-0">{p.name}</h2>
          {user?.role === "customer" && <Favorite id={p._id} />}
        </div>
        <p className="m-0">{p.description}</p>
        <MenuList p={p} />
        <div className="panel cp-stack">
          <small>Catering partner</small>
          <div className="flex items-start gap-3">
            {p.business?.logo && (
              <img
                className="thumb"
                src={p.business.logo}
                alt={p.business?.business || p.business?.name}
              />
            )}
            <div className="cp-stack gap-1 min-w-0">
              <h3 className="m-0">{p.business?.business || p.business?.name}</h3>
              {p.business?.bio && <p className="m-0 text-sm">{p.business.bio}</p>}
              <div className="flex flex-wrap gap-4 text-xs text-[#52675f] pt-1">
                {p.business?.address && (
                  <span className="flex items-center gap-1">
                    <MapPin size={13} /> {p.business.address}
                  </span>
                )}
                {p.business?.phone && (
                  <span className="flex items-center gap-1">
                    <Phone size={13} /> {p.business.phone}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="panel sticky-panel cp-stack">
        <div>
          <small>Fixed price booking</small>
          <h3 className="m-0">Book this package</h3>
        </div>
        {!user ? (
          <div className="cp-stack">
            <p className="m-0 text-sm">
              Sign in as a customer to submit your event date, guest count, and
              special instructions.
            </p>
            <a className="button" href={"/login?next=" + path}>
              Login to book <ArrowRight size={17} />
            </a>
          </div>
        ) : user.role !== "customer" ? (
          <p className="m-0 text-sm">Bookings are available to customers.</p>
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
            <div className="price-summary">
              <span>
                {guests} guests × {money(p.price)}
              </span>
              <strong>Total {money(p.price * guests)}</strong>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#0d7a5f]" /> Pay after
                service completion
              </span>
            </div>
          </Form>
        )}
      </div>
    </section>
  );
}

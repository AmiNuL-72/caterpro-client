import {
  Search,
  CalendarDays,
  ClipboardCheck,
  PartyPopper,
} from "lucide-react";
import { useData } from "./api";
export default function Discover({ categories }) {
  const reviews = useData("/reviews");
  return (
    <>
      <section>
        <h2>How CaterPro works</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            "Compare menus",
            "Share event details",
            "Get confirmation",
            "Enjoy your event, then pay",
          ].map((s, i) => {
            const Icon = [Search, CalendarDays, ClipboardCheck, PartyPopper][i];
            return (
              <div className="panel cp-stack" key={s}>
                <Icon />
                {i + 1}. {s}
              </div>
            );
          })}
        </div>
      </section>
      <section>
        <h2>Popular categories</h2>
        <div className="grid3">
          {categories?.map((c) => (
            <a
              className="panel row"
              key={c._id}
              href={"/packages?category=" + c._id}
            >
              <img className="thumb" src={c.image} />
              {c.name}
              <span>→</span>
            </a>
          ))}
        </div>
      </section>
      <section>
        <h2>Why choose CaterPro?</h2>
        <p>
          Compare flexible menus from approved partners at fixed prices. Track
          each booking in your dashboard and pay securely through Stripe after
          service.
        </p>
      </section>
      {!!reviews?.length && (
        <section>
          <h2>Guest reviews</h2>
          <div className="grid3">
            {reviews.map((r) => (
              <blockquote className="panel" key={r._id}>
                “{r.review}” — {r.name}
              </blockquote>
            ))}
          </div>
        </section>
      )}
      <section className="panel mb-10">
        <h2>Run a catering business?</h2>
        <a className="button" href="/contact?partner=1">
          Join CaterPro
        </a>
      </section>
    </>
  );
}

import {
  Search,
  CalendarDays,
  ClipboardCheck,
  PartyPopper,
  ShieldCheck,
  UtensilsCrossed,
  ReceiptText,
  KanbanSquare,
  Lock,
  ArrowRight,
  Quote,
} from "lucide-react";
import { useData } from "./api";

const steps = [
  {
    icon: Search,
    title: "Explore catering packages",
    desc: "Compare curated menus, fixed prices per guest, and minimum group sizes.",
  },
  {
    icon: CalendarDays,
    title: "Submit event requirements",
    desc: "Pick your date, venue, guest count, and any special instructions.",
  },
  {
    icon: ClipboardCheck,
    title: "Confirm your booking",
    desc: "Managers review availability and confirm with no upfront payment.",
  },
  {
    icon: PartyPopper,
    title: "Enjoy your event, then pay",
    desc: "Pay the full amount securely via Stripe after service is completed.",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Verified Catering Partners",
    desc: "Every catering manager is reviewed and approved by the CaterPro admin team.",
  },
  {
    icon: UtensilsCrossed,
    title: "Flexible Catering Packages",
    desc: "Choose from wedding feasts, corporate lunches, birthdays, and outdoor menus.",
  },
  {
    icon: ReceiptText,
    title: "Transparent Pricing",
    desc: "Clear fixed price per guest with automatic backend total calculation.",
  },
  {
    icon: KanbanSquare,
    title: "Easy Booking Management",
    desc: "Track Confirmed, Preparation, In Progress, and Completed stages in one dashboard.",
  },
  {
    icon: Lock,
    title: "Secure Online Payments",
    desc: "Pay only after service completion through verified Stripe Checkout.",
  },
];

export default function Discover({ categories }) {
  const reviews = useData("/reviews");
  return (
    <>
      <section>
        <div className="section-head">
          <div>
            <small>Simple workflow</small>
            <h2>How CaterPro works</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <div className="panel step-card" key={s.title}>
                <div className="step-top">
                  <span className="icon-chip">
                    <Icon size={20} />
                  </span>
                  <span className="step-num">0{i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <small>Browse by occasion</small>
            <h2>Popular categories</h2>
          </div>
        </div>
        <div className="grid3">
          {categories?.map((c) => (
            <a
              className="category-card"
              key={c._id}
              href={"/packages?category=" + c._id}
            >
              <img className="thumb" src={c.image} alt={c.name} />
              <div className="cat-info">
                <strong>{c.name}</strong>
                <span>{c.description}</span>
              </div>
              <ArrowRight className="cat-arrow" size={18} />
            </a>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <div>
            <small>Built for peace of mind</small>
            <h2>Why choose CaterPro?</h2>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b) => {
            const Icon = b.icon;
            return (
              <div className="panel step-card" key={b.title}>
                <span className="icon-chip amber">
                  <Icon size={20} />
                </span>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {!!reviews?.length && (
        <section>
          <div className="section-head">
            <div>
              <small>Verified feedback</small>
              <h2>Guest reviews</h2>
            </div>
          </div>
          <div className="grid3">
            {reviews.map((r) => (
              <blockquote className="panel review-card" key={r._id}>
                <Quote size={20} className="text-[#cf7618]" />
                <p>“{r.review}”</p>
                <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
                  <span className="avatar-fallback" aria-hidden="true">
                    {(r.name || "G")[0].toUpperCase()}
                  </span>
                  <strong className="text-sm">{r.name}</strong>
                </div>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      <div className="cta-banner">
        <div>
          <small>For catering businesses</small>
          <h2>Run a catering business?</h2>
          <p>
            Join CaterPro to publish your menus, manage incoming bookings, track
            upcoming events on your calendar, and get paid securely.
          </p>
        </div>
        <a className="button gold" href="/contact?partner=1">
          Join CaterPro <ArrowRight size={18} />
        </a>
      </div>
    </>
  );
}

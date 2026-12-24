import { motion } from "motion/react";
import {
  ArrowRight,
  MapPin,
  BadgeCheck,
  ShieldCheck,
  UtensilsCrossed,
  Clock3,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="heroPhoto">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <small className="row">
            <MapPin size={14} /> Catering across Bangladesh
          </small>
          <h1>
            Great food for
            <br />
            <em>every occasion.</em>
          </h1>
          <p>
            Compare local menus, see the fixed cost per guest, and book a
            verified caterer for your event in minutes.
          </p>
          <div className="flex flex-col items-start gap-3 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-5">
            <a className="button gold" href="/packages">
              Explore Catering Services <ArrowRight size={18} />
            </a>
            <a className="partner" href="/contact?partner=1">
              Become a Catering Partner
            </a>
          </div>
          <div className="hero-points">
            <span>
              <ShieldCheck size={16} /> Verified caterers
            </span>
            <span>
              <UtensilsCrossed size={16} /> Fixed per-guest pricing
            </span>
            <span>
              <Clock3 size={16} /> Pay after event completion
            </span>
          </div>
        </motion.div>
        <motion.div
          className="relative"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <img
            className="hero-image"
            src="/1555244162-803834f70033.jpg"
            alt="A catered buffet ready for guests"
            fetchPriority="high"
          />
          <div className="payment-note">
            <BadgeCheck size={20} />
            Pay securely after your event
          </div>
        </motion.div>
      </div>
    </section>
  );
}

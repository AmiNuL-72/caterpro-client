import { motion } from "motion/react";
import { ArrowRight, MapPin, BadgeCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="heroPhoto">
      <div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <small className="row">
            <MapPin size={16} /> Catering across Bangladesh
          </small>
          <h1>
            Great food for
            <br />
            <em>every occasion.</em>
          </h1>
          <p>
            Compare local menus, see the cost per guest and book a caterer for
            your event.
          </p>
          <div className="flex flex-col items-start gap-2 min-[400px]:flex-row min-[400px]:items-center min-[400px]:gap-4">
            <a className="button gold" href="/packages">
              Explore packages <ArrowRight size={18} />
            </a>
            <a className="partner" href="/contact?partner=1">
              Become a partner
            </a>
          </div>
        </motion.div>
        <div className="relative">
          <img
            className="hero-image"
            src="/1555244162-803834f70033.jpg"
            alt="A catered buffet ready for guests"
            fetchPriority="high"
          />
          <div className="payment-note">
            <BadgeCheck size={21} />
            Pay after your event
          </div>
        </div>
      </div>
    </section>
  );
}

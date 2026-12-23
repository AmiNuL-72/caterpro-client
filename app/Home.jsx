import { motion } from "motion/react";
import { ArrowRight, Handshake, Utensils } from "lucide-react";
import { useData } from "./api";
import { Card } from "./Cards";
import { Loading } from "./Forms";
import Discover from "./Discover";
export default function Home() {
  const data = useData("/packages?featured=1"),
    categories = useData("/categories");
  return (
    <>
      <div className="heroPhoto">
        <motion.div
          className="wrap"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <small className="row">
            <Utensils size={17} /> Event catering in Bangladesh
          </small>
          <h1>
            Great food for
            <br />
            <em>every occasion.</em>
          </h1>
          <p>
            Explore local caterers, compare menus and book your event with
            clear, per-person pricing.
          </p>
          <div className="row flex-wrap">
            <a className="button gold" href="/packages">
              Explore catering <ArrowRight size={19} />
            </a>
            <a className="button glass" href="/contact?partner=1">
              <Handshake size={20} /> Become a partner
            </a>
          </div>
        </motion.div>
      </div>
      <div className="wrap">
        <section>
          <small>Our selection</small>
          <div className="row flex-wrap mb-7">
            <h2>Featured packages</h2>
            <a className="row" href="/packages">
              View all packages <ArrowRight size={18} />
            </a>
          </div>
          {data === undefined ? (
            <Loading />
          ) : data?.total ? (
            <div className="grid3">
              {data.items.map((p) => (
                <Card key={p._id} p={p} categories={categories} />
              ))}
            </div>
          ) : (
            <p>No packages available yet.</p>
          )}
        </section>
        <Discover categories={categories} />
      </div>
    </>
  );
}

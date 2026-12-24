import Hero from "./Hero";
import { ArrowRight } from "lucide-react";
import { useData } from "./api";
import { Card } from "./Cards";
import { Loading } from "./Forms";
import Discover from "./Discover";
export default function Home() {
  const data = useData("/packages?featured=1"),
    categories = useData("/categories");
  return (
    <>
      <Hero />
      <div className="wrap">
        <section>
          <div className="section-head">
            <div>
              <small>Our selection</small>
              <h2>Featured packages</h2>
            </div>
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
            <div className="empty-state">
              <p>No packages available yet.</p>
            </div>
          )}
        </section>
        <Discover categories={categories} />
      </div>
    </>
  );
}

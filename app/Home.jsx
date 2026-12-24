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

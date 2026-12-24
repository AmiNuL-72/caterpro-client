import { useState } from "react";
import { useData } from "./api";
import { Loading } from "./Forms";
import { Card } from "./Cards";
export default function Catalog({ manage, render }) {
  const categories = useData("/categories");
  const [q, set] = useState({
    manager: manage
      ? new URLSearchParams(location.search).get("manager") || ""
      : "",
    category: new URLSearchParams(location.search).get("category") || "",
  });
  const page = q.page || 1;
  const data = useData(
    (manage ? "/manage" : "/packages") + "?" + new URLSearchParams(q),
  );
  const bind = (name) => ({
    value: q[name] || "",
    onChange: (e) => set({ ...q, [name]: e.target.value, page: 1 }),
  });
  return (
    <section>
      <h2>Catering packages</h2>
      <div className="filters package-filters">
        <input
          placeholder="Search by name"
          aria-label="Search by name"
          {...bind("search")}
        />
        <select aria-label="Package category" {...bind("category")}>
          <option value="">All categories</option>
          {categories?.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="0"
          placeholder="Min ৳"
          aria-label="Minimum price"
          {...bind("min")}
        />
        <input
          type="number"
          min="0"
          placeholder="Max ৳"
          aria-label="Maximum price"
          {...bind("max")}
        />
        <select aria-label="Sort packages" {...bind("sort")}>
          <option value="">Newest</option>
          <option value="asc">Low to high</option>
          <option value="desc">High to low</option>
        </select>
        <button onClick={() => set({})}>Clear</button>
      </div>
      {data === undefined ? (
        <Loading />
      ) : !data?.total ? (
        <p>No packages found.</p>
      ) : (
        <>
          <p>{data.total} packages</p>
          <div className="grid3">
            {data.items.map((p) => (
              <Card key={p._id} p={p} categories={categories}>
                {render?.(p)}
              </Card>
            ))}
          </div>
          <div className="row py-6">
            <button
              disabled={page === 1}
              onClick={() => set({ ...q, page: page - 1 })}
            >
              Previous
            </button>
            {page}
            <button
              disabled={page * 6 >= data.total}
              onClick={() => set({ ...q, page: page + 1 })}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}

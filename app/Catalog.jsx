import { useState } from "react";
import { RotateCcw, ChevronLeft, ChevronRight, PackageSearch } from "lucide-react";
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
  const page = Number(q.page) || 1;
  const data = useData(
    (manage ? "/manage" : "/packages") + "?" + new URLSearchParams(q),
  );
  const bind = (name) => ({
    value: q[name] || "",
    onChange: (e) => set({ ...q, [name]: e.target.value, page: 1 }),
  });
  const totalPages = data ? Math.max(1, Math.ceil(data.total / 6)) : 1;
  return (
    <section className="cp-stack">
      <div className="section-head mb-0">
        <div>
          <small>{manage ? "Catalog management" : "Browse menus"}</small>
          <h2>Catering packages</h2>
        </div>
        {data && (
          <span className="badge-pill badge-neutral">
            {data.total} {data.total === 1 ? "package" : "packages"}
          </span>
        )}
      </div>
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
        <button className="ghost-btn" onClick={() => set({})}>
          <RotateCcw size={15} /> Clear
        </button>
      </div>
      {data === undefined ? (
        <Loading />
      ) : !data?.total ? (
        <div className="empty-state">
          <PackageSearch size={32} className="text-[#7c9189]" />
          <h3>No packages found</h3>
          <p>Try adjusting your search or clearing the active filters.</p>
          <button className="secondary" onClick={() => set({})}>
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid3">
            {data.items.map((p) => (
              <Card key={p._id} p={p} categories={categories}>
                {render?.(p)}
              </Card>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="row justify-center py-4 gap-4">
              <button
                className="ghost-btn"
                disabled={page === 1}
                onClick={() => set({ ...q, page: page - 1 })}
              >
                <ChevronLeft size={16} /> Previous
              </button>
              <span className="text-sm font-semibold text-[#52675f]">
                Page {page} of {totalPages}
              </span>
              <button
                className="ghost-btn"
                disabled={page * 6 >= data.total}
                onClick={() => set({ ...q, page: page + 1 })}
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

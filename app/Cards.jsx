import { Users, ArrowUpRight, Utensils } from "lucide-react";
import { money } from "./api";
export function Card({ p, categories = [], children }) {
  const catName = categories.find((c) => c._id === p.category)?.name;
  return (
    <article className="card">
      <div className="card-media">
        <img loading="lazy" src={p.image} alt={p.name} />
        {catName && <span className="card-badge">{catName}</span>}
        {p.visible === false && (
          <span className="card-badge card-badge-hidden">Hidden</span>
        )}
      </div>
      <div className="cp-stack grow">
        <h3>{p.name}</h3>
        <span className="line-clamp-2">{p.description}</span>
        <div className="row mt-auto flex-wrap border-t border-stone-200 pt-3.5">
          <div className="card-price">
            {money(p.price)} <span>/ person</span>
          </div>
          <span className="row gap-1.5 text-xs font-semibold">
            <Users size={15} />
            Min. {p.min}
          </span>
        </div>
        {children || (
          <a className="row package-link" href={"/packages/" + p._id}>
            View details <ArrowUpRight size={17} />
          </a>
        )}
      </div>
    </article>
  );
}
export function MenuList({ p }) {
  return (
    <div className="cp-stack">
      <h3 className="flex items-center gap-2">
        <Utensils size={18} className="text-[#cf7618]" /> Included menu
      </h3>
      <div className="grid gap-3">
        {p.menu.map((m, i) => (
          <div key={i} className="menu-item">
            {m.image && <img className="thumb" src={m.image} alt={m.name} />}
            <div className="menu-item-body">
              <div className="flex flex-wrap items-center gap-2">
                <b>{m.name}</b>
                <span className="badge-pill badge-neutral">{m.category}</span>
              </div>
              <p>{m.description}</p>
            </div>
          </div>
        ))}
      </div>
      {p.extra && (
        <div className="price-summary">
          <small>Additional information</small>
          <span>{p.extra}</span>
        </div>
      )}
    </div>
  );
}

import { Users, ArrowUpRight } from "lucide-react";
import { money } from "./api";
export function Card({ p, categories = [], children }) {
  return (
    <article className="card">
      <img loading="lazy" src={p.image} alt={p.name} />
      <div className="cp-stack grow">
        <small>
          {categories.find((c) => c._id === p.category)?.name}{" "}
          {p.visible ? "" : " · Hidden"}
        </small>
        <h3>{p.name}</h3>
        <span>{p.description}</span>
        <div className="row mt-auto flex-wrap border-t border-stone-200 pt-4">
          <strong>{money(p.price)} / person</strong>
          <span className="row">
            <Users size={16} />
            Min. {p.min}
          </span>
        </div>
        {children || (
          <a className="row package-link" href={"/packages/" + p._id}>
            View details <ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}
export function MenuList({ p }) {
  return (
    <div className="cp-stack">
      <h3>Included menu</h3>
      {p.menu.map((m, i) => (
        <div key={i}>
          {m.image && <img className="thumb" src={m.image} />}
          <b>{m.name}</b> · {m.category}
          <br />
          {m.description}
        </div>
      ))}
      <p>{p.extra}</p>
    </div>
  );
}

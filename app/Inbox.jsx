import { useData, api, action } from "./api";
import { Loading } from "./Forms";
export default function Inbox() {
  const items = useData("/inquiries");
  return (
    <section className="cp-stack">
      <h2>Contact & partner requests</h2>
      {items === undefined ? (
        <Loading />
      ) : items === null ? (
        "Could not load messages."
      ) : !items.length ? (
        "No requests yet."
      ) : (
        items.map((i) => (
          <article className="panel cp-stack" key={i._id}>
            <small>
              {i.kind} · {new Date(i.created).toLocaleString()} ·{" "}
              {i.handled ? "Handled" : "New"}
            </small>
            <a
              href={"mailto:" + encodeURIComponent(i.email).replace("%40", "@")}
            >
              {i.email}
            </a>
            <p className="whitespace-pre-wrap">{i.message}</p>
            <button
              onClick={() =>
                action(() =>
                  api("/inquiries/" + i._id, "PATCH", { handled: !i.handled }),
                )
              }
            >
              {i.handled ? "Reopen" : "Mark handled"}
            </button>
          </article>
        ))
      )}
    </section>
  );
}

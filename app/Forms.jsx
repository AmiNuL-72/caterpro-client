import { useState } from "react";
import { action } from "./api";
export function Form({ children, label, submit, done }) {
  const [busy, set] = useState(false);
  return (
    <form
      className="cp-stack"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        set(true);
        await action(() => submit(data), done);
        set(false);
      }}
    >
      {children}
      <button disabled={busy}>{busy ? "Working…" : label}</button>
    </form>
  );
}
export function Field({
  name,
  label = name,
  value,
  type = "text",
  optional,
  ...props
}) {
  const Tag = type === "textarea" ? "textarea" : "input";
  return (
    <label>
      {label}
      <Tag
        name={name}
        type={type}
        defaultValue={value || ""}
        required={!optional}
        maxLength={1000}
        {...props}
      />
    </label>
  );
}
export function Loading() {
  return (
    <div className="p-10 text-center">
      <span className="loading loading-spinner" /> Loading…
    </div>
  );
}
export function ErrorPage({ title = "404 · Page not found" }) {
  return (
    <section>
      <h1>{title}</h1>
      <a className="button" href="/">
        Return home
      </a>
    </section>
  );
}

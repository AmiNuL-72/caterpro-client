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
    <div className="p-12 text-center flex flex-col items-center justify-center gap-3 text-[#52675f]">
      <span className="loading loading-spinner loading-md text-[#103f33]" />
      <span className="text-sm font-medium">Loading…</span>
    </div>
  );
}
export function ErrorPage({ title = "404 · Page not found" }) {
  return (
    <section className="wrap py-16">
      <div className="panel narrow text-center cp-stack items-center">
        <small>Notice</small>
        <h2 className="m-0">{title}</h2>
        <p className="m-0 text-sm text-[#52675f]">
          The page you are looking for might be unavailable or requires a
          different account.
        </p>
        <a className="button" href="/">
          Return home
        </a>
      </div>
    </section>
  );
}

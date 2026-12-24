import { useState, useEffect } from "react";
import toast from "react-hot-toast";
export async function api(path, method = "GET", data) {
  const headers = { "Content-Type": "application/json" };
  if (path !== "/inquiries" || method !== "POST")
    if (
      /^\/(me|wishlist|users|inquiries|manage|stats|bookings|pay)/.test(path) ||
      (method !== "GET" && /^\/(packages|categories)/.test(path))
    ) {
      const r = await fetch("/api/auth/token");
      if (!r.ok) throw Error("Please sign in again.");
      headers.Authorization = "Bearer " + (await r.json()).token;
    }
  const response = await fetch("/api" + path, {
    headers,
    method,
    body: JSON.stringify(data),
    cache: "no-store",
  });
  if (response.ok && path.endsWith("/pdf")) return response.blob();
  const json = await response.json().catch(() => null);
  if (!response.ok)
    throw Error(
      json?.message ||
        {
          403: "Access denied",
          404: "Not found",
          409: "Record changed. Refresh and try again.",
        }[response.status] ||
        "Request failed. Please retry.",
    );
  return json;
}
export function useData(path, version = 0) {
  const [state, set] = useState({});
  useEffect(() => {
    let live = true;
    if (path)
      api(path)
        .then((data) => {
          if (live) set({ path, data });
        })
        .catch((e) => {
          if (live) {
            toast.error(e.message);
            set({ path, data: null });
          }
        });
    return () => {
      live = false;
    };
  }, [path, version]);
  return state.path === path ? state.data : undefined;
}
export const money = (n) => "৳" + n.toLocaleString("en-US");
export async function action(fn, done = () => location.reload()) {
  const t = toast.loading("Please wait…");
  try {
    const result = await fn();
    toast.success("Success", { id: t });
    done(result);
  } catch (e) {
    toast.error(e.message, { id: t });
  }
}

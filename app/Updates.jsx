import { useEffect } from "react";
import toast from "react-hot-toast";
import { api } from "./api";
export default function Updates({ user }) {
  useEffect(() => {
    if (user?.role !== "customer") return;
    let active = true;
    async function check() {
      if (document.hidden) return;
      try {
        const bookings = await api("/bookings");
        if (!active) return;
        for (const b of bookings) {
          const key = "status-" + b._id;
          const state = [
            b.status,
            b.payment,
            b.onHold ? "On hold" : "",
            b.resolution,
          ]
            .filter(Boolean)
            .join(" · ");
          const old = localStorage.getItem(key);
          if (
            old !== state &&
            (old || b.status !== "Pending" || b.onHold || b.resolution)
          ) {
            toast(b.package.name + " · " + state, {
              id: key,
              icon: b.payment === "Paid" ? "✓" : "🔔",
              duration: 5500,
            });
          }
          localStorage.setItem(key, state);
        }
      } catch {
        /* Keep navigation usable while the API wakes up. */
      }
    }
    check();
    const timer = setInterval(check, 30000);
    document.addEventListener("visibilitychange", check);
    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [user]);
  return null;
}

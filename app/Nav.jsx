import {
  ConciergeBell,
  Menu,
  X,
  ArrowUpRight,
  User,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { api, action } from "./api";
export function Brand() {
  return (
    <a className="brand" href="/">
      <ConciergeBell size={30} />
      CaterPro
    </a>
  );
}
export const links = {
  "/": "Home",
  "/packages": "Catering Services",
  "/about": "About Us",
  "/contact": "Contact",
};
export default function Nav({ user, path }) {
  const [open, set] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    function onDocClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        menuRef.current.removeAttribute("open");
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          menuRef.current?.removeAttribute("open");
        }
      }}
    >
      <div className="wrap row">
        <Brand />
        <nav className={open ? "open" : ""}>
          {Object.entries(links).map(([href, name]) => (
            <a
              key={href}
              className={
                path === href ||
                (href === "/packages" && path.startsWith("/packages/"))
                  ? "active"
                  : ""
              }
              href={href}
            >
              {name}
            </a>
          ))}
        </nav>
        <div className="row">
          {user ? (
            <>
              <a href={"/dashboard/" + user.role}>Dashboard</a>
              <details ref={menuRef}>
                <summary aria-label="Account menu">
                  {user.image ? (
                    <img alt="" className="avatar" src={user.image} />
                  ) : (
                    <span className="avatar-fallback" aria-hidden="true">
                      {(user.name || "U")[0].toUpperCase()}
                    </span>
                  )}
                </summary>
                <div className="panel dropdownBox">
                  <div className="dropdown-head">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                    <small>{user.role}</small>
                  </div>
                  <a
                    className="dropdown-link"
                    href={"/dashboard/" + user.role}
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </a>
                  <a
                    className="dropdown-link"
                    href={"/dashboard/" + user.role + "/profile"}
                  >
                    <User size={16} /> Profile settings
                  </a>
                  <button
                    className="danger-soft"
                    onClick={() =>
                      action(
                        () => api("/auth/sign-out", "POST", {}),
                        () => location.assign("/"),
                      )
                    }
                  >
                    <LogOut size={16} /> Log out
                  </button>
                </div>
              </details>
            </>
          ) : (
            <>
              <a href="/login">Login</a>
              <a className="button" href="/register">
                Register <ArrowUpRight size={17} />
              </a>
            </>
          )}
          <button
            className="mobile"
            aria-label={open ? "Close menu" : "Menu"}
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

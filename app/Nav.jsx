import { ConciergeBell, Menu, ArrowUpRight, User } from "lucide-react";
import { useState } from "react";
import { api, action } from "./api";
export function Brand() {
  return (
    <a className="brand" href="/">
      <ConciergeBell size={34} />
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
  return (
    <header>
      <div className="wrap row">
        <Brand />
        <nav className={open ? "open" : ""}>
          {Object.entries(links).map(([href, name]) => (
            <a key={href} className={path === href ? "active" : ""} href={href}>
              {name}
            </a>
          ))}
        </nav>
        <div className="row">
          {user ? (
            <>
              <a href={"/dashboard/" + user.role}>Dashboard</a>
              <details>
                <summary>
                  {user.image ? (
                    <img className="avatar" src={user.image} />
                  ) : (
                    <User />
                  )}
                </summary>
                <div className="panel dropdownBox">
                  <a href={"/dashboard/" + user.role + "/profile"}>
                    {user.name}
                  </a>
                  <button
                    onClick={() =>
                      action(
                        () => api("/auth/sign-out", "POST", {}),
                        () => location.assign("/"),
                      )
                    }
                  >
                    Log out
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
            aria-label="Menu"
            onClick={() => set(!open)}
          >
            <Menu />
          </button>
        </div>
      </div>
    </header>
  );
}

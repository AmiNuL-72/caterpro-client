import {
  LayoutDashboard,
  Package,
  Heart,
  ClipboardList,
  CalendarDays,
  CreditCard,
  Users,
  Tags,
  Inbox as InboxIcon,
  UserCircle,
  Briefcase,
  PartyPopper,
} from "lucide-react";
import { Wishlist, Calendar } from "./Extras";
import Inbox from "./Inbox";
import Profile from "./Profile";
import People from "./People";
import Editor from "./Editor";
import Catalog from "./Catalog";
import Overview from "./Overview";
import Bookings from "./Bookings";
import { ErrorPage } from "./Forms";
const navIcons = {
  overview: LayoutDashboard,
  packages: Package,
  wishlist: Heart,
  bookings: ClipboardList,
  events: PartyPopper,
  calendar: CalendarDays,
  payments: CreditCard,
  transactions: CreditCard,
  managers: Briefcase,
  customers: Users,
  categories: Tags,
  inbox: InboxIcon,
  profile: UserCircle,
};
const routes = {
  customer: ["packages", "wishlist", "bookings", "payments"],
  manager: ["packages", "bookings", "events", "calendar", "payments"],
  admin: [
    "managers",
    "customers",
    "packages",
    "categories",
    "bookings",
    "transactions",
    "inbox",
  ],
};
export default function Dashboard({ user, path }) {
  if (!user)
    return (
      <section className="wrap">
        <a className="button" href="/login">
          Login to access your dashboard →
        </a>
      </section>
    );
  const role = user.role,
    root = "/dashboard/" + role;
  const [, , requested, page = "overview", id, extra] = path.split("/");
  const pages = ["overview", ...routes[role], "profile"];
  if ((requested && requested !== role) || !pages.includes(page))
    return <ErrorPage title="Access denied" />;
  if (extra || (id && page !== "bookings")) return <ErrorPage />;
  return (
    <div className="dashboard">
      <aside className="cp-stack panel">
        <div className="sidebar-profile">
          {user.image ? (
            <img alt="" className="avatar" src={user.image} />
          ) : (
            <span className="avatar-fallback" aria-hidden="true">
              {(user.name || "U")[0].toUpperCase()}
            </span>
          )}
          <div className="min-w-0">
            <h3>{user.name}</h3>
            <small>{role}</small>
          </div>
        </div>
        {pages.map((k) => {
          const Icon = navIcons[k] || LayoutDashboard;
          return (
            <a
              className={k === page ? "active" : ""}
              key={k}
              href={root + (k === "overview" ? "" : "/" + k)}
            >
              <Icon size={17} /> {k}
            </a>
          );
        })}
      </aside>
      <div className="min-w-0">
        {page === "wishlist" ? (
          <Wishlist />
        ) : page === "calendar" ? (
          <Calendar />
        ) : page === "inbox" ? (
          <Inbox />
        ) : page === "overview" ? (
          <Overview root={root} />
        ) : page === "profile" ? (
          <Profile user={user} />
        ) : ["customers", "managers"].includes(page) ? (
          <People role={page.slice(0, -1)} />
        ) : ["packages", "categories"].includes(page) ? (
          role === "customer" ? (
            <Catalog />
          ) : (
            <Editor role={role} category={page === "categories"} />
          )
        ) : (
          <Bookings {...{ role, page, root, id }} />
        )}
      </div>
    </div>
  );
}

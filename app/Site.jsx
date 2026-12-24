"use client";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Toaster } from "react-hot-toast";
import { api } from "./api";
import Updates from "./Updates";
import Nav from "./Nav";
import Footer from "./Footer";
import Auth from "./Auth";
import Home from "./Home";
import Catalog from "./Catalog";
import Details from "./Details";
import Info from "./Info";
import Chat from "./Chat";
import Dashboard from "./Dashboard";
import { Loading, ErrorPage } from "./Forms";
export default function Site() {
  const path = usePathname(),
    [user, set] = useState();
  useEffect(() => {
    api("/auth/get-session")
      .then((s) => (s?.user ? api("/me") : null))
      .then(set)
      .catch(() => set(false));
  }, []);
  if (user === undefined) return <Loading />;
  const dash = /^\/dashboard(\/|$)/.test(path);
  let content;
  if (dash)
    content =
      user === false ? (
        <ErrorPage title="Access denied" />
      ) : (
        <Dashboard {...{ user, path }} />
      );
  else if (path === "/") content = <Home />;
  else if (path === "/packages") content = <Catalog />;
  else if (/^\/packages\/[a-f0-9]{24}$/.test(path))
    content = <Details {...{ path, user }} />;
  else if (["/about", "/contact"].includes(path))
    content = <Info about={path === "/about"} />;
  else if (["/login", "/register"].includes(path))
    content = <Auth signup={path === "/register"} />;
  else content = <ErrorPage />;
  return (
    <>
      <Toaster />
      <Updates user={user} />
      <Nav {...{ path, user }} />
      <main className={dash || path === "/" ? "" : "wrap"}>{content}</main>
      {!dash && <Footer />}
      <Chat />
    </>
  );
}

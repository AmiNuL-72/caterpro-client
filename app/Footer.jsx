import { Brand, links } from "./Nav";
import toast from "react-hot-toast";
export default function Footer() {
  return (
    <footer>
      <div className="wrap grid3">
        <div>
          <Brand />
          <p>Find local caterers for gatherings across Bangladesh.</p>©{" "}
          {new Date().getFullYear()} CaterPro
        </div>
        <div className="stack">
          {Object.entries(links).map(([url, name]) => (
            <a key={url} href={url}>
              {name}
            </a>
          ))}
          <a href="mailto:hello@caterpro.test">hello@caterpro.test</a>
          <div>
            <a href="https://x.com">𝕏</a> ·{" "}
            <a href="https://instagram.com">Instagram</a>
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            toast("Newsletter preview only");
          }}
        >
          <h3>From our kitchen</h3>
          <input type="email" required placeholder="Email address" />
          <button>Subscribe</button>
        </form>
      </div>
    </footer>
  );
}

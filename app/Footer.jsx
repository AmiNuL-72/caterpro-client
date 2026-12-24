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
        <div className="cp-stack">
          {Object.entries(links).map(([url, name]) => (
            <a key={url} href={url}>
              {name}
            </a>
          ))}
          <a href="/contact">Message our Dhaka team</a>
          <div>
            Share on{" "}
            <a
              href="https://x.com/intent/post?url=https%3A%2F%2Fcaterpro-client-teal.vercel.app"
              aria-label="Share on X"
            >
              𝕏
            </a>{" "}
            ·{" "}
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fcaterpro-client-teal.vercel.app">
              Facebook
            </a>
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

import { Brand, links } from "./Nav";
import { api, action } from "./api";
import { Mail, MapPin } from "lucide-react";
export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="grid3">
          <div className="cp-stack">
            <Brand />
            <p className="m-0">
              Trusted catering packages for weddings, corporate events, and
              family gatherings across Bangladesh.
            </p>
            <div className="flex flex-col gap-2 text-sm text-[#c9d8d1]">
              <span className="flex items-center gap-2">
                <MapPin size={15} /> Dhaka, Bangladesh
              </span>
              <a className="flex items-center gap-2" href="/contact">
                <Mail size={15} /> Message our Dhaka team
              </a>
            </div>
          </div>
          <div className="cp-stack">
            <h3>Explore</h3>
            {Object.entries(links).map(([url, name]) => (
              <a key={url} href={url}>
                {name}
              </a>
            ))}
            <a href="/contact?partner=1">Become a catering partner</a>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const email = form.elements.email.value;
              action(
                () => api("/newsletter", "POST", { email }),
                () => form.reset(),
              );
            }}
          >
            <h3>From our kitchen</h3>
            <p className="m-0 text-sm">
              Seasonal menu ideas and new partner highlights.
            </p>
            <input name="email" type="email" required placeholder="Email address" />
            <button>Subscribe</button>
          </form>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} CaterPro. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a
              href="https://x.com/intent/post?url=https%3A%2F%2Fcaterpro-client-as10.vercel.app"
              aria-label="Share on X"
            >
              𝕏
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fcaterpro-client-as10.vercel.app">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

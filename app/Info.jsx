import { api } from "./api";
import { useState } from "react";
import { Form, Field } from "./Forms";
export default function Info({ about }) {
  const [sent, setSent] = useState(false);
  const partner = location.search.includes("partner");
  return (
    <section className="split">
      <img className="cover" src="/1519225421980-715cb0215aed.jpg" />
      {about ? (
        <div>
          <h1>About CaterPro</h1>
          <p>
            From family lunches to wedding feasts, we connect hosts in
            Bangladesh with local catering teams. Every package lists its menu,
            minimum group size and price before you book.
          </p>
          <a className="button" href="/packages">
            Browse packages
          </a>
        </div>
      ) : (
        <div>
          <h2>{partner ? "Become a partner" : "Contact us"}</h2>
          <p>
            {partner
              ? "Register first, then send your business details and account email to the admin team for approval."
              : "Send a message directly to our Dhaka admin team. Include your email for a reply."}
          </p>
          {sent ? (
            <p role="status">Your message reached the CaterPro admin inbox.</p>
          ) : (
            <Form
              label="Send to admin"
              submit={(d) =>
                api("/inquiries", "POST", {
                  ...d,
                  kind: partner ? "Partner" : "Contact",
                })
              }
              done={() => setSent(true)}
            >
              <Field name="email" type="email" />
              <Field name="message" type="textarea" />
            </Form>
          )}
        </div>
      )}
    </section>
  );
}

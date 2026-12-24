import { api } from "./api";
import { useState } from "react";
import { Form, Field } from "./Forms";
export default function Info({ about }) {
  const [sent, setSent] = useState(false);
  const partner = location.search.includes("partner");
  return (
    <section className="split">
      <img
        className="cover"
        src="/1519225421980-715cb0215aed.jpg"
        alt="Prepared banquet table for an event"
      />
      {about ? (
        <div className="panel cp-stack">
          <small>Our story</small>
          <h2 className="m-0">About CaterPro</h2>
          <p className="m-0">
            From family lunches to wedding feasts, we connect hosts in
            Bangladesh with local catering teams. Every package lists its menu,
            minimum group size, and fixed price before you book.
          </p>
          <a className="button w-fit" href="/packages">
            Browse packages
          </a>
        </div>
      ) : (
        <div className="panel cp-stack">
          <div>
            <small>{partner ? "Partner program" : "Get in touch"}</small>
            <h2 className="m-0">
              {partner ? "Become a partner" : "Contact us"}
            </h2>
          </div>
          <p className="m-0 text-sm">
            {partner
              ? "Register first, then send your business details and account email to the admin team for approval."
              : "Send a message directly to our Dhaka admin team. Include your email for a reply."}
          </p>
          {sent ? (
            <div className="price-summary" role="status">
              <strong>Message received</strong>
              <span>Your message reached the CaterPro admin inbox.</span>
            </div>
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

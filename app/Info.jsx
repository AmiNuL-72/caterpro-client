import { Form, Field } from "./Forms";
export default function Info({ about }) {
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
              ? "Register first, then send your business details and account email for admin approval."
              : "Reach our Dhaka team at hello@caterpro.test."}
          </p>
          <Form
            label="Open email draft"
            submit={async (d) => d}
            done={(d) =>
              location.assign(
                "mailto:hello@caterpro.test?subject=" +
                  (partner ? "Partnership" : "Inquiry") +
                  "&body=" +
                  encodeURIComponent(d.email + "\n" + d.message),
              )
            }
          >
            <Field name="email" type="email" />
            <Field name="message" type="textarea" />
          </Form>
        </div>
      )}
    </section>
  );
}

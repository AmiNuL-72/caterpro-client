import { Field, Form } from "./Forms";
import { api } from "./api";
export default function Profile({ user }) {
  return (
    <section className="panel narrow">
      <h2>{user.name}</h2>
      <p>
        {user.email} · {user.role}
      </p>
      <Form submit={(d) => api("/me", "PUT", d)} label="Save profile">
        <Field name="name" value={user.name} />
        <Field
          name="image"
          label="Photo URL"
          optional
          type="url"
          value={user.image}
        />
        <Field name="phone" optional value={user.phone} />
        {user.role === "manager" &&
          ["business", "address", "bio", "logo"].map((k) => (
            <Field
              key={k}
              name={k}
              label={k === "logo" ? "Business image URL" : k}
              optional
              type={k === "logo" ? "url" : "text"}
              value={user[k]}
            />
          ))}
      </Form>
    </section>
  );
}

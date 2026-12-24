import { Form, Field } from "./Forms";
import { api, useData, action } from "./api";
export default function Auth({ signup }) {
  const config = useData("/config");
  const destination = new URLSearchParams(location.search).get("next");
  const target = /^\/packages\/[a-f0-9]{24}$/.test(destination)
    ? destination
    : "/dashboard";
  return (
    <section className="panel narrow cp-stack">
      <div>
        <small>{signup ? "Join CaterPro" : "Account access"}</small>
        <h2 className="m-0">{signup ? "Create account" : "Welcome back"}</h2>
      </div>
      <Form
        label={signup ? "Register" : "Login"}
        submit={(data) =>
          api(
            "/auth/" + (signup ? "sign-up" : "sign-in") + "/email",
            "POST",
            signup && !data.image ? { ...data, image: undefined } : data,
          )
        }
        done={() => location.assign(target)}
      >
        {signup && (
          <>
            <Field name="name" minLength={2} />
            <Field
              name="image"
              label="Profile photo URL (optional)"
              type="url"
              optional
            />
          </>
        )}
        <Field name="email" type="email" />
        <Field name="password" type="password" minLength={8} maxLength={128} />
      </Form>
      {config?.google && (
        <button
          className="secondary w-full"
          onClick={() =>
            action(
              () =>
                api("/auth/sign-in/social", "POST", {
                  provider: "google",
                  callbackURL: location.origin + target,
                }),
              (r) => location.assign(r.url),
            )
          }
        >
          Continue with Google
        </button>
      )}
      <p className="text-center text-sm m-0 pt-2 border-t border-stone-200">
        <a href={signup ? "/login" : "/register"}>
          {signup ? "Already registered? Login" : "New here? Register"}
        </a>
      </p>
    </section>
  );
}

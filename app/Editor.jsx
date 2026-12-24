import { useState } from "react";
import { Form, Field } from "./Forms";
import { action, api, useData } from "./api";
import Catalog from "./Catalog";
import { MenuList } from "./Cards";
export default function Editor({ category, role }) {
  const [item, edit] = useState(),
    [menu, set] = useState([]);
  const categories = useData("/categories");
  const path = category ? "/categories" : "/packages";
  function start(p) {
    edit(p);
    set(p.menu || [{}]);
    window.scrollTo(0, 0);
  }
  function controls(p) {
    return (
      <div className="row">
        <button onClick={() => start(p)}>Edit</button>
        <button
          className="secondary"
          onClick={() =>
            confirm("Delete " + p.name + "?") &&
            action(() => api(path + "/" + p._id, "DELETE"))
          }
        >
          Delete
        </button>
      </div>
    );
  }
  function submit(d) {
    if (!category) {
      d.visible = d.visible === "on";
      d.menu = menu;
    }
    return api(
      path + (item._id ? "/" + item._id : ""),
      item._id ? "PUT" : "POST",
      d,
    );
  }
  return (
    <section>
      {item ? (
        <div className="panel">
          <button onClick={() => edit(null)}>Close editor</button>
          <Form label="Save" submit={submit}>
            <Field name="name" value={item.name} />
            <Field
              name="description"
              type="textarea"
              value={item.description}
            />
            <Field
              name="image"
              label="Image URL or local path"
              value={item.image}
              pattern="https?://.+|/.+"
            />
            {!category && (
              <>
                <label>
                  Category
                  <select name="category" required defaultValue={item.category}>
                    {categories?.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                <Field
                  name="price"
                  label="Price per guest (BDT)"
                  type="number"
                  min="1"
                  max="100000"
                  value={item.price}
                />
                <Field
                  name="min"
                  label="Minimum guests"
                  type="number"
                  min="1"
                  max="100000"
                  value={item.min}
                />
                <Field
                  name="extra"
                  label="Additional information"
                  optional
                  value={item.extra}
                />
                <label>
                  <input
                    type="checkbox"
                    name="visible"
                    defaultChecked={item.visible ?? true}
                  />{" "}
                  Published
                </label>
                <h3>Menu items</h3>
                {menu.map((m, i) => (
                  <div key={i} className="panel cp-stack">
                    {["name", "category", "description", "image"].map((k) => (
                      <label key={k}>
                        {k === "image" ? "Image URL (optional)" : k}
                        <input
                          required={k !== "image"}
                          value={m[k] || ""}
                          onChange={(e) =>
                            set(
                              menu.map((v, j) =>
                                i === j ? { ...v, [k]: e.target.value } : v,
                              ),
                            )
                          }
                        />
                      </label>
                    ))}
                    <button
                      type="button"
                      disabled={menu.length === 1}
                      onClick={() => set(menu.filter((_, j) => i !== j))}
                    >
                      Remove item
                    </button>
                  </div>
                ))}
                <button type="button" onClick={() => set([...menu, {}])}>
                  Add item
                </button>
              </>
            )}
          </Form>
        </div>
      ) : (
        <>
          {(category || role === "manager") && (
            <button onClick={() => start({})}>
              Add {category ? "category" : "package"}
            </button>
          )}
          {category ? (
            <div className="cp-stack">
              {categories?.map((c) => (
                <div className="panel" key={c._id}>
                  <img src={c.image} className="thumb" />
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  {controls(c)}
                </div>
              ))}
            </div>
          ) : (
            <Catalog
              manage
              render={(p) => (
                <>
                  <details>
                    <summary>Menu & details</summary>
                    <MenuList p={p} />
                  </details>
                  {controls(p)}
                </>
              )}
            />
          )}
        </>
      )}
    </section>
  );
}

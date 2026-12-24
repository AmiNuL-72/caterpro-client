import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { api, money } from "./api";
export default function Chat() {
  const [open, toggle] = useState(false),
    [messages, set] = useState([]),
    [busy, wait] = useState(false);
  async function send(e) {
    e.preventDefault();
    const question = e.target.message.value.trim();
    if (!question || busy) return;
    e.target.reset();
    const history = [...messages, { question }];
    set(history);
    wait(true);
    try {
      const result = await api("/chat", "POST", {
        message: history
          .map((m) => m.question)
          .filter(Boolean)
          .join("\n")
          .slice(-1000),
      });
      set([...history, result]);
    } catch (e) {
      set([...history, { answer: e.message }]);
    } finally {
      wait(false);
    }
  }
  return (
    <aside className="chatBox">
      {open && (
        <div className="panel cp-stack">
          <h3>CaterPro Assistant</h3>
          <small>Share event details only. Avoid private information.</small>
          <div
            className="overflow-auto min-h-0"
            aria-live="polite"
            ref={(el) => {
              if (el) el.scrollTop = el.scrollHeight;
            }}
          >
            What’s your event, guest count, budget and food preference?
            {messages.map((m, i) => (
              <div key={i}>
                <p className={m.question ? "font-bold" : ""}>
                  {m.question || m.answer}
                </p>
                {m.matches?.map((p) => (
                  <a className="block" key={p._id} href={"/packages/" + p._id}>
                    {p.name} · {money(p.price)}/guest · Min {p.min}
                    {p.total && (
                      <strong className="block">
                        {m.guests} guests · {money(p.total)} total
                      </strong>
                    )}
                  </a>
                ))}
              </div>
            ))}
            {busy && "Searching menus…"}
          </div>
          <form className="row" onSubmit={send}>
            <input
              name="message"
              placeholder="Ask about catering"
              required
              maxLength={1000}
            />
            <button disabled={busy}>Send</button>
          </form>
        </div>
      )}
      <button aria-label="CaterPro Assistant" onClick={() => toggle(!open)}>
        {open ? <X /> : <Sparkles />}
      </button>
    </aside>
  );
}

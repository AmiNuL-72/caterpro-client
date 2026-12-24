import { useState } from "react";
import { X, Send } from "lucide-react";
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
        <div className="panel">
          <div className="chat-head">
            <div>
              <h3>CaterPro Assistant</h3>
              <small>Share event details only. Avoid private info.</small>
            </div>
            <button
              className="bg-white/10 text-white p-2 rounded-lg hover:bg-white/20"
              aria-label="Close assistant"
              onClick={() => toggle(false)}
            >
              <X size={16} />
            </button>
          </div>
          <div
            className="chat-body"
            aria-live="polite"
            ref={(el) => {
              if (el) el.scrollTop = el.scrollHeight;
            }}
          >
            <div className="chat-bubble bot">
              What’s your event, guest count, budget, and food preference?
            </div>
            {messages.map((m, i) => (
              <div key={i} className="flex flex-col">
                <div
                  className={"chat-bubble " + (m.question ? "user" : "bot")}
                >
                  {m.question || m.answer}
                </div>
                {m.matches?.map((p) => (
                  <a className="chat-match" key={p._id} href={"/packages/" + p._id}>
                    <strong>{p.name}</strong>
                    <div className="text-xs text-[#52675f]">
                      {money(p.price)}/guest · Min {p.min}
                    </div>
                    {p.total && (
                      <div className="text-xs font-bold text-[#103f33] mt-0.5">
                        {m.guests} guests · {money(p.total)} total
                      </div>
                    )}
                  </a>
                ))}
              </div>
            ))}
            {busy && (
              <div className="chat-bubble bot text-[#52675f]">
                Searching menus…
              </div>
            )}
          </div>
          <form className="chat-form" onSubmit={send}>
            <input
              name="message"
              placeholder="Ask about catering"
              required
              maxLength={1000}
            />
            <button disabled={busy} aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
      <button
        className="ai-fab"
        aria-label="CaterPro Assistant"
        onClick={() => toggle(!open)}
      >
        {open ? <X size={20} /> : <span>[Ai]</span>}
      </button>
    </aside>
  );
}

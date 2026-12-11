import { useState } from "react";
import { C, inputStyle, btnStyle } from "../theme.js";
import { api } from "../api.js";
import { Modal, Field } from "./ui.jsx";
import { credentialProblem, PASSWORD_MIN } from "../utils/credential.js";

/* The signed-in login changes its own PIN or password. Checked here and again by the server with the
   same rule (utils/credential.js). */
export default function ChangePassword({ onClose }) {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const problem = next ? credentialProblem(next) : "";
  const blocked = busy || done || !current || !next || !!problem;

  async function handleSubmit(e) {
    e.preventDefault();
    if (blocked) return;
    setBusy(true);
    setError("");
    try {
      await api("/password", { method: "POST", body: { current, next } });
      setDone(true);
      setTimeout(onClose, 1200);
    } catch (err) {
      setError(err.message || "Could not change it. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal title="Change PIN or password" onClose={onClose} width={420}>
      <form onSubmit={handleSubmit} style={{ background: C.card, border: `1px solid ${C.line}`, borderRadius: 12, padding: 16 }}>
        <Field label="Current PIN or password">
          <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)}
            autoFocus autoComplete="current-password" style={inputStyle} />
        </Field>
        <Field label="New PIN or password">
          <input type="password" value={next} onChange={(e) => setNext(e.target.value)} placeholder="6-digit PIN or password"
            autoComplete="new-password" style={inputStyle} />
        </Field>
        <div style={{ fontSize: 11.5, color: problem ? C.red : C.sub, fontWeight: problem ? 600 : 400, marginBottom: 12 }}>
          {problem || `A 6-digit PIN, or a password of at least ${PASSWORD_MIN} characters.`}
        </div>
        {error && (
          <div style={{ background: "#FCEAEA", color: C.red, fontSize: 12.5, fontWeight: 600, padding: "8px 12px", borderRadius: 8, marginBottom: 12 }}>{error}</div>
        )}
        {done && (
          <div style={{ background: "#E9F6EF", color: C.green, fontSize: 12.5, fontWeight: 600, padding: "8px 12px", borderRadius: 8, marginBottom: 12 }}>
            Changed. Use the new PIN or password next time you sign in.
          </div>
        )}
        <button type="submit" disabled={blocked}
          style={{ ...btnStyle(C.navy), width: "100%", padding: "10px 0", opacity: blocked ? 0.55 : 1, cursor: blocked ? "not-allowed" : "pointer" }}>
          {busy ? "Saving…" : "Save"}
        </button>
      </form>
    </Modal>
  );
}

/* ---------- what a login may sign in with ----------
   A 6-digit PIN or a password; both are stored the same way (one bcrypt hash). The server and the
   change screen check a new one with the same rule: a PIN may not be one digit repeated or a straight
   run up or down (111111, 123456, 654321); anything that is not a PIN is a password of at least
   PASSWORD_MIN characters. */
export const PASSWORD_MIN = 8;

export const isPin = (value) => /^\d{6}$/.test(String(value));

/* "" when the value may be set, otherwise what is wrong with it. */
export function credentialProblem(value) {
  const v = String(value || "");
  if (isPin(v)) {
    const steps = new Set([...v].slice(1).map((d, i) => Number(d) - Number(v[i])));
    const step = steps.size === 1 ? [...steps][0] : null;
    return step === 0 || step === 1 || step === -1
      ? "That PIN is too easy to guess — avoid the same digit repeated or a run like 123456."
      : "";
  }
  return v.length < PASSWORD_MIN ? `Use a 6-digit PIN, or a password of at least ${PASSWORD_MIN} characters.` : "";
}

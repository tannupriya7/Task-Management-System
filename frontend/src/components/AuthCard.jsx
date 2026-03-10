import React, { useMemo, useState } from "react";

export function AuthCard({ mode, onSubmit, onModeChange }) {
  const isSignup = mode === "signup";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canSubmit = useMemo(() => {
    if (!email.trim() || !password) return false;
    if (isSignup && !name.trim()) return false;
    return true;
  }, [email, password, name, isSignup]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setBusy(true);
    try {
      await onSubmit({ name, email, password });
      setSuccess("Authenticated successfully.");
    } catch (e2) {
      setError(e2.message || "Authentication failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid">
      <div className="card">
        <div className="stack">
          <div className="rowBetween">
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{isSignup ? "Create account" : "Welcome back"}</div>
              <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>
                {isSignup ? "Sign up to start tracking tasks." : "Log in to view your dashboard."}
              </div>
            </div>
            <span className="pill">
              <span className={`pillDot ${isSignup ? "primary" : "ok"}`} />
              {isSignup ? "Signup" : "Login"}
            </span>
          </div>

          {error ? <div className="err">{error}</div> : null}
          {success ? <div className="success">{success}</div> : null}

          <form className="stack" onSubmit={handleSubmit}>
            {isSignup ? (
              <div>
                <label>Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
            ) : null}
            <div>
              <label>Email</label>
              <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isSignup ? "Min 8 characters" : "Your password"}
              />
            </div>
            <button className="btnPrimary" disabled={!canSubmit || busy}>
              {busy ? "Please wait..." : isSignup ? "Create account" : "Login"}
            </button>
          </form>

          <div className="muted" style={{ fontSize: 13 }}>
            {isSignup ? "Already have an account?" : "New here?"}{" "}
            <button
              type="button"
              className="btnGhost"
              onClick={() => onModeChange(isSignup ? "login" : "signup")}
              style={{ padding: 0, border: "none", textDecoration: "underline" }}
            >
              Switch to {isSignup ? "Login" : "Signup"}
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: 10 }}>What you can do</div>
        <div className="stack" style={{ gap: 8 }}>
          <div className="row">
            <span className="pillDot ok" />
            <div>
              <div style={{ fontWeight: 650 }}>Create & edit tasks</div>
              <div className="muted" style={{ fontSize: 12 }}>Title + optional description</div>
            </div>
          </div>
          <div className="row">
            <span className="pillDot primary" />
            <div>
              <div style={{ fontWeight: 650 }}>Mark completed</div>
              <div className="muted" style={{ fontSize: 12 }}>Separate pending vs completed</div>
            </div>
          </div>
          <div className="row">
            <span className="pillDot" style={{ background: "var(--danger)" }} />
            <div>
              <div style={{ fontWeight: 650 }}>Delete tasks</div>
              <div className="muted" style={{ fontSize: 12 }}>Only you can access your tasks</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


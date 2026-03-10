import React, { useEffect, useMemo, useState } from "react";
import { api, getStoredUser, getToken, setStoredUser, setToken } from "./lib/api.js";
import { AuthCard } from "./components/AuthCard.jsx";
import { Dashboard } from "./components/Dashboard.jsx";

export function App() {
  const [token, setTokenState] = useState(() => getToken());
  const [user, setUser] = useState(() => getStoredUser());
  const [authMode, setAuthMode] = useState("login");

  const isAuthed = useMemo(() => Boolean(token && user?.id), [token, user]);

  useEffect(() => {
    setToken(token);
    setStoredUser(user);
  }, [token, user]);

  async function handleAuthSubmit(values) {
    const res = authMode === "signup" ? await api.signup(values) : await api.login(values);
    setTokenState(res.token);
    setUser(res.user);
  }

  function handleLogout() {
    setTokenState(null);
    setUser(null);
    setAuthMode("login");
  }

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="logo" />
          <div>
            <h1>Personal Task Manager</h1>
            <div className="sub">Secure tasks with JWT + MongoDB</div>
          </div>
        </div>
        {isAuthed ? (
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <span className="pill">
              <span className="pillDot ok" />
              {user.name}
            </span>
            <button className="btnGhost" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button
              className={authMode === "login" ? "btnPrimary" : ""}
              onClick={() => setAuthMode("login")}
            >
              Login
            </button>
            <button
              className={authMode === "signup" ? "btnPrimary" : ""}
              onClick={() => setAuthMode("signup")}
            >
              Signup
            </button>
          </div>
        )}
      </div>

      <div className="panel">
        <div className="panelBody">
          {isAuthed ? (
            <Dashboard token={token} />
          ) : (
            <AuthCard mode={authMode} onSubmit={handleAuthSubmit} onModeChange={setAuthMode} />
          )}
        </div>
      </div>
    </div>
  );
}


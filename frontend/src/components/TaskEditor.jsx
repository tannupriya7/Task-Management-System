import React, { useMemo, useState } from "react";

export function TaskEditor({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const canSave = useMemo(() => title.trim().length > 0 && !busy, [title, busy]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim() });
      setTitle("");
      setDescription("");
    } catch (e2) {
      setError(e2.message || "Failed to create task");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="panel" style={{ background: "rgba(12,22,43,.35)" }}>
      <div className="panelHeader">
        <div className="rowBetween">
          <div style={{ fontWeight: 750 }}>New task</div>
          <span className="pill">
            <span className="pillDot ok" />
            Create
          </span>
        </div>
      </div>
      <div className="panelBody">
        {error ? <div className="err" style={{ marginBottom: 10 }}>{error}</div> : null}
        <form className="stack" onSubmit={handleSubmit}>
          <div>
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Finish internship report" />
          </div>
          <div>
            <label>Description (optional)</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Any details…"
            />
          </div>
          <button className="btnPrimary" disabled={!canSave}>
            {busy ? "Saving..." : "Add task"}
          </button>
        </form>
      </div>
    </div>
  );
}


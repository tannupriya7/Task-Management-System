import React, { useMemo, useState } from "react";

function fmtDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "";
  }
}

export function TaskList({ tasks, onToggle, onDelete, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [busyId, setBusyId] = useState(null);

  const emptyText = useMemo(() => "No tasks yet. Add one from the left panel.", []);

  function startEdit(task) {
    setEditingId(task._id);
    setEditTitle(task.title || "");
    setEditDescription(task.description || "");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  }

  async function saveEdit(taskId) {
    setBusyId(taskId);
    try {
      await onUpdate(taskId, { title: editTitle.trim(), description: editDescription.trim() });
      cancelEdit();
    } finally {
      setBusyId(null);
    }
  }

  async function doToggle(task) {
    setBusyId(task._id);
    try {
      await onToggle(task);
    } finally {
      setBusyId(null);
    }
  }

  async function doDelete(taskId) {
    setBusyId(taskId);
    try {
      await onDelete(taskId);
    } finally {
      setBusyId(null);
    }
  }

  if (!tasks?.length) return <div className="muted">{emptyText}</div>;

  return (
    <div className="tasks">
      {tasks.map((t) => {
        const isEditing = editingId === t._id;
        const isBusy = busyId === t._id;
        return (
          <div className={`task ${t.completed ? "completed" : ""}`} key={t._id}>
            <div className="rowBetween" style={{ gap: 12, alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                {isEditing ? (
                  <div className="stack">
                    <div>
                      <label>Title</label>
                      <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                    </div>
                    <div>
                      <label>Description</label>
                      <textarea value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="taskTitle">{t.title}</div>
                    {t.description ? <div className="taskMeta">{t.description}</div> : null}
                    <div className="taskMeta">
                      {t.completed ? "Completed" : "Pending"} • Created {fmtDate(t.createdAt)}
                    </div>
                  </>
                )}
              </div>

              <div className="row" style={{ flexWrap: "wrap", justifyContent: "flex-end" }}>
                {isEditing ? (
                  <>
                    <button className="btnPrimary" disabled={isBusy || !editTitle.trim()} onClick={() => saveEdit(t._id)}>
                      {isBusy ? "Saving..." : "Save"}
                    </button>
                    <button className="btnGhost" disabled={isBusy} onClick={cancelEdit}>
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button className="btnPrimary" disabled={isBusy} onClick={() => doToggle(t)}>
                      {isBusy ? "Working..." : t.completed ? "Mark pending" : "Mark done"}
                    </button>
                    <button className="btnGhost" disabled={isBusy} onClick={() => startEdit(t)}>
                      Edit
                    </button>
                    <button className="btnDanger" disabled={isBusy} onClick={() => doDelete(t._id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}


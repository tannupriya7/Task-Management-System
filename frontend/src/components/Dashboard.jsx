import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api.js";
import { TaskEditor } from "./TaskEditor.jsx";
import { TaskList } from "./TaskList.jsx";

export function Dashboard({ token }) {
  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [tasks, setTasks] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const counts = useMemo(() => {
    const pending = tasks.filter((t) => !t.completed).length;
    const completed = tasks.filter((t) => t.completed).length;
    return { pending, completed, total: tasks.length };
  }, [tasks]);

  async function load() {
    setError("");
    setBusy(true);
    try {
      const completedQuery = filter === "all" ? undefined : filter === "completed";
      const res = await api.listTasks(token, completedQuery);
      setTasks(res.tasks);
    } catch (e) {
      setError(e.message || "Failed to load tasks");
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function handleCreate(values) {
    const res = await api.createTask(token, values);
    setTasks((prev) => [res.task, ...prev]);
  }

  async function handleToggle(task) {
    const res = await api.updateTask(token, task._id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t._id === task._id ? res.task : t)));
  }

  async function handleUpdate(taskId, values) {
    const res = await api.updateTask(token, taskId, values);
    setTasks((prev) => prev.map((t) => (t._id === taskId ? res.task : t)));
  }

  async function handleDelete(taskId) {
    await api.deleteTask(token, taskId);
    setTasks((prev) => prev.filter((t) => t._id !== taskId));
  }

  return (
    <div className="grid">
      <div className="card">
        <div className="rowBetween" style={{ marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Your dashboard</div>
            <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>
              Filter and manage tasks securely.
            </div>
          </div>
          <span className="pill">
            <span className="pillDot ok" />
            {counts.pending} pending • {counts.completed} done
          </span>
        </div>

        <div className="stack">
          <div className="row" style={{ flexWrap: "wrap" }}>
            <button className={filter === "all" ? "btnPrimary" : ""} onClick={() => setFilter("all")}>
              All
            </button>
            <button className={filter === "pending" ? "btnPrimary" : ""} onClick={() => setFilter("pending")}>
              Pending
            </button>
            <button
              className={filter === "completed" ? "btnPrimary" : ""}
              onClick={() => setFilter("completed")}
            >
              Completed
            </button>
            <button className="btnGhost" onClick={load} style={{ marginLeft: "auto" }}>
              Refresh
            </button>
          </div>

          <TaskEditor onCreate={handleCreate} />
        </div>
      </div>

      <div className="card">
        <div className="rowBetween" style={{ marginBottom: 10 }}>
          <div style={{ fontWeight: 800, fontSize: 16 }}>Tasks</div>
          <span className="pill">
            <span className="pillDot primary" />
            {busy ? "Loading..." : `${counts.total} total`}
          </span>
        </div>

        {error ? <div className="err" style={{ marginBottom: 10 }}>{error}</div> : null}

        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      </div>
    </div>
  );
}


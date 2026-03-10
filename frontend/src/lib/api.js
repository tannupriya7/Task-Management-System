const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export function getToken() {
  return localStorage.getItem("tm_token");
}

export function setToken(token) {
  if (token) localStorage.setItem("tm_token", token);
  else localStorage.removeItem("tm_token");
}

export function getStoredUser() {
  const raw = localStorage.getItem("tm_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) localStorage.setItem("tm_user", JSON.stringify(user));
  else localStorage.removeItem("tm_user");
}

async function request(path, { method = "GET", body, token } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  const contentType = res.headers.get("content-type") || "";
  const payload = contentType.includes("application/json") ? await res.json() : null;
  if (!res.ok) {
    const msg = payload?.message || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    err.payload = payload;
    throw err;
  }
  return payload;
}

export const api = {
  signup: (data) => request("/api/auth/signup", { method: "POST", body: data }),
  login: (data) => request("/api/auth/login", { method: "POST", body: data }),
  listTasks: (token, completed) => {
    const q = completed === undefined ? "" : `?completed=${completed}`;
    return request(`/api/tasks${q}`, { token });
  },
  createTask: (token, data) => request("/api/tasks", { method: "POST", body: data, token }),
  updateTask: (token, id, data) => request(`/api/tasks/${id}`, { method: "PATCH", body: data, token }),
  deleteTask: (token, id) => request(`/api/tasks/${id}`, { method: "DELETE", token })
};


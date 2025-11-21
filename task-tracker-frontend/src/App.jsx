import { useEffect, useState } from "react";
import Layout from "./components/Layout.jsx";
import TaskList from "./components/TaskList.jsx";
import TaskForm from "./components/TaskForm.jsx";
import {
  getTasks,
  createTask,
  completeTask,
  deleteTask,
} from "./api/tasksApi.js";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTasks() {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load tasks from API.");
    } finally {
      setInitialLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(payload) {
    setLoading(true);
    setError("");
    try {
      const created = await createTask(payload);
      setTasks((prev) => [...prev, created]);
    } catch (err) {
      console.error(err);
      setError("Failed to create task.");
      throw err; // allow form to handle local error as well
    } finally {
      setLoading(false);
    }
  }

  async function handleComplete(id) {
    setLoading(true);
    setError("");
    try {
      const updated = await completeTask(id);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
      );
    } catch (err) {
      console.error(err);
      setError("Failed to complete task.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    setLoading(true);
    setError("");
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete task.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Layout>
      {error && (
        <p style={{ color: "#f97316", fontSize: "0.8rem", marginBottom: "0.5rem" }}>
          {error}
        </p>
      )}

      {initialLoading ? (
        <p>Loading tasks…</p>
      ) : (
        <div className="task-layout">
          <section className="card">
            <h2>Your Tasks</h2>
            <TaskList
              tasks={tasks}
              onComplete={handleComplete}
              onDelete={handleDelete}
              loading={loading}
            />
          </section>

          <section className="card">
            <h2>Add New Task</h2>
            <TaskForm onCreate={handleCreate} loading={loading} />
          </section>
        </div>
      )}
    </Layout>
  );
}


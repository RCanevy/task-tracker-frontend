import { useState } from "react";

const initialForm = {
  title: "",
  description: "",
  dueDate: "",
};

export default function TaskForm({ onCreate, loading }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      dueDate: form.dueDate || null,
    };

    try {
      await onCreate(payload);
      setForm(initialForm);
    } catch (err) {
      setError("Failed to create task.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Write portfolio README"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          rows="3"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details…"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Due date</label>
        <input
          id="dueDate"
          type="date"
          name="dueDate"
          value={form.dueDate}
          onChange={handleChange}
          disabled={loading}
        />
      </div>

      {error && (
        <p style={{ color: "#f97316", fontSize: "0.8rem", marginTop: 0 }}>
          {error}
        </p>
      )}

      <div className="form-actions">
        <button
          type="submit"
          className="primary"
          disabled={loading}
        >
          Add task
        </button>
      </div>
    </form>
  );
}

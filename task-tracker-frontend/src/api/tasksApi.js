// src/api/tasksApi.js
// --------------------------------------------------------
// CENTRAL API CLIENT FOR TASK ENDPOINTS
// React will import these functions to talk to your backend.
// --------------------------------------------------------

import axios from "axios";

// Create a reusable axios client with the base URL coming from .env.local
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// --------------------------------------------------------
// GET /tasks
// Fetch all existing tasks from the backend API.
// --------------------------------------------------------
export async function getTasks() {
  const response = await api.get("/tasks");
  return response.data;
}

// --------------------------------------------------------
// POST /tasks
// Create a new task.
//
// task = {
//   title: string,
//   description: string | null,
//   dueDate: string | null (YYYY-MM-DD)
// }
// --------------------------------------------------------
export async function createTask(task) {
  const response = await api.post("/tasks", task);
  return response.data;
}

// --------------------------------------------------------
// PUT /tasks/:id/complete
// Mark a specific task as completed.
// --------------------------------------------------------
export async function completeTask(id) {
  const response = await api.put(`/tasks/${id}/complete`);
  return response.data;
}

// --------------------------------------------------------
// DELETE /tasks/:id
// Remove a task permanently.
// --------------------------------------------------------
export async function deleteTask(id) {
  await api.delete(`/tasks/${id}`);
}


// src/__tests__/TaskList.test.jsx
// Basic test to ensure TaskList renders tasks correctly

import { render, screen } from "@testing-library/react";
import TaskList from "../components/TaskList.jsx";

describe("TaskList", () => {
  it("shows a message when there are no tasks", () => {
    render(
      <TaskList
        tasks={[]}        // no tasks
        onComplete={() => {}}
        onDelete={() => {}}
        loading={false}
      />
    );

    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });

  it("renders tasks when provided", () => {
    const tasks = [
      { id: 1, title: "Task A", description: "Desc A", status: "Open" },
      { id: 2, title: "Task B", description: "Desc B", status: "Completed" },
    ];

    render(
      <TaskList
        tasks={tasks}
        onComplete={() => {}}
        onDelete={() => {}}
        loading={false}
      />
    );

    expect(screen.getByText("Task A")).toBeInTheDocument();
    expect(screen.getByText("Task B")).toBeInTheDocument();
  });
});

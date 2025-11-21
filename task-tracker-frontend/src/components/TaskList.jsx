import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onComplete, onDelete, loading }) {
  if (!tasks.length) {
    return <p>No tasks yet. Add your first one on the right.</p>;
  }

  return (
    <ul className="task-list" aria-label="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onComplete={onComplete}
          onDelete={onDelete}
          loading={loading}
        />
      ))}
    </ul>
  );
}

export default function TaskItem({ task, onComplete, onDelete, loading }) {
    const isComplete = task.isComplete;

  
    return (
      <li className="task-item">
        <div className="task-main">
          <div className="task-title">
            {task.title}{" "}
            <span className={`badge ${isComplete ? "badge-complete" : "badge-open"}`}>
                {isComplete ? "Completed" : "Open"}
            </span>
          </div>
          {task.description && (
            <div className="task-meta">{task.description}</div>
          )}
          {task.dueDate && (
            <div className="task-meta">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
        </div>
  
        <div className="task-actions">
          {!isComplete && (
            <button
              type="button"
              className="primary"
              disabled={loading}
              onClick={() => onComplete(task.id)}
            >
              Mark done
            </button>
          )}
          <button
            type="button"
            className="danger"
            disabled={loading}
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </li>
    );
  }
  
import "../styles/TaskItem.css";

const CalendarIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const TrashIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

function TaskItem({ task, onToggleComplete, onDeleteTask, getDayName }) {
  const handleCheckboxClick = (e) => {
    e.stopPropagation();
    onToggleComplete(task.id, task.project);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDeleteTask(task.id, task.project);
  };

  return (
    <div className={`task-item ${task.completed ? "completed-item" : ""}`}>
      <button
        className={`task-checkbox ${task.completed ? "checked" : ""}`}
        onClick={handleCheckboxClick}
        title={task.completed ? "완료 취소" : "완료 표시"}
      />
      <div className="task-body">
        <div className="task-title">{task.title}</div>
        {task.description && (
          <div className="task-description">{task.description}</div>
        )}
        {task.dueDate && (
          <div className="task-meta">
            <span className="task-due-tag">
              <CalendarIcon />
              {getDayName(task.dueDate)}
            </span>
          </div>
        )}
      </div>
      <button
        className="task-delete-btn"
        onClick={handleDeleteClick}
        title="삭제"
      >
        <TrashIcon />
      </button>
    </div>
  );
}

export default TaskItem;

import { useState } from "react";
import "../styles/TaskList.css";
import TaskItem from "./TaskItem";
import AddTaskForm from "./AddTaskForm";

function TaskList({
  tasks,
  activeProject,
  projects,
  onAddTask,
  onToggleComplete,
  onDeleteTask,
  getDayName,
  isFilterView,
}) {
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (taskData) => {
    onAddTask(taskData);
    setShowForm(false);
  };

  if (isFilterView) {
    return (
      <div className="task-list-container">
        <div className="task-list-empty">
          <div className="task-list-empty-icon">🏷️</div>
          <p>필터 & 라벨 기능은 준비 중입니다</p>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      {tasks.length === 0 && !showForm ? (
        <div className="task-list-empty">
          <div className="task-list-empty-icon">✓</div>
          <p>작업이 없습니다. 새 작업을 추가해 보세요!</p>
        </div>
      ) : (
        <div>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleComplete={onToggleComplete}
              onDeleteTask={onDeleteTask}
              getDayName={getDayName}
            />
          ))}
        </div>
      )}

      {showForm ? (
        <AddTaskForm
          onAdd={handleAdd}
          onCancel={() => setShowForm(false)}
          defaultProject={activeProject}
          projects={projects}
        />
      ) : (
        <button
          className="task-add-inline-btn"
          onClick={() => setShowForm(true)}
        >
          <span className="plus-icon">＋</span>
          <span>작업 추가</span>
        </button>
      )}
    </div>
  );
}

export default TaskList;

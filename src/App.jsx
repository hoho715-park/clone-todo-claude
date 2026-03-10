import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import TaskList from "./components/TaskList";

const getDayName = (date) => {
  const days = [
    "일요일",
    "월요일",
    "화요일",
    "수요일",
    "목요일",
    "금요일",
    "토요일",
  ];
  return days[new Date(date).getDay()];
};

const initialTasks = {
  관리함: [
    {
      id: 1,
      title: "할 일 예시 1",
      description: "",
      dueDate: "2025-03-06",
      priority: "보통",
      completed: false,
      project: "관리함",
    },
    {
      id: 2,
      title: "할 일 예시 2",
      description: "",
      dueDate: "2025-03-07",
      priority: "보통",
      completed: false,
      project: "관리함",
    },
  ],
  "시작하기 👋": Array.from({ length: 13 }, (_, i) => ({
    id: 100 + i,
    title: `시작하기 예시 ${i + 1}`,
    description: "",
    dueDate: "",
    priority: "보통",
    completed: false,
    project: "시작하기 👋",
  })),
};

const MENU_ITEMS = [
  { id: "관리함", label: "관리함", icon: "📥" },
  { id: "오늘", label: "오늘", icon: "📅" },
  { id: "다음", label: "다음", icon: "📋" },
  { id: "필터 & 라벨", label: "필터 & 라벨", icon: "🏷️" },
  { id: "완료한 작업", label: "완료한 작업", icon: "✅" },
];

const PROJECTS = ["시작하기 👋"];

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeMenu, setActiveMenu] = useState("관리함");
  const [completedTasks, setCompletedTasks] = useState([]);
  const [nextId, setNextId] = useState(200);

  const getVisibleTasks = () => {
    if (activeMenu === "완료한 작업") return completedTasks;
    if (activeMenu === "오늘") {
      const today = new Date().toISOString().split("T")[0];
      return Object.values(tasks)
        .flat()
        .filter((t) => t.dueDate === today);
    }
    if (activeMenu === "다음") {
      const today = new Date().toISOString().split("T")[0];
      return Object.values(tasks)
        .flat()
        .filter((t) => t.dueDate > today);
    }
    if (activeMenu === "필터 & 라벨") return [];
    return tasks[activeMenu] || [];
  };

  const handleAddTask = (taskData) => {
    const newTask = {
      id: nextId,
      ...taskData,
      completed: false,
      project: taskData.project || activeMenu,
    };
    setNextId((prev) => prev + 1);
    setTasks((prev) => {
      const project = newTask.project;
      return { ...prev, [project]: [...(prev[project] || []), newTask] };
    });
  };

  const handleToggleComplete = (taskId, project) => {
    setTasks((prev) => {
      const projectTasks = prev[project] || [];
      const task = projectTasks.find((t) => t.id === taskId);
      if (!task) return prev;
      const updated = { ...task, completed: !task.completed };
      if (updated.completed) {
        setCompletedTasks((c) => [...c, updated]);
        return {
          ...prev,
          [project]: projectTasks.filter((t) => t.id !== taskId),
        };
      }
      return {
        ...prev,
        [project]: projectTasks.map((t) => (t.id === taskId ? updated : t)),
      };
    });
  };

  const handleDeleteTask = (taskId, project) => {
    setTasks((prev) => ({
      ...prev,
      [project]: (prev[project] || []).filter((t) => t.id !== taskId),
    }));
  };

  const getBadge = (menuId) => {
    if (menuId === "완료한 작업") return completedTasks.length || null;
    if (tasks[menuId]) return tasks[menuId].length || null;
    return null;
  };

  return (
    <div className="app-layout">
      <Sidebar
        menuItems={MENU_ITEMS}
        projects={PROJECTS}
        activeMenu={activeMenu}
        onMenuChange={setActiveMenu}
        getBadge={getBadge}
        projectCounts={PROJECTS.reduce(
          (acc, p) => ({ ...acc, [p]: (tasks[p] || []).length }),
          {},
        )}
      />
      <main className="main-content">
        <h1 className="page-title">{activeMenu}</h1>
        <TaskList
          tasks={getVisibleTasks()}
          activeProject={activeMenu}
          projects={["관리함", ...PROJECTS]}
          onAddTask={handleAddTask}
          onToggleComplete={handleToggleComplete}
          onDeleteTask={handleDeleteTask}
          getDayName={getDayName}
          isFilterView={activeMenu === "필터 & 라벨"}
        />
      </main>
    </div>
  );
}

export default App;

import "../styles/Sidebar.css";

const VoiceIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="22" />
    <line x1="8" y1="22" x2="16" y2="22" />
  </svg>
);

const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const BellIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const LayoutIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
  </svg>
);

const ChevronDown = () => (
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
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const MenuIcon = ({ menuId }) => {
  const today = new Date().getDate();
  switch (menuId) {
    case "관리함":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
          <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
      );
    case "오늘":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <text
            x="12"
            y="19"
            textAnchor="middle"
            fontSize="8"
            fontWeight="bold"
            fill="currentColor"
            stroke="none"
          >
            {today}
          </text>
        </svg>
      );
    case "다음":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "필터 & 라벨":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
      );
    case "완료한 작업":
      return (
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    default:
      return <span style={{ fontSize: "14px" }}>📌</span>;
  }
};

function Sidebar({
  menuItems,
  projects,
  activeMenu,
  onMenuChange,
  getBadge,
  projectCounts,
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <div className="profile-left">
          <div className="profile-avatar">박</div>
          <span className="profile-name">
            박성진 <ChevronDown />
          </span>
        </div>
        <div className="profile-actions">
          <button className="profile-icon-btn" title="알림">
            <BellIcon />
          </button>
          <button className="profile-icon-btn" title="레이아웃">
            <LayoutIcon />
          </button>
        </div>
      </div>

      <button
        className="sidebar-add-btn"
        onClick={() => onMenuChange("관리함")}
      >
        <span className="add-btn-icon">+</span>
        <span className="add-btn-label">작업 추가</span>
        <span className="add-btn-voice">
          <VoiceIcon />
        </span>
      </button>

      <button className="sidebar-search-btn">
        <SearchIcon />
        <span>검색</span>
      </button>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const badge = getBadge(item.id);
          return (
            <div
              key={item.id}
              className={`sidebar-menu-item ${activeMenu === item.id ? "active" : ""}`}
              onClick={() => onMenuChange(item.id)}
            >
              <span className="menu-item-icon">
                <MenuIcon menuId={item.id} />
              </span>
              <span className="menu-item-label">{item.label}</span>
              {badge !== null && badge > 0 && (
                <span className="menu-item-badge">{badge}</span>
              )}
            </div>
          );
        })}
      </nav>

      <div className="sidebar-section-label">프로젝트</div>
      {projects.map((project) => (
        <div
          key={project}
          className={`sidebar-project-item ${activeMenu === project ? "active" : ""}`}
          onClick={() => onMenuChange(project)}
        >
          <span className="project-hash">#</span>
          <span className="project-label">{project}</span>
          {projectCounts[project] > 0 && (
            <span className="project-count">{projectCounts[project]}</span>
          )}
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;

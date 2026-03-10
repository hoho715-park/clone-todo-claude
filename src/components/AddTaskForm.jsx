import { useState, useRef, useEffect } from "react";
import "../styles/AddTaskForm.css";

const CalIcon = () => (
  <svg
    width="13"
    height="13"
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

const AttachIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
  </svg>
);

const FlagIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" y1="22" x2="4" y2="15" />
  </svg>
);

const BellIcon = () => (
  <svg
    width="13"
    height="13"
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

const VoiceIcon = () => (
  <svg
    width="14"
    height="14"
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

const getDayName = (dateStr) => {
  if (!dateStr) return "";
  const days = [
    "일요일",
    "월요일",
    "화요일",
    "수요일",
    "목요일",
    "금요일",
    "토요일",
  ];
  return days[new Date(dateStr).getDay()];
};

function AddTaskForm({ onAdd, onCancel, defaultProject, projects }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("보통");
  const [project, setProject] = useState(
    defaultProject || projects[0] || "관리함",
  );

  const titleRef = useRef(null);
  const dateInputRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    if (!title.trim()) return;
    onAdd({
      title: title.trim(),
      description: description.trim(),
      dueDate,
      priority,
      project,
    });
    setTitle("");
    setDescription("");
    setDueDate("");
    setPriority("보통");
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape") onCancel();
  };

  const handleDateBtnClick = () => {
    dateInputRef.current?.showPicker?.();
    dateInputRef.current?.click();
  };

  return (
    <div className="add-task-form">
      <div className="form-input-area">
        <div className="form-title-row">
          <input
            ref={titleRef}
            className="form-title-input"
            placeholder="작업 이름"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleTitleKeyDown}
          />
          <button className="form-voice-btn" title="음성 입력">
            <VoiceIcon />
            <span>음성 작업 추가</span>
          </button>
        </div>
        <textarea
          className="form-desc-input"
          placeholder="설명"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={1}
        />
      </div>

      <div className="form-options-row">
        <button
          className={`form-option-btn ${dueDate ? "has-value" : ""}`}
          onClick={handleDateBtnClick}
          title="날짜 설정"
        >
          <CalIcon />
          {dueDate ? getDayName(dueDate) : "날짜"}
        </button>
        <input
          ref={dateInputRef}
          type="date"
          className="hidden-date-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <button className="form-option-btn" title="파일 첨부">
          <AttachIcon />
          첨부
        </button>
        <button className="form-option-btn" title="우선순위 설정">
          <FlagIcon />
          우선 순위
        </button>
        <button className="form-option-btn" title="알림 설정">
          <BellIcon />
          미리 알림
        </button>
        <button className="form-more-btn" title="더 보기">
          ···
        </button>
      </div>

      <div className="form-actions-row">
        <div className="form-project-select-wrapper">
          <select value={project} onChange={(e) => setProject(e.target.value)}>
            {projects.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>
        <div className="form-action-buttons">
          <button className="form-cancel-btn" onClick={onCancel}>
            취소
          </button>
          <button
            className="form-submit-btn"
            onClick={handleSubmit}
            disabled={!title.trim()}
          >
            작업 추가
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTaskForm;

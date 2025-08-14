import React from "react";
import { Pencil, Trash2 } from "lucide-react";

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const isOverdue = !task.completed && new Date(task.dueDate) < new Date();

  return (
    <div
      className={`card task-card ${task.completed ? "completed" : ""} ${
        isOverdue ? "overdue" : ""
      }`}
    >
      <div className="card-body d-flex justify-content-between align-items-start">
        <div className="d-flex gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="form-check-input mt-2"
          />
          <div>
            <h5 className={`mb-1 ${task.completed ? "text-muted text-decoration-line-through" : ""}`}>
              {task.title}
            </h5>
            <p className="mb-1 text-muted small">{task.description}</p>
            <div className="small text-muted">
              📂 {task.category} | 📅{" "}
              <span className={isOverdue ? "text-danger fw-bold" : ""}>
                {task.dueDate} {isOverdue && "(Overdue)"}
              </span>
            </div>
            <div className="mt-2">
              {task.tags?.map((tag, idx) => (
                <span key={idx} className="badge bg-primary me-1 tag-badge">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="d-flex flex-column align-items-end gap-1">
          <span
            className={`badge ${
              task.priority === "High"
                ? "priority-high"
                : task.priority === "Medium"
                ? "priority-medium"
                : "priority-low"
            }`}
          >
            {task.priority}
          </span>
          <button onClick={() => onEdit(task)} className="btn btn-sm btn-outline-secondary">
            <Pencil size={14} />
          </button>
          <button onClick={() => onDelete(task.id)} className="btn btn-sm btn-outline-danger">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;

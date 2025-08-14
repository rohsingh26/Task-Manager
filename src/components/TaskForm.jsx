import React, { useState, useEffect } from "react";

const TaskForm = ({ onClose, onSave, editingTask }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Design",
    priority: "Medium",
    dueDate: "",
    tags: "",
  });

  useEffect(() => {
    if (editingTask) {
      setFormData({
        ...editingTask,
        tags: editingTask.tags?.join(", ") || "",
      });
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTask = {
      ...formData,
      tags: formData.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      id: editingTask?.id || Date.now(),
      completed: editingTask?.completed || false,
    };
    onSave(newTask);
  };

  return (
    <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-flex justify-content-center align-items-center">
      <div className="bg-white p-4 rounded shadow w-100" style={{ maxWidth: "500px" }}>
        <h5 className="mb-3">{editingTask ? "Edit Task" : "Add Task"}</h5>
        <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
          <input
            type="text"
            name="title"
            className="form-control"
            placeholder="Task title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <textarea
            name="description"
            className="form-control"
            placeholder="Task description"
            value={formData.description}
            onChange={handleChange}
          />
          <select name="category" value={formData.category} onChange={handleChange} className="form-select">
            <option>Design</option>
            <option>Management</option>
            <option>Development</option>
          </select>
          <select name="priority" value={formData.priority} onChange={handleChange} className="form-select">
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <input
            type="date"
            name="dueDate"
            className="form-control"
            value={formData.dueDate}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="tags"
            className="form-control"
            placeholder="Tags (comma separated)"
            value={formData.tags}
            onChange={handleChange}
          />
          <div className="d-flex justify-content-end gap-2">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;

import React from "react";
import { Plus } from "lucide-react";

const Header = ({ onAdd }) => (
  <div className="d-flex justify-content-between align-items-center mb-4">
    <div>
      <h1 className="h3 mb-0">Task Manager</h1>
      <small className="text-muted">Organize and track your tasks efficiently</small>
    </div>
    <button onClick={onAdd} className="btn btn-primary d-flex align-items-center gap-2">
      <Plus size={18} /> Add Task
    </button>
  </div>
);

export default Header;

import React from "react";

const TaskFilters = ({ filters, setFilters }) => (
  <div className="card mb-4">
    <div className="card-body row g-2">
      <div className="col-md">
        <input
          type="text"
          className="form-control"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
      </div>
      <div className="col-md">
        <select
          className="form-select"
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
        >
          <option>All Categories</option>
          <option>Design</option>
          <option>Management</option>
          <option>Development</option>
        </select>
      </div>
      <div className="col-md">
        <select
          className="form-select"
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option>All Priorities</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>
      <div className="col-md">
        <select
          className="form-select"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option>All Tasks</option>
          <option>Completed</option>
          <option>Pending</option>
        </select>
      </div>
    </div>
  </div>
);

export default TaskFilters;

import React from "react";

const TaskSummary = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const overdue = tasks.filter(
    (t) => !t.completed && new Date(t.dueDate) < new Date()
  ).length;

  const SummaryCard = ({ label, value, color }) => (
    <div className={`card text-center border-${color}`}>
      <div className="card-body">
        <h5 className="card-title">{label}</h5>
        <p className="display-6">{value}</p>
      </div>
    </div>
  );

  return (
    <div className="row g-3 mb-4">
      <div className="col-sm-3"><SummaryCard label="Total Tasks" value={total} color="primary" /></div>
      <div className="col-sm-3"><SummaryCard label="Completed" value={completed} color="success" /></div>
      <div className="col-sm-3"><SummaryCard label="Pending" value={pending} color="warning" /></div>
      <div className="col-sm-3"><SummaryCard label="Overdue" value={overdue} color="danger" /></div>
    </div>
  );
};

export default TaskSummary;

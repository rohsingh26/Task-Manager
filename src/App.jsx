import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import TaskSummary from "./components/TaskSummary";
import TaskFilters from "./components/TaskFilters";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  const [filters, setFilters] = useState({
    category: "All Categories",
    priority: "All Priorities",
    status: "All Tasks",
    sortBy: "Due Date",
    search: "",
  });

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  };

  const updateTask = (updated) => {
    setTasks(tasks.map((t) => (t.id === updated.id ? updated : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const openEditForm = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const filteredTasks = tasks
    .filter((task) => {
      if (filters.category !== "All Categories" && task.category !== filters.category) return false;
      if (filters.priority !== "All Priorities" && task.priority !== filters.priority) return false;
      if (filters.status === "Completed" && !task.completed) return false;
      if (filters.status === "Pending" && task.completed) return false;
      if (filters.search && !task.title.toLowerCase().includes(filters.search.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      if (filters.sortBy === "Due Date") {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

  return (
    <div className="container py-4">
      <Header onAdd={() => setShowForm(true)} />
      <TaskSummary tasks={tasks} />
      <TaskFilters filters={filters} setFilters={setFilters} />
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleComplete}
        onDelete={deleteTask}
        onEdit={openEditForm}
      />
      {showForm && (
        <TaskForm
          onClose={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
          onSave={(task) => {
            if (editingTask) updateTask(task);
            else addTask(task);
            setShowForm(false);
            setEditingTask(null);
          }}
          editingTask={editingTask}
        />
      )}
    </div>
  );
};

export default App;

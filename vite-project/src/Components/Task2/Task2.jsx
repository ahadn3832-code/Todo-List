import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

const Task2 = ({ isModalOpen, setIsModalOpen, editingTask, setEditingTask, tasks, setTasks, 
}) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("High");
  const [category, setCategory] = useState("Today");
  const [errorMessage, setErrorMessage] = useState("");
  const isFormValid = title && date;

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDate(editingTask.date);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
      setErrorMessage("");
    } else {
      setTitle("");
      setDate("");
      setPriority("High");
      setCategory("Today");
      setErrorMessage("");
    }
  }, [editingTask, isModalOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) {
      setErrorMessage("Task title must be filled.");
      return;
    }
    if (!date) {
      setErrorMessage("Please fill the date.");
      return;
    }

    const taskDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    taskDate.setHours(0, 0, 0, 0);

    let autoCategory = "Today";
    if (taskDate < today) {
      autoCategory = "Overdue";
    } else if (taskDate.getTime() === today.getTime()) {
      autoCategory = "Today";
    } else {
      autoCategory = "Pending";
    }

    if (editingTask && editingTask.id) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id
            ? { ...task, title, date, priority, category: autoCategory }
            : task
        )
      );
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        title,
        date,
        priority,
        category: autoCategory,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setIsModalOpen(false);
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/40"
        onClick={() => setIsModalOpen(false)}>
        </div>
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-black text-slate-800">
            {editingTask ? "Edit Task" : "Add New Task"}
          </h3>
          <button
            className="cursor-pointer "
            onClick={() => setIsModalOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errorMessage) setErrorMessage("");
            }}
            placeholder="Task title"
            className={`w-full bg-slate-50 border rounded-xl px-4 py-3 ${
              errorMessage ? 'border-red-600' : ''
            }`}/>
          {errorMessage && (
            <p className="text-xs text-red-600 mt-0">{errorMessage}</p>
          )}
          <input
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errorMessage) setErrorMessage("");
            }}
            className="w-full bg-slate-50 border rounded-XL px-4 py-3"/>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full bg-slate-50 border rounded-xl px-4 py-3">
            <option value="High">Priority (High)</option>
            <option value="Medium">Priority (Medium)</option>
            <option value="Low">Priority (Low)</option>
          </select>
          <button
            type="submit"
            className={`w-full font-bold py-3 rounded-2xl cursor-pointer ${
              isFormValid
                ? "bg-emerald-600 text-white"
                : "bg-white text-slate-400"
            }`}>
            {editingTask ? "Update Task" : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Task2;

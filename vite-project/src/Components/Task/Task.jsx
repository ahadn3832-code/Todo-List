import React, { useState, useContext } from "react";
import { PencilIcon, PlusCircleIcon, ClockIcon, Trash2, CheckCircle2 } from "lucide-react";
import Task2 from "../Task2/Task2";
import { TasksContext } from "../../context/TasksContext";

const Task = ({ activeTab }) => {
  const { tasks, setTasks } = useContext(TasksContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks =
    activeTab === "All"
      ? tasks.filter((task) => !task.completed)
      : activeTab === "Completed"
      ? tasks.filter((task) => task.completed)
      : tasks.filter((task) => task.category === activeTab && !task.completed);

  const getPriorityColor = (priority) => {
    if (priority === "High") return "bg-rose-500";
    if (priority === "Medium") return "bg-amber-400";
    return "bg-emerald-500";
  };

  const getCategoryColor = (cat) => {
    if (cat === "Overdue") return "text-rose-500";
    if (cat === "Pending") return "text-amber-500";
    if (cat === "Completed") return "text-emerald-600";
    return "text-emerald-500";
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const handleToggle = (id) => {
    setTasks( 
      tasks.map((task) => {
        if (task.id !== id) return task;
        const updated = { ...task, completed: !task.completed };
        if (updated.completed) {
          updated.category = "Completed";
        } else {
          const taskDate = new Date(updated.date);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          taskDate.setHours(0, 0, 0, 0);
          if (taskDate < today) {
            updated.category = "Overdue";
          } else if (taskDate.getTime() === today.getTime()) {
            updated.category = "Today";
          } else {
            updated.category = "Pending";
          }
        }
        return updated;
      })
    );
  };
  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };
  return (
    <div className="font-sans py-4 bg-[#F8FAFC] min-h-screen relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-800">Tasks</h2>
            <div className="h-1 w-12 bg-emerald-500 rounded-full mt-1"></div>
          </div>
          <button
            onClick={() => {
              setEditingTask(null);
              setIsModalOpen(true);
            }}
            className="flex items-center gap-2 bg-slate-900 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-2xl text-sm font-bold transition-all active:scale-95 cursor-pointer">
            <PlusCircleIcon size={18}/>
            Add New Task
          </button>
        </div>
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <h3 className="text-xl font-semibold text-slate-400 mb-4">
                No task available now
              </h3>
              <img
                src="https://img.icons8.com/external-outline-andi-nur-abdillah/200w/external-No-Task-empty-state-(outline)-outline-andi-nur-abdillah.png"
                alt="No Tasks"
                className="w-40 md:w-50"/>
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="group flex items-center justify-between bg-white p-5 rounded-2xl border shadow-sm">
                <div className="flex items-center gap-5">
                  <div className="relative flex items-center">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggle(task.id)}
                      className="peer appearance-none w-6 h-6 rounded-lg border-2 border-slate-200 checked:bg-emerald-500 checked:border-emerald-500 cursor-pointer"/>
                    <CheckCircle2
                      className="absolute ml-1 text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
                      size={16}/>
                  </div>
                  <div>
                    <span
                      className={`block font-bold ${
                        task.completed
                          ? "line-through text-slate-400"
                          : "text-slate-700"
                      }`}>
                      {task.title}
                    </span>
                    <div className="flex items-center gap-3 mt-1.5">
                      <div className="flex items-center gap-1 text-slate-400">
                        <ClockIcon size={14} />
                        <span className="text-[12px] font-medium">{task.date}</span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${getPriorityColor(
                          task.priority
                        )}`}>  
                        </span>
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Priority ({task.priority})
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase ${getCategoryColor(
                          task.category
                        )}`}>
                        {task.category}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(task)}
                    className="p-2 hover:bg-slate-100 rounded-xl cursor-pointer">
                    <PencilIcon size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(task.id)}
                    className="p-2 hover:bg-rose-100 rounded-xl text-rose-500 cursor-pointer">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
      <Task2
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        editingTask={editingTask}
        setEditingTask={setEditingTask}
        tasks={tasks}
        setTasks={setTasks}
      />
    </div>
  );
};

export default Task;
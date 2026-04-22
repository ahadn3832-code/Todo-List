import React, { useContext } from "react";
import { TasksContext } from "../../context/TasksContext";

const Todo = ({ currentTab, setTab }) => {
  const activeTab = currentTab;
  const tabs = ["All", "Today", "Pending", "Overdue", "Completed"];
  const { tasks } = useContext(TasksContext);

  const counts = {
    All: tasks.filter(t => !t.completed).length,
    Today: tasks.filter(t => !t.completed && t.category === "Today").length,
    Pending: tasks.filter(t => !t.completed && t.category === "Pending").length,
    Overdue: tasks.filter(t => !t.completed && t.category === "Overdue").length,
    Completed: tasks.filter(t => t.completed).length,
  };

  return (
    <div className="w-full bg-[#F8FAFC]">
      <div className="mx-4 mt-6 mb-4">
        <div
          className="relative h-48 md:h-64 flex flex-col items-center justify-center rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-emerald-100/50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=2072')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}>
          <div className="absolute inset-0 bg-gradient-to from-emerald-900/80 via-slate-900/70 to-transparent"></div>
          <div className="relative text-center z-10">
            <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter drop-shadow-lg">
              Todo List
            </h1>
            <p className="text-emerald-700 mt-2 font-medium tracking-widest uppercase text-xs md:text-sm opacity-90">
              Stay Focused • Stay Productive
            </p>
          </div>
        </div>
      </div>
      <div className="flex justify-center -mt-8 mb-8 relative z-20">
        <div className="flex p-1.5 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 ring-1 ring-black/5">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setTab(tab)}
              className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 transform active:scale-95 cursor-pointer
              ${
                activeTab === tab
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-200"
                  : "text-slate-500 hover:bg-emerald-50 hover:text-emerald-600"
              }`}>
              <span className="flex items-center justify-center">
                {tab}
                <span className="ml-2 inline-flex items-center justify-center bg-White-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  {counts[tab]}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Todo; 

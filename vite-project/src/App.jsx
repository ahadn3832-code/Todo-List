import React, { useState } from 'react';
import Todo from './Components/Todo/Todo';
import Task from './Components/Task/Task';
import { TasksProvider } from './context/TasksContext';

function App() {
  const [activeTab, setActiveTab] = useState('Today');
  return (
    <TasksProvider>
      <div className="bg-[#F8FAFC] min-h-screen">
        <Todo 
          currentTab={activeTab}
          setTab={setActiveTab} />
        <div className="max-w-4xl mx-auto px-6 pb-10">
          <Task activeTab={activeTab} />
        </div>
      </div>
    </TasksProvider>
  );
}

export default App;
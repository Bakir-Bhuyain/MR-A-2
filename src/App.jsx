import React from 'react';
import MainLayout from './components/MainLayout';
import Banner from './components/Banner';
import TicketList from './components/TicketList';
import TaskSection from './components/TaskSection';
import { useTickets } from './hooks/useTickets';

function App() {
  const { 
    tickets, 
    tasks, 
    resolved, 
    inProgressCount, 
    resolvedCount, 
    addToTaskStatus, 
    completeTask 
  } = useTickets();

  return (
    <MainLayout>
      {/* Statistics Banner */}
      <Banner 
        inProgressCount={inProgressCount} 
        resolvedCount={resolvedCount} 
      />

      {/* Main Dashboard Grid */}
      <div className="container mx-auto px-4 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        {/* Customer Tickets List */}
        <TicketList 
          tickets={tickets} 
          onAddToTask={addToTaskStatus} 
        />

        {/* Status Tracker Sidebar */}
        <aside className="lg:sticky lg:top-24 order-1 lg:order-2">
          <TaskSection 
            inProgressTasks={tasks}
            resolvedTasks={resolved}
            onCompleteTask={completeTask}
          />
        </aside>
      </div>
    </MainLayout>
  );
}

export default App;

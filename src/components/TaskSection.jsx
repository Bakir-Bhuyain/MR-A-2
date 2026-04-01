import React from 'react';

const TaskStatusSection = ({ inProgressTasks, onCompleteTask }) => (
  <section className="mb-12">
    <h2 className="text-xl font-bold text-slate-800 mb-6">Task Status</h2>
    
    {inProgressTasks.length === 0 ? (
      <p className="text-sm text-slate-400 italic">Select a ticket to add to Task Status</p>
    ) : (
      <div className="space-y-4">
        {inProgressTasks.map(ticket => (
          <div 
            key={ticket.id} 
            className="animate-fade-in bg-white rounded-xl shadow-md border border-slate-100 p-6 flex flex-col items-center gap-4 transition-all hover:shadow-lg"
          >
            <h3 className="text-sm font-bold text-slate-700 text-center leading-tight">
              {ticket.title}
            </h3>
            
            <button 
              onClick={() => onCompleteTask(ticket)}
              className="btn btn-success w-full text-white font-bold text-xs uppercase tracking-wider min-h-0 h-11 bg-emerald-600 hover:bg-emerald-700 border-none shadow-sm shadow-emerald-200"
            >
              Complete
            </button>
          </div>
        ))}
      </div>
    )}
  </section>
);

const ResolvedTaskSection = ({ resolvedTasks }) => (
  <section>
    <h2 className="text-xl font-bold text-slate-800 mb-6">Resolved Task</h2>
    
    {resolvedTasks.length === 0 ? (
      <p className="text-sm text-slate-400 italic">No resolved tasks yet.</p>
    ) : (
      <div className="space-y-3">
        {resolvedTasks.map(ticket => (
          <div 
            key={ticket.id} 
            className="animate-fade-in p-4 bg-indigo-50 border border-indigo-100 rounded-xl flex flex-col gap-1 shadow-sm"
          >
            <p className="text-sm font-bold text-slate-700 leading-tight">
              {ticket.title}
            </p>
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">
              Resolved Successfully
            </span>
          </div>
        ))}
      </div>
    )}
  </section>
);

const TaskSection = ({ inProgressTasks, resolvedTasks, onCompleteTask }) => {
  return (
    <div className="flex flex-col">
      <TaskStatusSection inProgressTasks={inProgressTasks} onCompleteTask={onCompleteTask} />
      <ResolvedTaskSection resolvedTasks={resolvedTasks} />
    </div>
  );
};

export default TaskSection;

import React from 'react';
import { Calendar, User } from 'lucide-react';

const TicketCard = ({ ticket, onAddToTask }) => {
  const getBadge = (status) => {
    if (status === 'Open') return (
       <div className="badge badge-success gap-1.5 text-white font-bold text-[10px] py-3.5 px-4 shadow-sm shadow-success/20">
         <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" /> Open
       </div>
    );
    if (status === 'In Progress' || status === 'In-Progress') return (
       <div className="badge badge-warning gap-1.5 text-white font-bold text-[10px] py-3.5 px-4 shadow-sm shadow-warning/20 bg-amber-400 border-none">
         <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" /> In-Progress
       </div>
    );
    return null;
  };

  const getPriorityColor = (p) => {
    if (p.includes('HIGH')) return 'text-red-500';
    if (p.includes('MEDIUM')) return 'text-amber-500';
    return 'text-emerald-500';
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 flex flex-col gap-5 hover:shadow-xl transition-all duration-300 cursor-pointer group active:scale-[0.98]"
      onClick={() => onAddToTask(ticket)}
    >
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-lg font-bold text-slate-800 leading-tight group-hover:text-[#6366f1] transition-colors line-clamp-1">
          {ticket.title}
        </h3>
        {getBadge(ticket.status)}
      </div>

      <p className="text-sm text-slate-500 leading-relaxed line-clamp-2 min-h-[40px]">
        {ticket.description}
      </p>

      <div className="flex items-center justify-between mt-2 pt-5 border-t border-slate-50">
        <div className="flex items-center gap-3">
           <span className="text-xs font-bold text-slate-400">#{ticket.id}</span>
           <span className={`text-[10px] font-black uppercase tracking-widest ${getPriorityColor(ticket.priority)}`}>
             {ticket.priority}
           </span>
        </div>
        
        <div className="flex items-center gap-4 text-slate-400 text-xs font-semibold">
           <span className="flex items-center gap-1.5"><User size={14} className="opacity-70" /> {ticket.customer}</span>
           <span className="flex items-center gap-1.5"><Calendar size={14} className="opacity-70" /> {ticket.createdAt}</span>
        </div>
      </div>
    </div>
  );
};

export default TicketCard;

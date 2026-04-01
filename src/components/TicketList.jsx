import React from 'react';
import TicketCard from './TicketCard';
import { LayoutGrid } from 'lucide-react';

const TicketList = ({ tickets, onAddToTask }) => {
  const activeTickets = tickets.filter(t => t.status !== 'Resolved');

  return (
    <section className="lg:col-span-2 order-2 lg:order-1">
      <div className="flex items-center gap-4 mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-slate-800">Customer Tickets</h2>
        <div className="h-px flex-grow bg-slate-200"></div>
      </div>
      
      {activeTickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-20 bg-white rounded-2xl shadow-sm border border-slate-100 text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 text-slate-300">
            <LayoutGrid size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-700">No active tickets</h3>
          <p className="text-slate-400 text-sm mt-1">All customer issues have been resolved.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {activeTickets.map(ticket => (
            <TicketCard 
              key={ticket.id} 
              ticket={ticket} 
              onAddToTask={onAddToTask} 
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default TicketList;

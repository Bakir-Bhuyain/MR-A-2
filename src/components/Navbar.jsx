import React from 'react';
import { Plus } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="navbar bg-white border-b border-slate-100 shadow-sm px-4 md:px-12 h-20 sticky top-0 z-50">
      <div className="navbar-start">
        <a className="flex items-center gap-2 cursor-pointer group">
          <span className="text-2xl font-bold tracking-tight text-slate-800">
            CS — <span className="text-slate-600 font-medium">Ticket System</span>
          </span>
        </a>
      </div>

      <div className="navbar-end gap-2 sm:gap-6">
        <ul className="menu menu-horizontal px-1 font-medium hidden lg:flex text-slate-600 gap-1">
          <li><a className="hover:text-black">Home</a></li>
          <li><a className="hover:text-black">FAQ</a></li>
          <li><a className="hover:text-black">Changelog</a></li>
          <li><a className="hover:text-black">Blog</a></li>
          <li><a className="hover:text-black">Download</a></li>
          <li><a className="hover:text-black">Contact</a></li>
        </ul>
        
        <button className="btn bg-[#8b5cf6] hover:bg-[#7c3aed] border-none text-white btn-md px-6 shadow-lg shadow-purple-500/20 flex items-center gap-2 rounded-lg font-bold">
          <Plus size={20} strokeWidth={3} />
          <span className="hidden sm:inline">New Ticket</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;

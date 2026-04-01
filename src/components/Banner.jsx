import React from 'react';

const Banner = ({ inProgressCount, resolvedCount }) => {
  return (
    <div className="container mx-auto px-4 mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* In-Progress Stat */}
      <div className="p-16 bg-gradient-to-br from-[#8b5cf6] to-[#6366f1] text-white rounded-3xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden group">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none transition-transform duration-700 group-hover:scale-110">
          <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="40" stroke="white" strokeWidth="1" fill="none" opacity="0.3" /></svg>
        </div>

        <p className="text-xl font-medium opacity-90 mb-2">In-Progress</p>
        <h2 className="text-8xl font-black tracking-tighter">{inProgressCount}</h2>
      </div>

      {/* Resolved Stat */}
      <div className="p-16 bg-gradient-to-br from-[#10b981] to-[#0d9488] text-white rounded-3xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden group">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none transition-transform duration-700 group-hover:scale-110">
          <svg viewBox="0 0 100 100" className="w-full h-full"><rect x="10" y="10" width="80" height="80" stroke="white" strokeWidth="1" fill="none" opacity="0.3" /></svg>
        </div>

        <p className="text-xl font-medium opacity-90 mb-2">Resolved</p>
        <h2 className="text-8xl font-black tracking-tighter">{resolvedCount}</h2>
      </div>
    </div>
  );
};

export default Banner;

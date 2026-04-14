import React from 'react';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center">
          <span className="font-bold text-xl tracking-tighter text-[#0A0A0A]">
            Review Analyser
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-5 py-2 text-sm font-medium text-[#0A0A0A] hover:bg-gray-100 rounded-full transition-colors">
            How it Works
          </button>
          <button className="px-5 py-2 text-sm font-medium bg-[#0A0A0A] text-white rounded-full hover:bg-black/80 transition-colors">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

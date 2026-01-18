import React from 'react';

const Sidebar = ({ userRole, userName }) => {
  return (
    <aside className="w-72 bg-[#111518] border-r border-[#283239] flex-col justify-between hidden lg:flex h-full shrink-0">
      <div className="flex flex-col p-6 gap-8">
        <div className="flex items-center gap-4">
          <div className="rounded-full size-12 border-2 border-[#283239] bg-slate-700"></div>
          <div className="flex flex-col min-w-0">
            <h1 className="text-white text-base font-bold truncate">{userRole} Portal</h1>
            <p className="text-[#9dadb9] text-xs truncate">{userName}</p>
          </div>
        </div>
        <nav className="flex flex-col gap-2">
          {/* Dashboard Link - Active state uses primary blue */}
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-white" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <p className="text-sm font-bold">Dashboard</p>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#9dadb9] hover:bg-[#283239]" href="#">
            <span className="material-symbols-outlined">map</span>
            <p className="text-sm font-medium">Map View</p>
          </a>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
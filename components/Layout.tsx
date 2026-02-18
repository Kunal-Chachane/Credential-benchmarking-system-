
import React from 'react';
import { ViewState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewState;
  setView: (view: ViewState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setView }) => {
  const navItems = [
    { id: 'portal', label: 'Hub', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'credential-audit', label: 'Credential Audit', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'security-audit', label: 'Security Audit', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#fcfdfe]">
      {/* Sidebar */}
      <aside className="w-80 bg-slate-950 text-white flex flex-col hidden md:flex border-r border-slate-800">
        <div className="p-10">
          <div className="flex items-center space-x-4 mb-14">
            <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-xl shadow-lg shadow-blue-500/20">B</div>
            <div>
              <h1 className="text-xl font-black tracking-tighter leading-none">BENCHMARK</h1>
              <p className="text-sm text-slate-500 font-bold tracking-widest uppercase mt-2">Audit Engine</p>
            </div>
          </div>
          <nav className="space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewState)}
                className={`w-full flex items-center space-x-4 px-6 py-5 rounded-2xl transition-all duration-300 ${
                  activeView === item.id 
                    ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20 translate-x-1' 
                    : 'text-slate-500 hover:bg-slate-900 hover:text-slate-300'
                }`}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={item.icon} />
                </svg>
                <span className="text-base font-black uppercase tracking-wider">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-10">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl">
            <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-4">System Health</p>
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-base font-bold text-slate-300">Auditor Online</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-28 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-14 shrink-0 z-20">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-black text-slate-400 uppercase tracking-[0.3em]">{activeView.replace('-', ' ')}</h2>
          </div>
          <div className="flex items-center space-x-10">
            <div className="flex items-center space-x-6 pr-10 border-r border-slate-100">
               <div className="text-right">
                 <p className="text-base font-black text-slate-900 leading-none">Analyst Mark</p>
                 <p className="text-sm text-slate-400 font-bold mt-2">Senior Auditor</p>
               </div>
               <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                <img src="https://picsum.photos/56/56?random=1" alt="Avatar" />
              </div>
            </div>
            <button className="bg-slate-950 text-white p-4 rounded-2xl shadow-lg hover:bg-slate-800 transition-all active:scale-95">
               <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
               </svg>
            </button>
          </div>
        </header>

        {/* View Port */}
        <main className="flex-1 overflow-y-auto p-14 bg-[#f8fafc]/50">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;

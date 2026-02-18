
import React from 'react';
import { ViewState } from '../types';

interface DashboardProps {
  onSelectView: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectView }) => {
  return (
    <div className="max-w-7xl mx-auto py-20 space-y-24 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Welcome Header */}
      <div className="text-center space-y-8">
        <h1 className="text-8xl font-black text-slate-950 tracking-tighter">
          Benchmark <span className="text-blue-600">Auditor.</span>
        </h1>
        <p className="text-3xl text-slate-500 font-medium max-w-4xl mx-auto leading-relaxed">
          The unified engine for analyzing credential rigor and access security strength. 
          Select a specialized module to begin your audit.
        </p>
      </div>

      {/* Selection Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Credential Card */}
        <button 
          onClick={() => onSelectView('credential-audit')}
          className="group relative bg-white p-16 rounded-[4rem] border border-slate-100 shadow-2xl shadow-slate-200/50 text-left hover:scale-[1.02] transition-all duration-500 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full -mr-48 -mt-48 transition-transform duration-700 group-hover:scale-125"></div>
          
          <div className="relative z-10 space-y-12">
            <div className="w-24 h-24 bg-blue-600 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 group-hover:rotate-6 transition-transform">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-5xl font-black text-slate-950 tracking-tight">Credential Audit</h2>
              <p className="text-xl text-slate-500 mt-6 leading-relaxed font-medium">
                Analyze academic and professional credentials using AI-powered benchmarking. 
                Evaluate global equivalency, credit depth, and competency alignment.
              </p>
            </div>

            <div className="flex items-center space-x-6">
               <span className="bg-blue-50 text-blue-700 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest border border-blue-100">AI Powered</span>
               <span className="bg-slate-50 text-slate-500 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest border border-slate-100">Global Mapping</span>
            </div>
            
            <div className="pt-8 flex items-center text-blue-600 font-black uppercase tracking-[0.2em] text-lg">
              Launch Audit 
              <svg className="w-7 h-7 ml-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </button>

        {/* Security Card */}
        <button 
          onClick={() => onSelectView('security-audit')}
          className="group relative bg-slate-950 p-16 rounded-[4rem] shadow-2xl shadow-slate-900/40 text-left hover:scale-[1.02] transition-all duration-500 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full -mr-48 -mt-48 transition-transform duration-700 group-hover:scale-125"></div>
          
          <div className="relative z-10 space-y-12">
            <div className="w-24 h-24 bg-emerald-500 text-white rounded-[2rem] flex items-center justify-center shadow-2xl shadow-emerald-500/40 group-hover:-rotate-6 transition-transform">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-5xl font-black text-white tracking-tight">Security Audit</h2>
              <p className="text-xl text-slate-400 mt-6 leading-relaxed font-medium">
                Benchmark access passphrase strength and multi-factor configuration against NIST 800-63B standards. 
                Identify entropy vulnerabilities and pattern risks.
              </p>
            </div>

            <div className="flex items-center space-x-6">
               <span className="bg-emerald-500/10 text-emerald-400 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest border border-emerald-500/20">NIST Compliant</span>
               <span className="bg-white/5 text-slate-400 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest border border-white/10">Real-time Entropy</span>
            </div>
            
            <div className="pt-8 flex items-center text-emerald-400 font-black uppercase tracking-[0.2em] text-lg">
              Begin Scan 
              <svg className="w-7 h-7 ml-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </button>
      </div>

      {/* Audit Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-14">
         <div className="text-center p-14 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm">
           <div className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">1,284</div>
           <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Credentials Verified</p>
         </div>
         <div className="text-center p-14 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm">
           <div className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">94.2%</div>
           <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Compliance Rating</p>
         </div>
         <div className="text-center p-14 bg-slate-50 rounded-[3rem] border border-slate-100 shadow-sm">
           <div className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">142</div>
           <p className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Global Mapping Nodes</p>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;

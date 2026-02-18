
import React from 'react';
import { ViewState } from '../types';

interface DashboardProps {
  onSelectView: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectView }) => {
  return (
    <div className="max-w-6xl mx-auto py-12 space-y-16 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Welcome Header */}
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-black text-slate-950 tracking-tighter">
          Benchmark <span className="text-blue-600">Auditor.</span>
        </h1>
        <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto leading-relaxed">
          The unified engine for analyzing credential rigor and access security strength. 
          Select a specialized module to begin your audit.
        </p>
      </div>

      {/* Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Credential Card */}
        <button 
          onClick={() => onSelectView('credential-audit')}
          className="group relative bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 text-left hover:scale-[1.02] transition-all duration-500 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-125"></div>
          
          <div className="relative z-10 space-y-8">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-blue-500/40 group-hover:rotate-6 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-3xl font-black text-slate-950 tracking-tight">Credential Audit</h2>
              <p className="text-slate-500 mt-4 leading-relaxed font-medium">
                Analyze academic and professional credentials using AI-powered benchmarking. 
                Evaluate global equivalency, credit depth, and competency alignment.
              </p>
            </div>

            <div className="flex items-center space-x-4">
               <span className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100">AI Powered</span>
               <span className="bg-slate-50 text-slate-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-slate-100">Global Mapping</span>
            </div>
            
            <div className="pt-4 flex items-center text-blue-600 font-black uppercase tracking-[0.2em] text-sm">
              Launch Audit 
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </button>

        {/* Security Card */}
        <button 
          onClick={() => onSelectView('security-audit')}
          className="group relative bg-slate-950 p-12 rounded-[3.5rem] shadow-2xl shadow-slate-900/40 text-left hover:scale-[1.02] transition-all duration-500 overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-125"></div>
          
          <div className="relative z-10 space-y-8">
            <div className="w-16 h-16 bg-emerald-500 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl shadow-emerald-500/40 group-hover:-rotate-6 transition-transform">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            
            <div>
              <h2 className="text-3xl font-black text-white tracking-tight">Security Audit</h2>
              <p className="text-slate-400 mt-4 leading-relaxed font-medium">
                Benchmark access passphrase strength and multi-factor configuration against NIST 800-63B standards. 
                Identify entropy vulnerabilities and pattern risks.
              </p>
            </div>

            <div className="flex items-center space-x-4">
               <span className="bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-emerald-500/20">NIST Compliant</span>
               <span className="bg-white/5 text-slate-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-white/10">Real-time Entropy</span>
            </div>
            
            <div className="pt-4 flex items-center text-emerald-400 font-black uppercase tracking-[0.2em] text-sm">
              Begin Scan 
              <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </button>
      </div>

      {/* Audit Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
         <div className="text-center p-8 bg-slate-50 rounded-3xl border border-slate-100">
           <div className="text-4xl font-black text-slate-900 mb-1">1,284</div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Credentials Verified</p>
         </div>
         <div className="text-center p-8 bg-slate-50 rounded-3xl border border-slate-100">
           <div className="text-4xl font-black text-slate-900 mb-1">94.2%</div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Average Security Compliance</p>
         </div>
         <div className="text-center p-8 bg-slate-50 rounded-3xl border border-slate-100">
           <div className="text-4xl font-black text-slate-900 mb-1">142</div>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Global Mapping Nodes</p>
         </div>
      </div>
    </div>
  );
};

export default Dashboard;

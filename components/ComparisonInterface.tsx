
import React, { useState } from 'react';
import { MOCK_CREDENTIALS } from '../constants';
import { Credential } from '../types';

const ComparisonInterface: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2']);

  const selectedCreds = MOCK_CREDENTIALS.filter(c => selectedIds.includes(c.id));

  const rows = [
    { label: 'Level Mapping', key: 'level' },
    { label: 'Accreditation', key: 'accreditation' },
    { label: 'Credit Hours', key: 'credits' },
    { label: 'Duration', key: 'durationMonths', format: (val: number) => `${val} Months` },
    { label: 'Country', key: 'country' },
    { 
      label: 'Verification Status', 
      key: 'status',
      format: (val: string) => {
        const styles = {
          Verified: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          Rejected: 'bg-rose-100 text-rose-800 border-rose-200',
          Pending: 'bg-amber-100 text-amber-800 border-amber-200'
        };
        const icons = {
          Verified: <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>,
          Rejected: <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/></svg>,
          Pending: <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/></svg>
        };
        return (
          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-black border ${styles[val as keyof typeof styles]}`}>
            {icons[val as keyof typeof icons]}
            {val}
          </span>
        );
      }
    },
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">Credential Matrix Analysis</h3>
          <p className="text-lg text-slate-500 mt-2 font-medium">Direct side-by-side benchmark comparison against industry standards.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {MOCK_CREDENTIALS.map(c => (
            <button
              key={c.id}
              onClick={() => {
                if (selectedIds.includes(c.id)) {
                  if (selectedIds.length > 1) setSelectedIds(selectedIds.filter(id => id !== c.id));
                }
                else if (selectedIds.length < 4) setSelectedIds([...selectedIds, c.id]);
              }}
              className={`px-6 py-3 rounded-2xl text-sm font-black border transition-all duration-200 ${
                selectedIds.includes(c.id) 
                ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-400'
              }`}
            >
              {c.institution.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-200 shadow-2xl shadow-slate-200/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/80 backdrop-blur-sm sticky top-0 z-10">
                <th className="p-10 border-r border-slate-100 min-w-[240px] align-top">
                  <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-5">Metric Comparison</div>
                  <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-lg text-xs font-black uppercase inline-block border border-blue-100">
                    Live Benchmarking
                  </div>
                </th>
                {selectedCreds.map(c => (
                  <th key={c.id} className="p-10 border-r border-slate-100 last:border-r-0 min-w-[320px]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-blue-600 font-black text-xs uppercase tracking-widest">ID: #{c.id.padStart(4, '0')}</div>
                      <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></div>
                    </div>
                    <div className="text-2xl font-black text-slate-900 leading-tight mb-3 h-16 line-clamp-2">{c.title}</div>
                    <div className="flex items-center text-base font-bold text-slate-500">
                      <span className="truncate">{c.institution}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr key={idx} className="group border-t border-slate-100 hover:bg-slate-50/50 transition-colors">
                  <td className="p-8 border-r border-slate-100 font-black text-slate-600 text-base group-hover:text-slate-900 transition-colors">
                    {row.label}
                  </td>
                  {selectedCreds.map(c => (
                    <td key={c.id} className="p-8 border-r border-slate-100 last:border-r-0">
                      <span className="text-slate-800 font-bold text-base">
                        {(row as any).format ? (row as any).format((c as any)[row.key]) : (c as any)[row.key]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-slate-100 bg-slate-50/30">
                <td className="p-8 border-r border-slate-100 font-black text-slate-600 text-base">
                  Competency Gap
                </td>
                {selectedCreds.map(c => {
                  const avg = c.competencies.reduce((acc, curr) => acc + curr.score, 0) / c.competencies.length;
                  const isLow = avg < 90;
                  return (
                    <td key={c.id} className="p-8 border-r border-slate-100 last:border-r-0">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3.5 h-3.5 rounded-full ${isLow ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]' : 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.6)]'}`}></div>
                        <span className={`text-base font-black ${isLow ? 'text-amber-700' : 'text-emerald-700'}`}>
                          {isLow ? 'Partial Match' : 'Elite Alignment'}
                        </span>
                      </div>
                      <p className="text-xs font-black text-slate-400 mt-2 uppercase tracking-wider">Audit Score: {avg.toFixed(1)}%</p>
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-slate-900 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl group-hover:bg-blue-600/30 transition-colors duration-500"></div>
          <h4 className="text-2xl font-black mb-8 flex items-center tracking-tight">
            <svg className="w-8 h-8 mr-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            AI Engine Insight
          </h4>
          <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium">
            Detailed structural mapping indicates that <span className="text-blue-400 font-black">Stanford University</span> core algorithms modules align with 98% of the latest Silicon Valley competency requirements, providing a distinct advantage in technical leadership roles compared to general engineering programs.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <span className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Structural Overlap</span>
              <span className="text-3xl font-black text-blue-400">84.2%</span>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <span className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Rigor Rating</span>
              <span className="text-3xl font-black text-emerald-400">96.8%</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white border border-slate-200 p-12 rounded-[3.5rem] flex flex-col justify-center items-center text-center shadow-xl">
          <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mb-8 shadow-inner">
            <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          </div>
          <h4 className="text-slate-400 text-sm font-black uppercase tracking-[0.25em] mb-3">Equivalency Status</h4>
          <p className="text-6xl font-black text-slate-900 tracking-tighter">Confirmed</p>
          <p className="text-lg text-slate-500 mt-8 max-w-sm leading-relaxed font-medium">
            Automatic verification against <span className="font-black text-slate-800 underline decoration-blue-500/30 decoration-4">Level 6 (Bachelor)</span> frameworks successfully passed all secondary data validation nodes.
          </p>
          <button className="mt-12 bg-blue-600 text-white py-5 px-14 rounded-2xl font-black text-base hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:shadow-blue-300 hover:-translate-y-1 active:scale-95">
            Export Audit Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComparisonInterface;

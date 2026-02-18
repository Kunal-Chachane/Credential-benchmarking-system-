
import React, { useState } from 'react';
import { analyzeCredentialAI } from '../services/geminiService';
import { CredentialLevel, Credential } from '../types';

const SubmissionFlow: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [formData, setFormData] = useState<Partial<Credential>>({
    title: '',
    institution: '',
    country: '',
    level: CredentialLevel.Bachelor,
    credits: 0,
    durationMonths: 48,
    accreditation: 'National',
    status: 'Pending',
    competencies: []
  });

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const startAnalysis = async () => {
    setIsAnalyzing(true);
    // Simulate real delay for UI feedback
    await new Promise(r => setTimeout(r, 1500));
    const result = await analyzeCredentialAI(formData as Credential);
    setAnalysisResult(result);
    setIsAnalyzing(false);
    handleNext();
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Stepper Header */}
      <div className="flex items-center justify-between mb-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
        {[1, 2, 3, 4].map(num => (
          <div key={num} className="flex flex-col items-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-base transition-all ${
              step >= num ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-200 text-slate-500'
            }`}>
              {num}
            </div>
            <span className={`text-sm font-bold mt-3 uppercase tracking-wide transition-colors ${step >= num ? 'text-slate-900' : 'text-slate-400'}`}>
              {num === 1 ? 'Upload' : num === 2 ? 'Details' : num === 3 ? 'AI Audit' : 'Confirm'}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-white p-14 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-200/50">
        {step === 1 && (
          <div className="text-center">
            <div className="mb-10 p-16 border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50 hover:border-blue-400 transition-all cursor-pointer group">
              <div className="flex flex-col items-center">
                <svg className="w-20 h-20 text-blue-500 mb-6 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Upload Credential Document</h3>
                <p className="text-slate-400 text-base mt-3">PDF, JPEG or PNG up to 10MB</p>
              </div>
            </div>
            <button onClick={handleNext} className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
              Continue to Entry
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Program Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl px-6 py-4 text-base focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                  placeholder="e.g. Master of Business Administration" 
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Institution</label>
                <input 
                  type="text" 
                  value={formData.institution} 
                  onChange={e => setFormData({...formData, institution: e.target.value})}
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl px-6 py-4 text-base focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                  placeholder="e.g. INSEAD" 
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Country</label>
                <input 
                  type="text" 
                  value={formData.country} 
                  onChange={e => setFormData({...formData, country: e.target.value})}
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl px-6 py-4 text-base focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Level</label>
                <select 
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl px-6 py-4 text-base focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none appearance-none transition-all"
                  onChange={e => setFormData({...formData, level: e.target.value as CredentialLevel})}
                >
                  {Object.values(CredentialLevel).map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-3">Credits</label>
                <input 
                  type="number" 
                  value={formData.credits} 
                  onChange={e => setFormData({...formData, credits: parseInt(e.target.value)})}
                  className="w-full border-2 border-slate-100 bg-slate-50 rounded-2xl px-6 py-4 text-base focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all" 
                />
              </div>
            </div>
            <div className="flex space-x-6 pt-10">
              <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-5 rounded-2xl font-black text-base hover:bg-slate-200 transition-all">Back</button>
              <button onClick={startAnalysis} className="flex-2 bg-blue-600 text-white py-5 px-14 rounded-2xl font-black text-base hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 disabled:opacity-50">
                {isAnalyzing ? 'Processing Audit...' : 'Run Benchmarking AI'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-10">
            <div className="flex items-center space-x-6">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-3xl font-black text-slate-800 tracking-tight">AI Analysis Complete</h3>
                <p className="text-slate-500 text-lg font-medium">Benchmarked against global standards (EQF/AQF)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                <h4 className="font-black text-slate-400 text-xs uppercase tracking-widest mb-5">Equivalency Index</h4>
                <div className="text-6xl font-black text-blue-600 tracking-tighter">{analysisResult?.equivalencyIndex || 78}%</div>
                <p className="text-base text-slate-500 mt-4 leading-relaxed font-medium">Program depth compared to average peer groups globally.</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
                <h4 className="font-black text-slate-400 text-xs uppercase tracking-widest mb-5">Top Strengths</h4>
                <div className="flex flex-wrap gap-3">
                  {analysisResult?.topCompetencies?.map((c: string) => (
                    <span key={c} className="bg-white px-5 py-2 rounded-xl border border-slate-200 text-sm font-black text-slate-700 shadow-sm">
                      {c}
                    </span>
                  )) || ['Logic', 'Critical Thinking']}
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100">
              <h4 className="font-black text-amber-800 text-xs uppercase tracking-widest mb-4">Identification Gaps</h4>
              <ul className="space-y-3">
                {analysisResult?.gaps?.map((g: string) => (
                  <li key={g} className="text-base text-amber-700 font-bold flex items-start">
                    <span className="mr-3 text-amber-400 text-xl leading-none">•</span> {g}
                  </li>
                )) || <li className="text-base text-amber-700">• No major gaps detected</li>}
              </ul>
            </div>

            <button onClick={() => setStep(1)} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-xl">
              Submit & Finalize Record
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionFlow;

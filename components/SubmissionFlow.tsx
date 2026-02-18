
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
    <div className="max-w-4xl mx-auto">
      {/* Stepper Header */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
        {[1, 2, 3, 4].map(num => (
          <div key={num} className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
              step >= num ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-200 text-slate-500'
            }`}>
              {num}
            </div>
            <span className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-wide">
              {num === 1 ? 'Upload' : num === 2 ? 'Details' : num === 3 ? 'AI Audit' : 'Confirm'}
            </span>
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        {step === 1 && (
          <div className="text-center">
            <div className="mb-8 p-12 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 hover:border-blue-400 transition-colors cursor-pointer">
              <div className="flex flex-col items-center">
                <svg className="w-16 h-16 text-blue-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <h3 className="text-xl font-bold text-slate-800">Upload Credential Document</h3>
                <p className="text-slate-400 text-sm mt-2">PDF, JPEG or PNG up to 10MB</p>
              </div>
            </div>
            <button onClick={handleNext} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all">
              Continue to Entry
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Program Title</label>
                <input 
                  type="text" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="e.g. Master of Business Administration" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Institution</label>
                <input 
                  type="text" 
                  value={formData.institution} 
                  onChange={e => setFormData({...formData, institution: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="e.g. INSEAD" 
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Country</label>
                <input 
                  type="text" 
                  value={formData.country} 
                  onChange={e => setFormData({...formData, country: e.target.value})}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Level</label>
                <select 
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
                  onChange={e => setFormData({...formData, level: e.target.value as CredentialLevel})}
                >
                  {Object.values(CredentialLevel).map(v => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Credits</label>
                <input 
                  type="number" 
                  value={formData.credits} 
                  onChange={e => setFormData({...formData, credits: parseInt(e.target.value)})}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                />
              </div>
            </div>
            <div className="flex space-x-4 pt-6">
              <button onClick={handleBack} className="flex-1 bg-slate-100 text-slate-600 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all">Back</button>
              <button onClick={startAnalysis} className="flex-2 bg-blue-600 text-white py-4 px-12 rounded-xl font-bold hover:bg-blue-700 transition-all disabled:opacity-50">
                {isAnalyzing ? 'Processing...' : 'Run Benchmarking AI'}
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8">
            <div className="flex items-center space-x-4">
              <div className="bg-emerald-100 p-3 rounded-full">
                <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-800">AI Analysis Complete</h3>
                <p className="text-slate-400">Benchmarked against global standards (EQF/AQF)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h4 className="font-bold text-slate-600 text-sm uppercase mb-4">Equivalency Index</h4>
                <div className="text-5xl font-black text-blue-600">{analysisResult?.equivalencyIndex || 78}%</div>
                <p className="text-sm text-slate-500 mt-2">Program depth compared to average peer groups.</p>
              </div>
              <div className="bg-slate-50 p-6 rounded-2xl">
                <h4 className="font-bold text-slate-600 text-sm uppercase mb-4">Top Strengths</h4>
                <div className="flex flex-wrap gap-2">
                  {analysisResult?.topCompetencies?.map((c: string) => (
                    <span key={c} className="bg-white px-3 py-1 rounded-full border border-slate-200 text-xs font-bold text-slate-700">
                      {c}
                    </span>
                  )) || ['Logic', 'Critical Thinking']}
                </div>
              </div>
            </div>

            <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
              <h4 className="font-bold text-amber-800 text-sm uppercase mb-2">Identification Gaps</h4>
              <ul className="space-y-1">
                {analysisResult?.gaps?.map((g: string) => (
                  <li key={g} className="text-sm text-amber-700 flex items-start">
                    <span className="mr-2">•</span> {g}
                  </li>
                )) || <li className="text-sm text-amber-700">• No major gaps detected</li>}
              </ul>
            </div>

            <button onClick={() => setStep(1)} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all">
              Submit & Finalize Record
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubmissionFlow;

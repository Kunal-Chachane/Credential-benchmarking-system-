
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SubmissionFlow from './components/SubmissionFlow';
import SecurityBenchmarking from './components/SecurityBenchmarking';
import ResetPasswordFlow from './components/ResetPasswordFlow';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('portal');

  const renderView = () => {
    switch (view) {
      case 'portal':
        return <Dashboard onSelectView={setView} />;
      case 'credential-audit':
        return <SubmissionFlow />;
      case 'security-audit':
        return <SecurityBenchmarking />;
      case 'reset-password':
        return <ResetPasswordFlow onComplete={() => setView('portal')} />;
      default:
        return <Dashboard onSelectView={setView} />;
    }
  };

  return (
    <Layout activeView={view} setView={setView}>
      <div className="min-h-full">
        {view !== 'reset-password' && view !== 'portal' && (
          <div className="mb-10 flex items-center justify-between border-b border-slate-100 pb-6">
            <button 
              onClick={() => setView('portal')}
              className="flex items-center text-xs font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest group transition-all"
            >
              <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
              Return to Hub
            </button>
            <button 
              onClick={() => setView('reset-password')}
              className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest px-4 py-2 bg-blue-50 rounded-lg border border-blue-100 transition-all"
            >
              Emergency Access Reset
            </button>
          </div>
        )}
        {renderView()}
      </div>
    </Layout>
  );
};

export default App;

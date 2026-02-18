
import React, { useState, useEffect } from 'react';

const COMMON_PASSWORDS = ['password', 'admin123', 'welcome', 'credential', 'system'];
const KEYBOARD_PATTERNS = [
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  '1234567890', '0987654321'
];

interface SecurityAlert {
  id: string;
  type: 'WARNING' | 'CRITICAL' | 'INFO';
  message: string;
  timestamp: string;
  source: string;
  resolved: boolean;
}

const SecurityBenchmarking: React.FC = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState(0);
  const [checks, setChecks] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false,
    noPatterns: false,
    noDictionary: false,
  });
  const [feedback, setFeedback] = useState<string[]>([]);

  // MFA & Lockout State
  const [mfaConfig, setMfaConfig] = useState({
    totpEnabled: true,
    hardwareKeyEnabled: false,
    backupCodesGenerated: false,
  });

  const [isLocked, setIsLocked] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [alerts, setAlerts] = useState<SecurityAlert[]>([
    {
      id: '1',
      type: 'INFO',
      message: 'System audit initiated. All protocols nominal.',
      timestamp: '10:05 AM',
      source: 'Internal System',
      resolved: true,
    },
    {
      id: '2',
      type: 'WARNING',
      message: 'Multiple failed attempts from IP 192.168.1.42',
      timestamp: '02:15 PM',
      source: 'Auth-Gateway-04',
      resolved: false,
    }
  ]);

  useEffect(() => {
    evaluatePassword(password);
  }, [password]);

  const evaluatePassword = (pwd: string) => {
    const newChecks = {
      length: pwd.length >= 12,
      upper: /[A-Z]/.test(pwd),
      lower: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9]/.test(pwd),
      noPatterns: true,
      noDictionary: true,
    };

    const tips: string[] = [];

    if (/(.)\1{2,}/.test(pwd)) {
      newChecks.noPatterns = false;
      tips.push('Avoid repeated characters (e.g., "aaaa")');
    }

    const lowerPwd = pwd.toLowerCase();
    KEYBOARD_PATTERNS.forEach(pattern => {
      if (lowerPwd.length >= 3 && pattern.includes(lowerPwd)) {
        newChecks.noPatterns = false;
        tips.push('Avoid common keyboard patterns (e.g., "qwerty")');
      }
    });

    if (COMMON_PASSWORDS.some(word => lowerPwd.includes(word))) {
      newChecks.noDictionary = false;
      tips.push('Avoid common dictionary or system words');
    }

    setChecks(newChecks);

    let score = 0;
    if (newChecks.length) score += 20;
    if (newChecks.upper && newChecks.lower) score += 20;
    if (newChecks.number) score += 20;
    if (newChecks.special) score += 20;
    if (newChecks.noPatterns && newChecks.noDictionary && pwd.length > 0) score += 20;

    if (pwd.length > 0 && pwd.length < 8) score = Math.min(score, 20);

    setStrength(pwd.length === 0 ? 0 : score);
    setFeedback(tips);
  };

  const simulateFailedAttempt = () => {
    const newCount = failedAttempts + 1;
    setFailedAttempts(newCount);
    
    if (newCount >= 5) {
      setIsLocked(true);
      const lockAlert: SecurityAlert = {
        id: Math.random().toString(),
        type: 'CRITICAL',
        message: 'Account locked: Max failed login attempts exceeded.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'Security Engine',
        resolved: false,
      };
      setAlerts(prev => [lockAlert, ...prev]);
    } else {
      const warningAlert: SecurityAlert = {
        id: Math.random().toString(),
        type: 'WARNING',
        message: `Failed login attempt ${newCount}/5. Check authentication source.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'Login Guard',
        resolved: false,
      };
      setAlerts(prev => [warningAlert, ...prev]);
    }
  };

  const resolveAlert = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const resetLock = () => {
    setIsLocked(false);
    setFailedAttempts(0);
    const infoAlert: SecurityAlert = {
      id: Math.random().toString(),
      type: 'INFO',
      message: 'Account lock manually released by administrator.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'Admin Override',
      resolved: true,
    };
    setAlerts(prev => [infoAlert, ...prev]);
  };

  const getStrengthColor = (val: number) => {
    if (val < 40) return 'bg-rose-500';
    if (val < 80) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const toggleMfa = (key: keyof typeof mfaConfig) => {
    setMfaConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className={`p-12 rounded-[3rem] shadow-2xl relative overflow-hidden transition-colors duration-500 ${isLocked ? 'bg-rose-950' : 'bg-slate-900'}`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className={`inline-flex items-center px-3 py-1 rounded-full border text-[10px] font-black uppercase tracking-widest mb-4 ${isLocked ? 'bg-rose-500/20 border-rose-500/30 text-rose-400' : 'bg-blue-500/20 border-blue-500/30 text-blue-400'}`}>
              {isLocked ? 'System Locked' : 'Security Protocol v4.2'}
            </div>
            <h3 className="text-4xl font-black mb-4 tracking-tight text-white">
              {isLocked ? 'Security Emergency' : 'Security & Identity'}
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              {isLocked 
                ? 'Your account has been temporarily disabled due to suspicious activity. Contact your system administrator.' 
                : 'Management of Multi-Factor Authentication and NIST-compliant access benchmarks.'}
            </p>
          </div>
          <div className="flex gap-4">
            <div className={`bg-white/5 border border-white/10 p-6 rounded-3xl text-center min-w-[140px] ${isLocked ? 'ring-2 ring-rose-500 animate-pulse' : ''}`}>
              <div className={`text-3xl font-black ${isLocked ? 'text-rose-400' : (mfaConfig.totpEnabled || mfaConfig.hardwareKeyEnabled ? 'text-emerald-400' : 'text-slate-400')}`}>
                {isLocked ? 'LOCKED' : (mfaConfig.totpEnabled || mfaConfig.hardwareKeyEnabled ? 'ON' : 'OFF')}
              </div>
              <div className="text-[10px] font-bold text-slate-500 uppercase mt-2">Access Status</div>
            </div>
          </div>
        </div>
        <div className={`absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[100px] transition-colors ${isLocked ? 'bg-rose-600/20' : 'bg-blue-600/10'}`}></div>
      </div>

      {isLocked && (
        <div className="bg-rose-50 border-2 border-rose-100 p-8 rounded-[2rem] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-rose-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-rose-200">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h4 className="text-xl font-black text-rose-900">Account Lockout Active</h4>
              <p className="text-sm text-rose-700 font-medium">Automatic protection triggered after {failedAttempts} consecutive failures.</p>
            </div>
          </div>
          <button 
            onClick={resetLock}
            className="bg-rose-600 text-white px-8 py-4 rounded-2xl font-black hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 active:scale-95"
          >
            Request Unlock Override
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Alerts & Audit */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Real-time Threat Intelligence */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-xl font-bold text-slate-900">Threat Intelligence</h4>
                <p className="text-sm text-slate-500 mt-1">Live feed of authentication events and security triggers.</p>
              </div>
              <div className="flex items-center space-x-4">
                <button 
                  onClick={simulateFailedAttempt}
                  className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-rose-500 transition-colors"
                >
                  Simulate Attack
                </button>
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-500 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Scanning</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className={`p-6 rounded-[1.5rem] border transition-all ${alert.resolved ? 'bg-slate-50 border-slate-100 opacity-60' : (alert.type === 'CRITICAL' ? 'bg-rose-50 border-rose-200 ring-1 ring-rose-200 shadow-lg' : 'bg-amber-50 border-amber-200')}`}>
                  <div className="flex items-start justify-between">
                    <div className="flex space-x-4">
                      <div className={`mt-1 shrink-0 w-2 h-2 rounded-full ${alert.type === 'CRITICAL' ? 'bg-rose-500' : alert.type === 'WARNING' ? 'bg-amber-500' : 'bg-blue-500'}`}></div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${alert.type === 'CRITICAL' ? 'text-rose-600' : alert.type === 'WARNING' ? 'text-amber-600' : 'text-blue-600'}`}>
                            {alert.type}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">• {alert.timestamp}</span>
                        </div>
                        <p className={`text-sm font-bold mt-1 ${alert.resolved ? 'text-slate-500 line-through' : 'text-slate-900'}`}>{alert.message}</p>
                        <p className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-tight">Source: {alert.source}</p>
                      </div>
                    </div>
                    {!alert.resolved && (
                      <button 
                        onClick={() => resolveAlert(alert.id)}
                        className="text-[10px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest border border-slate-200 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 transition-all"
                      >
                        Acknowledge
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MFA Configuration Section */}
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-xl font-bold text-slate-900">Multi-Factor Authentication</h4>
                <p className="text-sm text-slate-500 mt-1">Add an extra layer of security to your credential analyst account.</p>
              </div>
              <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border border-blue-100">
                Identity Guard
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* TOTP Option */}
              <div className={`p-6 rounded-3xl border-2 transition-all duration-300 ${mfaConfig.totpEnabled ? 'border-blue-500 bg-blue-50/30' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${mfaConfig.totpEnabled ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'bg-slate-200 text-slate-400'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <button 
                    onClick={() => toggleMfa('totpEnabled')}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${mfaConfig.totpEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${mfaConfig.totpEnabled ? 'translate-x-5' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <h5 className="font-bold text-slate-900">Authenticator App</h5>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Use apps like Google Authenticator or Microsoft Authenticator to generate secure TOTP codes.
                </p>
              </div>

              {/* Hardware Key Option */}
              <div className={`p-6 rounded-3xl border-2 transition-all duration-300 ${mfaConfig.hardwareKeyEnabled ? 'border-emerald-500 bg-emerald-50/30' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${mfaConfig.hardwareKeyEnabled ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-200' : 'bg-slate-200 text-slate-400'}`}>
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01-1 0l5.964-5.964A6 6 0 1121 9z" />
                    </svg>
                  </div>
                  <button 
                    onClick={() => toggleMfa('hardwareKeyEnabled')}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${mfaConfig.hardwareKeyEnabled ? 'bg-emerald-600' : 'bg-slate-300'}`}
                  >
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${mfaConfig.hardwareKeyEnabled ? 'translate-x-5' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <h5 className="font-bold text-slate-900">Hardware Security Key</h5>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Use physical keys like YubiKey or Titan for the highest level of cryptographic protection.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Policies & Reports */}
        <div className="lg:col-span-4 space-y-8">
          
          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40">
            <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Passphrase Auditor</h4>
            <div className="space-y-6">
              <div className="relative group">
                <input
                  type="password"
                  disabled={isLocked}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Check password strength..."
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all disabled:opacity-50"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                </div>
              </div>

              {/* Strength Meter & Detailed Checklist */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span>Audit Score</span>
                    <span className={`font-black ${strength < 40 ? 'text-rose-500' : strength < 80 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {strength}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full transition-all duration-500 ${getStrengthColor(strength)}`} style={{ width: `${strength}%` }}></div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-50">
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requirement Checklist</h5>
                  <div className="grid grid-cols-1 gap-2">
                    {[
                      { key: 'length', label: '12+ Characters' },
                      { key: 'upper', label: 'Uppercase Letters' },
                      { key: 'lower', label: 'Lowercase Letters' },
                      { key: 'number', label: 'Numeric Digits' },
                      { key: 'special', label: 'Special Characters' },
                      { key: 'noPatterns', label: 'No Repeating Patterns' },
                      { key: 'noDictionary', label: 'No Dictionary Words' },
                    ].map((req) => (
                      <div key={req.key} className="flex items-center justify-between group">
                        <div className="flex items-center space-x-2">
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${checks[req.key as keyof typeof checks] ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-300'}`}>
                            {checks[req.key as keyof typeof checks] ? (
                              <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            ) : (
                              <div className="w-1 h-1 rounded-full bg-current"></div>
                            )}
                          </div>
                          <span className={`text-[11px] font-bold transition-colors ${checks[req.key as keyof typeof checks] ? 'text-slate-900' : 'text-slate-400'}`}>
                            {req.label}
                          </span>
                        </div>
                        {checks[req.key as keyof typeof checks] && (
                          <span className="text-[9px] font-black text-emerald-500 uppercase tracking-tighter">Verified</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/40">
            <h4 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Admin Policy Controls</h4>
            <div className="space-y-6">
              {[
                { label: 'Rotate Every 90 Days', active: false },
                { label: 'Prevent Past 5 Reuse', active: true },
                { label: 'Argon2id Storage', active: true },
                { label: 'Suspicious IP Lock', active: true },
                { label: 'Brute Force Throttling', active: true },
              ].map((policy, i) => (
                <div key={i} className="flex items-center justify-between group">
                  <span className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">{policy.label}</span>
                  <div className={`relative inline-flex h-6 w-11 shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${policy.active ? 'bg-blue-600' : 'bg-slate-200'}`}>
                    <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${policy.active ? 'translate-x-5' : 'translate-x-0'}`}></span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
             <div className="relative z-10">
               <h4 className="font-bold mb-4">Account Integrity</h4>
               <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                 Account state evaluated against <span className="text-emerald-400 font-black">NIST 800-63B</span> standards.
               </p>
               <div className="space-y-3">
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span>Threat Profile</span>
                    <span className={isLocked ? 'text-rose-400' : 'text-emerald-400'}>{isLocked ? 'HIGH RISK' : 'LOW RISK'}</span>
                 </div>
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-slate-500">
                    <span>Audit Trust</span>
                    <span className="text-white">A+ Level</span>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBenchmarking;

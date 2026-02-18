
import React, { useState, useEffect } from 'react';

const COMMON_PASSWORDS = ['password', 'admin123', 'welcome', 'credential', 'system'];
const KEYBOARD_PATTERNS = [
  'qwertyuiop', 'asdfghjkl', 'zxcvbnm',
  '1234567890', '0987654321'
];
const SEQUENCES = ['abc', 'bcd', 'cde', 'def', 'efg', 'fgh', 'ghi', 'hij', 'ijk', 'jkl', 'klm', 'lmn', 'mno', 'nop', 'opq', 'pqr', 'qrs', 'rst', 'stu', 'tuv', 'uvw', 'vwx', 'wxy', 'xyz'];

interface SecurityAlert {
  id: string;
  type: 'WARNING' | 'CRITICAL' | 'INFO' | 'SUCCESS';
  message: string;
  timestamp: string;
  source: string;
  resolved: boolean;
}

const SecurityBenchmarking: React.FC = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(true); // Default to visible as requested
  const [strength, setStrength] = useState(0);
  const [passwordHistory, setPasswordHistory] = useState<string[]>([]);
  const [checks, setChecks] = useState({
    length: false,
    upper: false,
    lower: false,
    number: false,
    special: false,
    noPatterns: false,
    noDictionary: false,
    noReuse: true,
  });
  const [activeFeedback, setActiveFeedback] = useState<string[]>([]);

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
    const savedHistory = localStorage.getItem('cbs_password_history');
    if (savedHistory) {
      setPasswordHistory(JSON.parse(savedHistory));
    }
  }, []);

  useEffect(() => {
    evaluatePassword(password);
  }, [password, passwordHistory]);

  const evaluatePassword = (pwd: string) => {
    const newChecks = {
      length: pwd.length >= 12,
      upper: /[A-Z]/.test(pwd),
      lower: /[a-z]/.test(pwd),
      number: /[0-9]/.test(pwd),
      special: /[^A-Za-z0-9]/.test(pwd),
      noPatterns: true,
      noDictionary: true,
      noReuse: !passwordHistory.includes(pwd),
    };

    const tips: string[] = [];
    const lowerPwd = pwd.toLowerCase();

    if (!newChecks.length) tips.push('Passphrase is too short (min 12)');
    if (!newChecks.upper) tips.push('Add an uppercase letter');
    if (!newChecks.lower) tips.push('Add a lowercase letter');
    if (!newChecks.number) tips.push('Include at least one digit');
    if (!newChecks.special) tips.push('Use a special character (!@#$)');
    if (!newChecks.noReuse && pwd.length > 0) tips.push('Used recently in history');

    if (/(.)\1{2,}/.test(pwd)) {
      newChecks.noPatterns = false;
      tips.push('Remove repeating characters');
    }

    if (SEQUENCES.some(seq => lowerPwd.includes(seq))) {
      newChecks.noPatterns = false;
      tips.push('Remove simple sequences');
    }

    KEYBOARD_PATTERNS.forEach(pattern => {
      if (lowerPwd.length >= 3 && pattern.includes(lowerPwd)) {
        newChecks.noPatterns = false;
        tips.push('Remove keyboard patterns');
      }
    });

    if (COMMON_PASSWORDS.some(word => lowerPwd.includes(word))) {
      newChecks.noDictionary = false;
      tips.push('Remove common words');
    }

    setChecks(newChecks);

    let score = 0;
    if (newChecks.length) score += 15;
    if (newChecks.upper && newChecks.lower) score += 15;
    if (newChecks.number) score += 15;
    if (newChecks.special) score += 15;
    if (newChecks.noPatterns) score += 15;
    if (newChecks.noDictionary) score += 15;
    if (newChecks.noReuse && pwd.length > 0) score += 10;

    if (pwd.length > 0 && pwd.length < 8) score = Math.min(score, 20);

    setStrength(pwd.length === 0 ? 0 : score);
    setActiveFeedback(tips);
  };

  const handleUpdatePassword = () => {
    if (strength < 80 || !checks.noReuse) return;

    const newHistory = [password, ...passwordHistory].slice(0, 5);
    setPasswordHistory(newHistory);
    localStorage.setItem('cbs_password_history', JSON.stringify(newHistory));
    
    const successAlert: SecurityAlert = {
      id: Math.random().toString(),
      type: 'SUCCESS',
      message: 'Credential passphrase updated successfully.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      source: 'Identity Auditor',
      resolved: false,
    };
    setAlerts(prev => [successAlert, ...prev]);
    setPassword('');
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
    if (val === 0) return 'bg-slate-200';
    if (val < 40) return 'bg-rose-500';
    if (val < 80) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  const toggleMfa = (key: keyof typeof mfaConfig) => {
    setMfaConfig(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const requirementList = [
    { key: 'length', label: '12+ Characters' },
    { key: 'upper', label: 'Uppercase Letter' },
    { key: 'lower', label: 'Lowercase Letter' },
    { key: 'number', label: 'Numeric Digit' },
    { key: 'special', label: 'Special Character' },
    { key: 'noPatterns', label: 'Complexity Mask' },
    { key: 'noDictionary', label: 'Dictionary Check' },
    { key: 'noReuse', label: 'History Unique' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Section */}
      <div className={`p-16 rounded-[4rem] shadow-2xl relative overflow-hidden transition-all duration-700 ${isLocked ? 'bg-rose-950' : 'bg-slate-900'}`}>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12 text-white">
          <div className="max-w-3xl">
            <div className={`inline-flex items-center px-6 py-2 rounded-full border text-sm font-bold uppercase tracking-widest mb-6 transition-colors ${isLocked ? 'bg-rose-500/20 border-rose-500/30 text-rose-400' : 'bg-blue-500/20 border-blue-500/30 text-blue-400'}`}>
              {isLocked ? 'System Locked' : 'Security Protocol v4.2'}
            </div>
            <h3 className="text-5xl font-bold mb-6 tracking-tight leading-tight">
              {isLocked ? 'Security Emergency' : 'Security & Identity'}
            </h3>
            <p className="text-slate-300 text-xl leading-relaxed">
              {isLocked 
                ? 'Your account has been temporarily disabled due to suspicious activity. Request an override to continue.' 
                : 'Manage multi-factor authentication and verify passphrase entropy against NIST standards.'}
            </p>
          </div>
          <div className="flex gap-8">
            <div className={`bg-white/5 border border-white/10 p-10 rounded-[2.5rem] text-center min-w-[220px] transition-all ${isLocked ? 'ring-4 ring-rose-500/50 animate-pulse' : ''}`}>
              <div className={`text-5xl font-bold transition-colors duration-500 ${isLocked ? 'text-rose-400' : (mfaConfig.totpEnabled || mfaConfig.hardwareKeyEnabled ? 'text-emerald-400' : 'text-slate-400')}`}>
                {isLocked ? 'LOCKED' : (mfaConfig.totpEnabled || mfaConfig.hardwareKeyEnabled ? 'ON' : 'OFF')}
              </div>
              <div className="text-xs font-bold text-slate-500 uppercase mt-4 tracking-widest">Global Access</div>
            </div>
          </div>
        </div>
        <div className={`absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-[140px] transition-all duration-1000 ${isLocked ? 'bg-rose-600/30' : 'bg-blue-600/10'}`}></div>
      </div>

      {isLocked && (
        <div className="bg-rose-50 border-2 border-rose-100 p-12 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex items-center space-x-10">
            <div className="w-24 h-24 bg-rose-500 rounded-[2rem] flex items-center justify-center text-white shadow-xl shadow-rose-200">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-rose-900">Account Lockout Active</h4>
              <p className="text-lg text-rose-700 mt-2">Suspicious activity detected. Manual override required.</p>
            </div>
          </div>
          <button onClick={resetLock} className="bg-rose-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-rose-700 transition-all active:scale-95 shadow-lg shadow-rose-200">
            Request Override
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Threat Intelligence Feed */}
          <div className="bg-white p-14 rounded-[4rem] border border-slate-200 shadow-xl shadow-slate-200/40">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h4 className="text-3xl font-bold text-slate-900 tracking-tight">Threat Intelligence</h4>
                <p className="text-lg text-slate-500 mt-2">Active monitoring of authentication nodes.</p>
              </div>
              <button onClick={simulateFailedAttempt} className="text-sm font-bold text-slate-400 uppercase tracking-widest hover:text-rose-600 transition-colors">
                Trigger Simulation
              </button>
            </div>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
              {alerts.length === 0 ? (
                <p className="text-center py-20 text-slate-400 text-xl font-bold italic">No active security triggers.</p>
              ) : (
                alerts.map((alert) => (
                  <div key={alert.id} className={`p-10 rounded-[2.5rem] border transition-all duration-300 ${alert.resolved ? 'bg-slate-50 border-slate-100 opacity-60' : (alert.type === 'CRITICAL' ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 border-slate-200 shadow-sm')}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex space-x-8">
                        <div className={`mt-2 w-4 h-4 rounded-full ${alert.type === 'CRITICAL' ? 'bg-rose-500 animate-pulse' : (alert.type === 'SUCCESS' ? 'bg-emerald-500' : 'bg-blue-500')}`}></div>
                        <div>
                          <div className="flex items-center space-x-4">
                            <span className={`text-sm font-bold uppercase tracking-widest ${alert.type === 'CRITICAL' ? 'text-rose-600' : (alert.type === 'SUCCESS' ? 'text-emerald-600' : 'text-blue-600')}`}>
                              {alert.type}
                            </span>
                            <span className="text-sm font-medium text-slate-400">• {alert.timestamp}</span>
                          </div>
                          <p className="text-xl font-bold mt-3 text-slate-900 leading-snug">{alert.message}</p>
                          <p className="text-xs font-bold text-slate-400 mt-4 uppercase tracking-widest">Source: {alert.source}</p>
                        </div>
                      </div>
                      {!alert.resolved && (
                        <button onClick={() => resolveAlert(alert.id)} className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase border border-slate-200 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 transition-all active:scale-95 shadow-sm">
                          Dismiss
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* MFA Section */}
          <div className="bg-white p-14 rounded-[4rem] border border-slate-200 shadow-xl shadow-slate-200/40">
            <h4 className="text-3xl font-bold text-slate-900 mb-12 tracking-tight">Identity Protection Layers</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className={`p-10 rounded-[3rem] border-2 transition-all duration-300 ${mfaConfig.totpEnabled ? 'border-blue-500 bg-blue-50' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${mfaConfig.totpEnabled ? 'bg-blue-500 text-white shadow-xl shadow-blue-200' : 'bg-slate-200 text-slate-400'}`}>
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                  </div>
                  <button onClick={() => toggleMfa('totpEnabled')} className={`relative inline-flex h-8 w-14 rounded-full border-2 border-transparent transition-colors ${mfaConfig.totpEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}>
                    <span className={`inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition duration-200 ${mfaConfig.totpEnabled ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <h5 className="font-bold text-slate-900 text-xl">TOTP Authenticator</h5>
                <p className="text-base text-slate-500 mt-4 leading-relaxed">Software-based dynamic code verification.</p>
              </div>
              <div className={`p-10 rounded-[3rem] border-2 transition-all duration-300 ${mfaConfig.hardwareKeyEnabled ? 'border-emerald-500 bg-emerald-50' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center ${mfaConfig.hardwareKeyEnabled ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-200' : 'bg-slate-200 text-slate-400'}`}>
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                  </div>
                  <button onClick={() => toggleMfa('hardwareKeyEnabled')} className={`relative inline-flex h-8 w-14 rounded-full border-2 border-transparent transition-colors ${mfaConfig.hardwareKeyEnabled ? 'bg-emerald-600' : 'bg-slate-300'}`}>
                    <span className={`inline-block h-7 w-7 transform rounded-full bg-white shadow-lg transition duration-200 ${mfaConfig.hardwareKeyEnabled ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
                <h5 className="font-bold text-slate-900 text-xl">Hardware FIDO2</h5>
                <p className="text-base text-slate-500 mt-4 leading-relaxed">Physical security key verification.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Passphrase Auditor Column */}
        <div className="lg:col-span-4 space-y-12">
          <div className="bg-white border-2 border-slate-100 p-12 rounded-[4rem] shadow-2xl">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10 text-center">Entropy Auditor</h4>
            <div className="space-y-10">
              <div className="relative group">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">Active Passphrase</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    disabled={isLocked}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter passphrase..."
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-5 text-xl font-medium text-slate-900 outline-none focus:border-blue-500 transition-all pr-14 shadow-inner"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors p-2"
                    title={showPassword ? "Hide Passphrase" : "Show Passphrase"}
                  >
                    {showPassword ? (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                    ) : (
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
                    <span>Audit Score</span>
                    <span className={`font-bold text-base ${strength < 40 ? 'text-rose-500' : strength < 80 ? 'text-amber-500' : 'text-emerald-500'}`}>
                      {strength}%
                    </span>
                  </div>
                  <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden p-1 border border-slate-200">
                    <div className={`h-full transition-all duration-700 rounded-full ${getStrengthColor(strength)}`} style={{ width: `${strength}%` }}></div>
                  </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-slate-100">
                  <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Standards Verified</h5>
                  <div className="grid grid-cols-1 gap-4">
                    {requirementList.map((req) => (
                      <div key={req.key} className="flex items-center justify-between group">
                        <div className="flex items-center space-x-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${checks[req.key as keyof typeof checks] ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-50 border border-slate-200 text-slate-200'}`}>
                            {checks[req.key as keyof typeof checks] ? (
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            ) : (
                              <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                            )}
                          </div>
                          <span className={`text-base font-medium transition-colors ${checks[req.key as keyof typeof checks] ? 'text-slate-900' : 'text-slate-400'}`}>
                            {req.label}
                          </span>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${checks[req.key as keyof typeof checks] ? 'bg-emerald-400' : 'bg-slate-100'}`} />
                      </div>
                    ))}
                  </div>
                </div>

                {activeFeedback.length > 0 && (
                  <div className="space-y-4 bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100 animate-in fade-in zoom-in duration-300">
                    <h5 className="text-xs font-bold text-rose-500 uppercase tracking-widest">Gaps Found</h5>
                    {activeFeedback.map((msg, idx) => (
                      <div key={idx} className="flex items-start space-x-4">
                        <span className="w-2 h-2 rounded-full bg-rose-400 mt-2 shrink-0"></span>
                        <p className="text-base font-bold text-rose-800 leading-tight">{msg}</p>
                      </div>
                    ))}
                  </div>
                )}

                <button 
                  onClick={handleUpdatePassword} 
                  disabled={strength < 80 || !checks.noReuse || isLocked} 
                  className="w-full mt-6 bg-slate-900 text-white py-6 rounded-2xl font-bold text-lg hover:bg-slate-800 disabled:opacity-50 transition-all uppercase tracking-widest shadow-xl active:scale-95"
                >
                  Update Passphrase
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityBenchmarking;

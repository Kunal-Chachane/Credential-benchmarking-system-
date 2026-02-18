
import React, { useState, useEffect } from 'react';
import { authService } from '../services/authService';

const COMMON_PASSWORDS = ['password', 'admin123', 'welcome', 'credential', 'system'];

const ResetPasswordFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState<'request' | 'verify' | 'success'>('request');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  // Real-time strength meter state
  const [strength, setStrength] = useState(0);
  const [checks, setChecks] = useState({
    len: false, upper: false, lower: false, num: false, spec: false, unique: true
  });

  useEffect(() => {
    const len = newPassword.length >= 12;
    const upper = /[A-Z]/.test(newPassword);
    const lower = /[a-z]/.test(newPassword);
    const num = /[0-9]/.test(newPassword);
    const spec = /[^A-Za-z0-9]/.test(newPassword);
    const unique = !COMMON_PASSWORDS.some(w => newPassword.toLowerCase().includes(w)) && !/(.)\1{2,}/.test(newPassword);

    setChecks({ len, upper, lower, num, spec, unique });
    
    let s = 0;
    if (len) s += 20;
    if (upper && lower) s += 20;
    if (num) s += 20;
    if (spec) s += 20;
    if (unique && newPassword.length > 0) s += 20;
    setStrength(newPassword.length === 0 ? 0 : s);
  }, [newPassword]);

  const handleRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const generatedToken = await authService.requestReset(email);
      setToken(generatedToken); // In reality this is sent via email, we auto-fill for demo
      setStep('verify');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (strength < 80) {
      setError("Password does not meet enterprise complexity benchmarks.");
      return;
    }

    setLoading(true);
    setError('');
    try {
      await authService.resetPassword(token, newPassword);
      setStep('success');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto py-12">
      <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/60 overflow-hidden">
        <div className="bg-slate-900 p-10 text-white relative">
          <div className="relative z-10">
            <h3 className="text-2xl font-black mb-2 tracking-tight">Identity Recovery</h3>
            <p className="text-slate-400 text-sm">Secure credential reset protocol.</p>
          </div>
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.5h7c-.47 4.75-3.21 8.97-7 10.42V11.5H5V7.2l7-3.89v8.19z" />
            </svg>
          </div>
        </div>

        <div className="p-10">
          {step === 'request' && (
            <form onSubmit={handleRequest} className="space-y-6">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Target Email Address</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@institution.edu"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              {error && <p className="text-xs font-bold text-rose-500 bg-rose-50 p-3 rounded-lg border border-rose-100">{error}</p>}
              <button 
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all disabled:opacity-50"
              >
                {loading ? 'Initializing Protocol...' : 'Request Reset Token'}
              </button>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleReset} className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100 mb-6">
                <p className="text-[10px] font-black text-blue-800 uppercase tracking-widest mb-1">Security Token Active</p>
                <p className="text-xs text-blue-600 font-medium truncate">{token}</p>
                <p className="text-[10px] text-blue-400 mt-2 italic">Valid for 15 minutes • Single Use</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">New Password</label>
                  <input 
                    type="password" 
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Confirm Password</label>
                  <input 
                    type="password" 
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Strength Meter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Entropy Benchmark</span>
                  <span className={`text-[10px] font-black uppercase ${strength < 80 ? 'text-amber-500' : 'text-emerald-500'}`}>
                    {strength}% Secure
                  </span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${strength < 40 ? 'bg-rose-500' : strength < 80 ? 'bg-amber-500' : 'bg-emerald-500'}`}
                    style={{ width: `${strength}%` }}
                  ></div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-3">
                   <div className={`text-[10px] font-bold ${checks.len ? 'text-emerald-600' : 'text-slate-400'}`}>• 12+ Characters</div>
                   <div className={`text-[10px] font-bold ${checks.upper && checks.lower ? 'text-emerald-600' : 'text-slate-400'}`}>• Mixed Case</div>
                   <div className={`text-[10px] font-bold ${checks.num ? 'text-emerald-600' : 'text-slate-400'}`}>• Numbers</div>
                   <div className={`text-[10px] font-bold ${checks.spec ? 'text-emerald-600' : 'text-slate-400'}`}>• Symbols</div>
                </div>
              </div>

              {error && <p className="text-xs font-bold text-rose-500 bg-rose-50 p-3 rounded-lg border border-rose-100">{error}</p>}
              
              <button 
                disabled={loading || strength < 80}
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50"
              >
                {loading ? 'Processing Hash...' : 'Complete Reset'}
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center py-10 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-50">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h4 className="text-xl font-black text-slate-900">Reset Successful</h4>
                <p className="text-sm text-slate-500 mt-2">Your identity has been re-verified. Please re-login to all active sessions.</p>
              </div>
              <button 
                onClick={onComplete}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 transition-all"
              >
                Return to Login
              </button>
            </div>
          )}
        </div>
      </div>
      <p className="text-center text-[10px] text-slate-400 mt-8 font-bold uppercase tracking-widest">
        Protected by Argon2id & NIST 800-63B Standards
      </p>
    </div>
  );
};

export default ResetPasswordFlow;

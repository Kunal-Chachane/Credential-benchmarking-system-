
import React, { useState, useEffect } from 'react';
import { authService } from '../services/authService';

const COMMON_PASSWORDS = ['password', 'admin123', 'welcome', 'credential', 'system'];

const ResetPasswordFlow: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState<'request' | 'verify' | 'success'>('request');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState('');
  const [newPassword, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNew, setShowNew] = useState(true); // Default to visible
  const [showConfirm, setShowConfirm] = useState(true); // Default to visible
  const [error, setError] = useState('');
  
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
      setToken(generatedToken);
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
      setError("Input collision: Passwords do not match.");
      return;
    }
    if (strength < 80) {
      setError("Complexity deficit: Passphrase below standards.");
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
    <div className="max-w-4xl mx-auto py-24 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="bg-white rounded-[4.5rem] border-2 border-slate-100 shadow-2xl overflow-hidden">
        <div className="bg-slate-950 p-20 text-white relative">
          <div className="relative z-10">
            <h3 className="text-4xl font-bold mb-4 tracking-tight">Identity Recovery</h3>
            <p className="text-slate-400 text-xl font-medium leading-relaxed">Securing your core credentials via authenticated handshake.</p>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.5h7c-.47 4.75-3.21 8.97-7 10.42V11.5H5V7.2l7-3.89v8.19z" />
            </svg>
          </div>
        </div>

        <div className="p-20">
          {step === 'request' && (
            <form onSubmit={handleRequest} className="space-y-12">
              <div>
                <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Target Identity Email</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl px-10 py-7 text-xl font-medium text-slate-900 outline-none focus:border-blue-500 transition-all shadow-inner"
                />
              </div>
              {error && <p className="text-xl font-bold text-rose-600 bg-rose-50 p-8 rounded-[2rem] border-2 border-rose-100">{error}</p>}
              <button disabled={loading} className="w-full bg-blue-600 text-white py-8 rounded-[2rem] font-bold text-2xl hover:bg-blue-700 transition-all shadow-xl active:scale-95 uppercase tracking-widest">
                {loading ? 'Initializing...' : 'Request Handshake'}
              </button>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleReset} className="space-y-12">
              <div className="bg-blue-50 p-12 rounded-[3.5rem] border-2 border-blue-100 mb-12">
                <p className="text-sm font-bold text-blue-800 uppercase tracking-widest mb-4">Handshake Token Active</p>
                <p className="text-2xl text-blue-600 font-bold truncate">{token}</p>
                <p className="text-base text-blue-400 mt-6 font-bold italic tracking-wide uppercase">Expires in 15 Minutes</p>
              </div>

              <div className="space-y-10">
                <div className="relative group">
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">New Secret Passphrase</label>
                  <div className="relative">
                    <input 
                      type={showNew ? 'text' : 'password'} 
                      required
                      value={newPassword}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl px-10 py-7 text-xl text-slate-900 outline-none focus:border-blue-500 transition-all pr-16 shadow-inner"
                    />
                    <button type="button" onClick={() => setShowNew(!showNew)} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors p-2">
                      {showNew ? (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                      ) : (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      )}
                    </button>
                  </div>
                </div>
                <div className="relative group">
                  <label className="block text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Validate Signature</label>
                  <div className="relative">
                    <input 
                      type={showConfirm ? 'text' : 'password'} 
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-3xl px-10 py-7 text-xl text-slate-900 outline-none focus:border-blue-500 transition-all pr-16 shadow-inner"
                    />
                    <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors p-2">
                      {showConfirm ? (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" /></svg>
                      ) : (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
                  <span>Audit Depth</span>
                  <span className={`text-base font-bold ${strength < 80 ? 'text-amber-500' : 'text-emerald-500'}`}>{strength}% Verified</span>
                </div>
                <div className="h-5 w-full bg-slate-100 rounded-full overflow-hidden p-1 border-2 border-slate-200">
                  <div className={`h-full transition-all duration-700 rounded-full ${strength < 40 ? 'bg-rose-500' : strength < 80 ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{ width: `${strength}%` }}></div>
                </div>
              </div>

              {error && <p className="text-xl font-bold text-rose-600 bg-rose-50 p-8 rounded-[2rem] border-2 border-rose-100">{error}</p>}
              
              <button disabled={loading || strength < 80} className="w-full bg-slate-900 text-white py-8 rounded-[2rem] font-bold text-2xl shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50 uppercase tracking-widest active:scale-95">
                {loading ? 'Processing Cryptography...' : 'Seal Signature'}
              </button>
            </form>
          )}

          {step === 'success' && (
            <div className="text-center py-24 space-y-12">
              <div className="w-32 h-32 bg-emerald-100 text-emerald-600 rounded-[2.5rem] flex items-center justify-center mx-auto shadow-2xl">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div className="space-y-6">
                <h4 className="text-4xl font-bold text-slate-950 tracking-tight">Identity Restored</h4>
                <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">Your security profile has been updated. All active audit sessions have been re-validated.</p>
              </div>
              <button onClick={onComplete} className="w-full bg-blue-600 text-white py-8 rounded-[2rem] font-bold text-2xl hover:bg-blue-700 transition-all shadow-xl uppercase tracking-widest active:scale-95">
                Enter Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordFlow;

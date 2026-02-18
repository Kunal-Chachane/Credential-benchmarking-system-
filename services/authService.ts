
import { ResetToken } from '../types';

// Mock database for tokens
let tokens: ResetToken[] = [];

// Helper to generate secure 32-byte base64 token
const generateSecureToken = () => {
  const array = new Uint8Array(32);
  window.crypto.getRandomValues(array);
  return btoa(String.fromCharCode.apply(null, Array.from(array)));
};

// Mock hashing (simple for demo, in real world use Argon2/bcrypt)
const simpleHash = (str: string) => btoa(str).split('').reverse().join('');

export const authService = {
  requestReset: async (email: string) => {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    
    const rawToken = generateSecureToken();
    const newToken: ResetToken = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      expiresAt: Date.now() + 15 * 60 * 1000, // 15 mins
      tokenHash: simpleHash(rawToken),
      isUsed: false
    };

    // Clean up old tokens for this email
    tokens = tokens.filter(t => t.email !== email);
    tokens.push(newToken);

    console.log(`[SECURE SIMULATION] Email sent to ${email} with token: ${rawToken}`);
    return rawToken;
  },

  validateToken: async (rawToken: string) => {
    const hash = simpleHash(rawToken);
    const tokenRecord = tokens.find(t => t.tokenHash === hash && !t.isUsed && t.expiresAt > Date.now());
    return !!tokenRecord;
  },

  resetPassword: async (rawToken: string, newPassword: string) => {
    const hash = simpleHash(rawToken);
    const index = tokens.findIndex(t => t.tokenHash === hash && !t.isUsed && t.expiresAt > Date.now());
    
    if (index === -1) throw new Error("Invalid or expired token.");

    // Strict Server-side validation simulation
    if (newPassword.length < 12) throw new Error("Server Validation Failed: Password too short.");
    
    // Mark token as used (single use)
    tokens[index].isUsed = true;
    
    // Simulate successful reset
    console.log(`[SECURE SIMULATION] Password for ${tokens[index].email} has been updated using secure hashing.`);
    return true;
  }
};


export enum CredentialLevel {
  Diploma = 'Level 4/5',
  Bachelor = 'Level 6',
  Master = 'Level 7',
  Doctorate = 'Level 8',
  Technical = 'Technical/Vocational'
}

export interface Competency {
  name: string;
  score: number; // 0-100
}

export type CredentialStatus = 'Verified' | 'Pending' | 'Rejected';

export interface Credential {
  id: string;
  title: string;
  institution: string;
  country: string;
  level: CredentialLevel;
  durationMonths: number;
  credits: number;
  accreditation: 'Global' | 'Regional' | 'National' | 'None';
  competencies: Competency[];
  dateIssued: string;
  status: CredentialStatus;
  description?: string;
}

export interface BenchmarkResult {
  matchScore: number;
  equivalency: 'Full' | 'Partial' | 'Gap';
  gaps: string[];
  recommendations: string[];
}

export type ViewState = 'portal' | 'credential-audit' | 'security-audit' | 'reset-password';

export interface ResetToken {
  id: string;
  email: string;
  expiresAt: number;
  tokenHash: string;
  isUsed: boolean;
}

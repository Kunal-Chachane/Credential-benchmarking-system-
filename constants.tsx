
import { Credential, CredentialLevel } from './types';

export const MOCK_CREDENTIALS: Credential[] = [
  {
    id: '1',
    title: 'B.Sc. Computer Science',
    institution: 'Stanford University',
    country: 'USA',
    level: CredentialLevel.Bachelor,
    durationMonths: 48,
    credits: 120,
    accreditation: 'Global',
    dateIssued: '2022-05-15',
    status: 'Verified',
    competencies: [
      { name: 'Algorithms', score: 95 },
      { name: 'Software Engineering', score: 92 },
      { name: 'System Design', score: 88 },
      { name: 'Data Science', score: 85 }
    ]
  },
  {
    id: '2',
    title: 'Bachelor of Engineering',
    institution: 'IIT Bombay',
    country: 'India',
    level: CredentialLevel.Bachelor,
    durationMonths: 48,
    credits: 160,
    accreditation: 'Global',
    dateIssued: '2021-06-20',
    status: 'Verified',
    competencies: [
      { name: 'Algorithms', score: 94 },
      { name: 'Software Engineering', score: 85 },
      { name: 'System Design', score: 82 },
      { name: 'Mathematics', score: 98 }
    ]
  },
  {
    id: '3',
    title: 'M.Sc. Information Technology',
    institution: 'Technical University of Munich',
    country: 'Germany',
    level: CredentialLevel.Master,
    durationMonths: 24,
    credits: 120,
    accreditation: 'Global',
    dateIssued: '2023-09-01',
    status: 'Pending',
    competencies: [
      { name: 'Algorithms', score: 90 },
      { name: 'Artificial Intelligence', score: 95 },
      { name: 'Cloud Computing', score: 92 },
      { name: 'Cybersecurity', score: 88 }
    ]
  }
];

export const COLORS = {
  primary: '#0f172a',
  secondary: '#3b82f6',
  success: '#22c55e',
  warning: '#f59e0b',
  danger: '#ef4444',
  accent: '#8b5cf6'
};

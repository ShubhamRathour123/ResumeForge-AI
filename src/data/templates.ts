import type { ResumeTemplateId } from '@/types/resume';

export const resumeTemplates: { id: ResumeTemplateId; name: string; description: string; atsSafe: boolean }[] = [
  { id: 'modern', name: 'Modern', description: 'Clean structure with strong hierarchy.', atsSafe: true },
  { id: 'minimal', name: 'Minimal', description: 'Compact single-column resume for dense content.', atsSafe: true },
  { id: 'executive', name: 'Executive', description: 'Polished senior leadership format.', atsSafe: true },
  { id: 'corporate', name: 'Corporate', description: 'Conservative format for finance and operations.', atsSafe: true },
  { id: 'ats-friendly', name: 'ATS Friendly', description: 'Strict single-column parser-safe layout.', atsSafe: true }
];

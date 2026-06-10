import type { AtsReport, ResumeData } from '@/types/resume';

const stopWords = new Set(['and','the','with','for','you','our','are','will','job','role','that','this','from','your','have','has','into','using','work','team']);

export function resumeToText(resume: ResumeData) {
  return [
    resume.personalInfo.fullName,
    resume.summary,
    resume.skills.join(' '),
    resume.experience.flatMap(item => [item.position, item.company, ...item.bullets]).join(' '),
    resume.education.flatMap(item => [item.degree, item.institution, item.major]).join(' '),
    resume.projects.flatMap(item => [item.name, item.role, item.technologies.join(' '), ...item.bullets]).join(' '),
    resume.certifications.map(item => `${item.name} ${item.issuer}`).join(' '),
    resume.languages.join(' ')
  ].join(' ').toLowerCase();
}

export function analyzeResumeAgainstJob(resume: ResumeData, jobDescription: string): AtsReport {
  const resumeText = resumeToText(resume);
  const jdTerms = jobDescription.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g) ?? [];
  const required = Array.from(new Set(jdTerms)).filter(term => !stopWords.has(term)).slice(0, 28);
  const matched = required.filter(term => resumeText.includes(term));
  const missingKeywords = required.filter(term => !resumeText.includes(term)).slice(0, 12);
  const hasContact = Boolean(resume.personalInfo.email && resume.personalInfo.phone);
  const hasSummary = resume.summary.length >= 80;
  const hasMetrics = /\d|%|\$|reduced|increased|improved|scaled|saved/i.test(resumeText);
  const hasSkills = resume.skills.length >= 6;
  const structuralScore = [hasContact, hasSummary, hasMetrics, hasSkills].filter(Boolean).length * 5;
  const score = Math.max(0, Math.min(100, Math.round((matched.length / Math.max(required.length, 1)) * 80 + structuralScore)));

  return {
    score,
    missingKeywords,
    skillGaps: missingKeywords.slice(0, 6),
    formattingChecks: [
      hasContact ? 'Contact details present' : 'Add email and phone',
      hasSummary ? 'Summary length is ATS-friendly' : 'Expand summary to 80+ characters',
      hasMetrics ? 'Impact metrics detected' : 'Add quantified achievements',
      hasSkills ? 'Skills section is populated' : 'Add at least 6 targeted skills'
    ],
    recommendations: [
      'Mirror critical job-description terminology truthfully',
      'Move highest-match skills into the top third of the resume',
      'Use standard headings and single-column structure'
    ],
    updatedAt: new Date().toISOString()
  };
}

'use client';

import { create } from 'zustand';
import type { AtsReport, BuilderStep, CountryCode, CoverLetterData, ProfessionId, ResumeData, ResumeTemplateId, WorkExperience } from '../types/resume';
import { professionPresets } from '../data/professions';

const now = () => new Date().toISOString();

const initialResume: ResumeData = {
  id: 'resume-1',
  title: 'Primary Resume',
  stream: 'tech',
  country: 'USA',
  profession: 'frontend-developer',
  template: 'ats-friendly',
  personalInfo: { fullName: '', email: '', phone: '', location: '', website: '', linkedin: '' },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  versions: [{ id: 'v1', name: 'Initial draft', updatedAt: now() }],
  updatedAt: now()
};

interface ResumeState {
  builderStep: BuilderStep;
  resumeData: ResumeData;
  coverLetterData: CoverLetterData;
  atsReport: AtsReport;
  setBuilderStep:(step:BuilderStep)=>void;
  setCountry:(country:CountryCode)=>void;
  setProfession:(profession:ProfessionId)=>void;
  setTemplate:(template:ResumeTemplateId)=>void;
  updatePersonalInfo:(i:Partial<ResumeState['resumeData']['personalInfo']>)=>void;
  updateSummary:(s:string)=>void;
  updateSkills:(skills:string[])=>void;
  addExperience:(e:WorkExperience)=>void;
  updateExperience:(id:string,e:Partial<WorkExperience>)=>void;
  updateCoverLetter:(c:Partial<CoverLetterData>)=>void;
  analyzeAts:(jobDescription:string)=>void;
  saveDraft:(name?:string)=>void;
  loadProfessionPreset:(profession:ProfessionId)=>void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  builderStep: 'personal',
  resumeData: initialResume,
  coverLetterData: { jobTitle:'', tone:'professional', recipientName:'', recipientTitle:'', companyName:'', companyAddress:'', date:new Date().toLocaleDateString(), subject:'', bodyParagraphs:[], jobDescription:'' },
  atsReport: { score: 0, missingKeywords: [], skillGaps: [], formattingChecks: [], recommendations: [], updatedAt: now() },
  setBuilderStep: (builderStep) => set({ builderStep }),
  setCountry: (country) => set(s => ({ resumeData: { ...s.resumeData, country, updatedAt: now() } })),
  setProfession: (profession) => set(s => ({ resumeData: { ...s.resumeData, profession, updatedAt: now() } })),
  setTemplate: (template) => set(s => ({ resumeData: { ...s.resumeData, template, updatedAt: now() } })),
  updatePersonalInfo: (info) => set(s => ({ resumeData: { ...s.resumeData, personalInfo: { ...s.resumeData.personalInfo, ...info }, updatedAt: now() } })),
  updateSummary: (summary) => set(s => ({ resumeData: { ...s.resumeData, summary, updatedAt: now() } })),
  updateSkills: (skills) => set(s => ({ resumeData: { ...s.resumeData, skills, updatedAt: now() } })),
  addExperience: (exp) => set(s => ({ resumeData: { ...s.resumeData, experience: [...s.resumeData.experience, exp], updatedAt: now() } })),
  updateExperience: (id, up) => set(s => ({ resumeData: { ...s.resumeData, experience: s.resumeData.experience.map(e => e.id === id ? { ...e, ...up } : e), updatedAt: now() } })),
  updateCoverLetter: (data) => set(s => ({ coverLetterData: { ...s.coverLetterData, ...data } })),
  analyzeAts: (jobDescription) => set(s => {
    const words = jobDescription.toLowerCase().match(/[a-z][a-z+#.-]{2,}/g) ?? [];
    const required = Array.from(new Set(words)).filter(w => !['and','the','with','for','you','our','are','will','job','role'].includes(w)).slice(0, 18);
    const resumeText = JSON.stringify(s.resumeData).toLowerCase();
    const missingKeywords = required.filter(word => !resumeText.includes(word)).slice(0, 10);
    const preset = professionPresets.find(p => p.id === s.resumeData.profession);
    const skillGaps = (preset?.suggestedSkills ?? []).filter(skill => !resumeText.includes(skill.toLowerCase())).slice(0, 6);
    const score = Math.max(38, Math.min(98, 100 - missingKeywords.length * 4 - skillGaps.length * 3));
    return { atsReport: { score, missingKeywords, skillGaps, formattingChecks: ['Single-column layout', 'Standard headings', 'No critical tables'], recommendations: ['Add missing keywords only where truthful', 'Use metric-led bullets', 'Match title and core skills to target role'], updatedAt: now() } };
  }),
  saveDraft: (name = 'Saved draft') => set(s => ({ resumeData: { ...s.resumeData, versions: [{ id: crypto.randomUUID(), name, updatedAt: now(), atsScore: s.atsReport.score }, ...s.resumeData.versions], updatedAt: now() } })),
  loadProfessionPreset: (profession) => set(s => {
    const preset = professionPresets.find(p => p.id === profession);
    return { resumeData: { ...s.resumeData, profession, skills: preset?.suggestedSkills ?? s.resumeData.skills, summary: preset ? `${preset.title} with experience delivering measurable business outcomes through ${preset.suggestedSkills.slice(0, 3).join(', ')}.` : s.resumeData.summary, updatedAt: now() } };
  })
}));

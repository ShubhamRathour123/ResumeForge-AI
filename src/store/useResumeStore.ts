'use client';

import { create } from 'zustand';
import type { AdvancedCertifications, AtsReport, BuilderStep, CountryCode, CoverLetterData, DraftSaveStatus, Education, ProfessionId, Project, ResumeData, ResumeTemplateId, WorkExperience } from '../types/resume';
import { analyzeResumeAgainstJob } from '../lib/ats';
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
  draftSaveStatus: DraftSaveStatus;
  setBuilderStep:(step:BuilderStep)=>void;
  setCountry:(country:CountryCode)=>void;
  setProfession:(profession:ProfessionId)=>void;
  setTemplate:(template:ResumeTemplateId)=>void;
  updatePersonalInfo:(i:Partial<ResumeState['resumeData']['personalInfo']>)=>void;
  updateSummary:(s:string)=>void;
  updateSkills:(skills:string[])=>void;
  addSkill:()=>void;
  addEducation:(e:Education)=>void;
  updateEducation:(id:string,e:Partial<Education>)=>void;
  addProject:(p:Project)=>void;
  updateProject:(id:string,p:Partial<Project>)=>void;
  addCertification:(c:AdvancedCertifications)=>void;
  updateCertification:(id:string,c:Partial<AdvancedCertifications>)=>void;
  updateLanguages:(languages:string[])=>void;
  addLanguage:()=>void;
  addExperience:(e:WorkExperience)=>void;
  updateExperience:(id:string,e:Partial<WorkExperience>)=>void;
  deleteExperience:(id:string)=>void;
  updateCoverLetter:(c:Partial<CoverLetterData>)=>void;
  setCoverLetterBody:(body:string)=>void;
  analyzeAts:(jobDescription:string)=>void;
  setAtsReport:(report:AtsReport)=>void;
  saveDraft:(name?:string)=>void;
  setDraftSaveStatus:(status:DraftSaveStatus)=>void;
  loadProfessionPreset:(profession:ProfessionId)=>void;
}

export const useResumeStore = create<ResumeState>((set) => ({
  builderStep: 'personal',
  resumeData: initialResume,
  coverLetterData: { jobTitle:'', tone:'professional', recipientName:'', recipientTitle:'', companyName:'', companyAddress:'', date:new Date().toLocaleDateString(), subject:'', bodyParagraphs:[], jobDescription:'', targetIndustry:'', coreAchievements:'', experienceHooks:'' },
  atsReport: { score: 0, missingKeywords: [], skillGaps: [], formattingChecks: [], recommendations: [], updatedAt: now() },
  draftSaveStatus: 'idle',
  setBuilderStep: (builderStep) => set({ builderStep }),
  setCountry: (country) => set(s => ({ resumeData: { ...s.resumeData, country, updatedAt: now() } })),
  setProfession: (profession) => set(s => ({ resumeData: { ...s.resumeData, profession, updatedAt: now() } })),
  setTemplate: (template) => set(s => ({ resumeData: { ...s.resumeData, template, updatedAt: now() } })),
  updatePersonalInfo: (info) => set(s => ({ resumeData: { ...s.resumeData, personalInfo: { ...s.resumeData.personalInfo, ...info }, updatedAt: now() } })),
  updateSummary: (summary) => set(s => ({ resumeData: { ...s.resumeData, summary, updatedAt: now() } })),
  updateSkills: (skills) => set(s => ({ resumeData: { ...s.resumeData, skills, updatedAt: now() } })),
  addSkill: () => set(s => ({ resumeData: { ...s.resumeData, skills: [...s.resumeData.skills, ''], updatedAt: now() } })),
  addEducation: (education) => set(s => ({ resumeData: { ...s.resumeData, education: [...s.resumeData.education, education], updatedAt: now() } })),
  updateEducation: (id, up) => set(s => ({ resumeData: { ...s.resumeData, education: s.resumeData.education.map(e => e.id === id ? { ...e, ...up } : e), updatedAt: now() } })),
  addProject: (project) => set(s => ({ resumeData: { ...s.resumeData, projects: [...s.resumeData.projects, project], updatedAt: now() } })),
  updateProject: (id, up) => set(s => ({ resumeData: { ...s.resumeData, projects: s.resumeData.projects.map(p => p.id === id ? { ...p, ...up } : p), updatedAt: now() } })),
  addCertification: (certification) => set(s => ({ resumeData: { ...s.resumeData, certifications: [...s.resumeData.certifications, certification], updatedAt: now() } })),
  updateCertification: (id, up) => set(s => ({ resumeData: { ...s.resumeData, certifications: s.resumeData.certifications.map(c => c.id === id ? { ...c, ...up } : c), updatedAt: now() } })),
  updateLanguages: (languages) => set(s => ({ resumeData: { ...s.resumeData, languages, updatedAt: now() } })),
  addLanguage: () => set(s => ({ resumeData: { ...s.resumeData, languages: [...s.resumeData.languages, ''], updatedAt: now() } })),
  addExperience: (exp) => set(s => ({ resumeData: { ...s.resumeData, experience: [...s.resumeData.experience, exp], updatedAt: now() } })),
  updateExperience: (id, up) => set(s => ({ resumeData: { ...s.resumeData, experience: s.resumeData.experience.map(e => e.id === id ? { ...e, ...up } : e), updatedAt: now() } })),
  deleteExperience: (id) => set(s => ({ resumeData: { ...s.resumeData, experience: s.resumeData.experience.filter(e => e.id !== id), updatedAt: now() } })),
  updateCoverLetter: (data) => set(s => ({ coverLetterData: { ...s.coverLetterData, ...data } })),
  setCoverLetterBody: (body) => set(s => ({ coverLetterData: { ...s.coverLetterData, bodyParagraphs: body.split(/\n{2,}/).map(p => p.trim()).filter(Boolean) } })),
  analyzeAts: (jobDescription) => set(s => {
    return { atsReport: analyzeResumeAgainstJob(s.resumeData, jobDescription) };
  }),
  setAtsReport: (atsReport) => set({ atsReport }),
  saveDraft: (name = 'Saved draft') => set(s => ({ draftSaveStatus: 'saving', resumeData: { ...s.resumeData, versions: [{ id: crypto.randomUUID(), name, updatedAt: now(), atsScore: s.atsReport.score }, ...s.resumeData.versions], updatedAt: now() } })),
  setDraftSaveStatus: (draftSaveStatus) => set({ draftSaveStatus }),
  loadProfessionPreset: (profession) => set(s => {
    const preset = professionPresets.find(p => p.id === profession);
    return { resumeData: { ...s.resumeData, profession, skills: preset?.suggestedSkills ?? s.resumeData.skills, summary: preset ? `${preset.title} with experience delivering measurable business outcomes through ${preset.suggestedSkills.slice(0, 3).join(', ')}.` : s.resumeData.summary, updatedAt: now() } };
  })
}));

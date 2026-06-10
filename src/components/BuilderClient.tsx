'use client';

import { Save } from 'lucide-react';
import { TemplateProvider } from '@/components/templates/TemplateProvider';
import { countryFormats } from '@/data/countries';
import { professionPresets } from '@/data/professions';
import { resumeTemplates } from '@/data/templates';
import { useResumeStore } from '@/store/useResumeStore';
import type { BuilderStep, CountryCode, ProfessionId, ResumeTemplateId } from '@/types/resume';

const steps: { id: BuilderStep; label: string }[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'languages', label: 'Languages' },
  { id: 'preview', label: 'Preview' }
];

export function BuilderClient() {
  const { builderStep, resumeData, setBuilderStep, setCountry, setProfession, setTemplate, updatePersonalInfo, updateSummary, updateSkills, loadProfessionPreset, saveDraft } = useResumeStore();

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="space-y-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="grid grid-cols-2 gap-2">
            {steps.map(step => (
              <button key={step.id} onClick={() => setBuilderStep(step.id)} className={`rounded-md px-3 py-2 text-left text-sm font-semibold ${builderStep === step.id ? 'bg-ink text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{step.label}</button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h1 className="text-xl font-bold text-ink">Resume Builder</h1>
          <div className="mt-4 grid gap-3">
            <input aria-label="Full name" placeholder="Full name" value={resumeData.personalInfo.fullName} onChange={e => updatePersonalInfo({ fullName: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
            <input aria-label="Email" placeholder="Email" value={resumeData.personalInfo.email} onChange={e => updatePersonalInfo({ email: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
            <input aria-label="Phone" placeholder="Phone" value={resumeData.personalInfo.phone} onChange={e => updatePersonalInfo({ phone: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
            <input aria-label="Location" placeholder="Location" value={resumeData.personalInfo.location} onChange={e => updatePersonalInfo({ location: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
            <textarea aria-label="Professional summary" placeholder="Professional summary" value={resumeData.summary} onChange={e => updateSummary(e.target.value)} className="min-h-28 rounded-md border border-slate-300 px-3 py-2" />
            <textarea aria-label="Skills" placeholder="Skills, comma separated" value={resumeData.skills.join(', ')} onChange={e => updateSkills(e.target.value.split(',').map(s => s.trim()).filter(Boolean))} className="min-h-20 rounded-md border border-slate-300 px-3 py-2" />
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="grid gap-3">
            <select aria-label="Country format" value={resumeData.country} onChange={e => setCountry(e.target.value as CountryCode)} className="rounded-md border border-slate-300 px-3 py-2">
              {countryFormats.map(country => <option key={country.code} value={country.code}>{country.name}</option>)}
            </select>
            <select aria-label="Profession preset" value={resumeData.profession} onChange={e => loadProfessionPreset(e.target.value as ProfessionId)} className="rounded-md border border-slate-300 px-3 py-2">
              {professionPresets.map(preset => <option key={preset.id} value={preset.id}>{preset.title}</option>)}
            </select>
            <select aria-label="Template" value={resumeData.template} onChange={e => setTemplate(e.target.value as ResumeTemplateId)} className="rounded-md border border-slate-300 px-3 py-2">
              {resumeTemplates.map(template => <option key={template.id} value={template.id}>{template.name}</option>)}
            </select>
            <button onClick={() => saveDraft()} className="inline-flex items-center justify-center gap-2 rounded-md bg-forge px-4 py-2 text-sm font-semibold text-white"><Save size={16} /> Save draft</button>
          </div>
        </div>
      </section>
      <section className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-100 p-4">
        <TemplateProvider />
      </section>
    </div>
  );
}

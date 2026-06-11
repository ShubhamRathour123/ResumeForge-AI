'use client';

import { Download, Plus, Save } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { usePDF } from '@react-pdf/renderer';
import { ResumePDFDocument } from '@/components/ResumePDFDocument';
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
  const saveTimer = useRef<ReturnType<typeof setTimeout>>();
  const { builderStep, resumeData, draftSaveStatus, setBuilderStep, setCountry, setTemplate, updatePersonalInfo, updateSummary, updateSkills, addSkill, updateLanguages, addLanguage, addExperience, updateExperience, deleteExperience, addEducation, updateEducation, addProject, updateProject, addCertification, updateCertification, loadProfessionPreset, saveDraft, setDraftSaveStatus } = useResumeStore();
  const [pdfInstance, updatePdf] = usePDF({ document: <ResumePDFDocument resume={resumeData} /> });
  const stepIndex = steps.findIndex(step => step.id === builderStep);

  useEffect(() => {
    updatePdf(<ResumePDFDocument resume={resumeData} />);
  }, [resumeData, updatePdf]);

  const addCurrentItem = () => {
    if (builderStep === 'experience') addExperience({ id: crypto.randomUUID(), company: '', position: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] });
    if (builderStep === 'education') addEducation({ id: crypto.randomUUID(), institution: '', degree: '', major: '', location: '', graduationDate: '' });
    if (builderStep === 'projects') addProject({ id: crypto.randomUUID(), name: '', role: '', bullets: [''], technologies: [] });
    if (builderStep === 'certifications') addCertification({ id: crypto.randomUUID(), name: '', issuer: '', dateObtained: '' });
  };

  const persistDraft = () => {
    saveDraft();
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try {
        const snapshot = useResumeStore.getState().resumeData;
        const response = await fetch('/api/resumes/draft', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(snapshot) });
        setDraftSaveStatus(response.ok ? 'saved' : 'error');
      } catch {
        setDraftSaveStatus('error');
      }
    }, 500);
  };

  const nextStep = () => setBuilderStep(steps[Math.min(stepIndex + 1, steps.length - 1)].id);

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
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-xl font-bold text-ink dark:text-white">Resume Builder</h1>
          <div className="mt-4 grid gap-3">
            {builderStep === 'personal' && <>
              <input aria-label="Full name" placeholder="Full name" value={resumeData.personalInfo.fullName} onChange={e => updatePersonalInfo({ fullName: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input aria-label="Email" placeholder="Email" value={resumeData.personalInfo.email} onChange={e => updatePersonalInfo({ email: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input aria-label="Phone" placeholder="Phone" value={resumeData.personalInfo.phone} onChange={e => updatePersonalInfo({ phone: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input aria-label="Location" placeholder="Location" value={resumeData.personalInfo.location} onChange={e => updatePersonalInfo({ location: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <textarea aria-label="Professional summary" placeholder="Professional summary" value={resumeData.summary} onChange={e => updateSummary(e.target.value)} className="min-h-28 rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
            </>}
            {builderStep === 'experience' && <EditableList items={resumeData.experience} empty="No experience added." onAdd={addCurrentItem} onDelete={deleteExperience} render={(item) => <>
              <input placeholder="Position" value={item.position} onChange={e => updateExperience(item.id, { position: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input placeholder="Company" value={item.company} onChange={e => updateExperience(item.id, { company: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <textarea placeholder="Achievement bullets, one per line" value={item.bullets.join('\n')} onChange={e => updateExperience(item.id, { bullets: e.target.value.split('\n').filter(Boolean) })} className="min-h-24 rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
            </>} />}
            {builderStep === 'education' && <EditableList items={resumeData.education} empty="No education added." onAdd={addCurrentItem} render={(item) => <>
              <input placeholder="Degree" value={item.degree} onChange={e => updateEducation(item.id, { degree: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input placeholder="Institution" value={item.institution} onChange={e => updateEducation(item.id, { institution: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
            </>} />}
            {builderStep === 'skills' && <div className="grid gap-2">{resumeData.skills.map((skill, index) => <input key={index} aria-label={`Skill ${index + 1}`} placeholder="Skill" value={skill} onChange={e => updateSkills(resumeData.skills.map((value, i) => i === index ? e.target.value : value))} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />)}<button onClick={addSkill} className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-slate-700"><Plus size={16} /> Add Skill</button></div>}
            {builderStep === 'projects' && <EditableList items={resumeData.projects} empty="No projects added." onAdd={addCurrentItem} render={(item) => <>
              <input placeholder="Project name" value={item.name} onChange={e => updateProject(item.id, { name: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input placeholder="Technologies, comma separated" value={item.technologies.join(', ')} onChange={e => updateProject(item.id, { technologies: e.target.value.split(',').map(v => v.trim()).filter(Boolean) })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
            </>} />}
            {builderStep === 'certifications' && <EditableList items={resumeData.certifications} empty="No certifications added." onAdd={addCurrentItem} render={(item) => <>
              <input placeholder="Certification" value={item.name} onChange={e => updateCertification(item.id, { name: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
              <input placeholder="Issuer" value={item.issuer} onChange={e => updateCertification(item.id, { issuer: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
            </>} />}
            {builderStep === 'languages' && <div className="grid gap-2">{resumeData.languages.map((language, index) => <input key={index} aria-label={`Language ${index + 1}`} placeholder="Language" value={language} onChange={e => updateLanguages(resumeData.languages.map((value, i) => i === index ? e.target.value : value))} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />)}<button onClick={addLanguage} className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-slate-700"><Plus size={16} /> Add Language</button></div>}
            {builderStep === 'preview' && <p className="text-sm text-slate-600 dark:text-slate-300">Review the live preview, save a draft, or download the CV.</p>}
            <div className="flex gap-2">
              <button onClick={nextStep} className="rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-ink">Next</button>
              {['experience','education','projects','certifications'].includes(builderStep) && <button onClick={addCurrentItem} className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold dark:border-slate-700"><Plus size={16} /> Add</button>}
            </div>
          </div>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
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
            <button onClick={persistDraft} className="inline-flex items-center justify-center gap-2 rounded-md bg-forge px-4 py-2 text-sm font-semibold text-white"><Save size={16} /> {draftSaveStatus === 'saving' ? 'Saving...' : 'Save draft'}</button>
            <a href={pdfInstance.url ?? undefined} download={`${resumeData.personalInfo.fullName || 'resume'}-cv.pdf`} aria-disabled={!pdfInstance.url || pdfInstance.loading} className={`inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-ink ${!pdfInstance.url || pdfInstance.loading ? 'pointer-events-none opacity-50' : ''}`}><Download size={16} /> {pdfInstance.loading ? 'Compiling PDF...' : 'Download CV'}</a>
          </div>
        </div>
      </section>
      <section className="resume-print-area overflow-x-auto rounded-lg border border-slate-200 bg-slate-100 p-4 dark:border-slate-800 dark:bg-slate-900">
        <TemplateProvider />
      </section>
    </div>
  );
}

function EditableList<T extends { id: string }>({ items, empty, onAdd, onDelete, render }: { items: T[]; empty: string; onAdd: () => void; onDelete?: (id: string) => void; render: (item: T) => React.ReactNode }) {
  if (!items.length) return <button onClick={onAdd} className="rounded-md border border-dashed border-slate-300 px-4 py-8 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300">{empty} Add one.</button>;
  return <div className="grid gap-4">{items.map(item => <div key={item.id} className="grid gap-2 rounded-md border border-slate-200 p-3 dark:border-slate-800"><div className="flex justify-end">{onDelete && <button onClick={() => onDelete(item.id)} className="rounded-md px-2 py-1 text-xs font-semibold text-signal hover:bg-rose-50 dark:hover:bg-rose-950">Delete</button>}</div>{render(item)}</div>)}</div>;
}

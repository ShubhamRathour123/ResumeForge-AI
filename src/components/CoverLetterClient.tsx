'use client';

import { Download } from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';
import type { CoverLetterTone } from '@/types/resume';

const tones: CoverLetterTone[] = ['professional', 'confident', 'warm', 'concise'];

export function CoverLetterClient() {
  const { coverLetterData, resumeData, updateCoverLetter } = useResumeStore();
  const body = coverLetterData.bodyParagraphs.length ? coverLetterData.bodyParagraphs : [
    `I am applying for the ${coverLetterData.jobTitle || 'target'} role at ${coverLetterData.companyName || 'your company'}.`,
    `${resumeData.summary || 'My background aligns with the role requirements and business goals.'}`,
    'I would welcome the opportunity to discuss how I can contribute measurable results.'
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h1 className="text-2xl font-bold text-ink">Cover Letter</h1>
        <div className="mt-4 grid gap-3">
          <input aria-label="Job title" placeholder="Job title" value={coverLetterData.jobTitle} onChange={e => updateCoverLetter({ jobTitle: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
          <input aria-label="Company" placeholder="Company" value={coverLetterData.companyName} onChange={e => updateCoverLetter({ companyName: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2" />
          <select aria-label="Tone" value={coverLetterData.tone} onChange={e => updateCoverLetter({ tone: e.target.value as CoverLetterTone })} className="rounded-md border border-slate-300 px-3 py-2">{tones.map(tone => <option key={tone}>{tone}</option>)}</select>
          <textarea aria-label="Job description" placeholder="Job description" value={coverLetterData.jobDescription} onChange={e => updateCoverLetter({ jobDescription: e.target.value })} className="min-h-36 rounded-md border border-slate-300 px-3 py-2" />
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white"><Download size={16} /> Export PDF/DOCX</button>
        </div>
      </section>
      <article className="rounded-lg border border-slate-200 bg-white p-8 leading-7 text-slate-800">
        <p>{coverLetterData.date}</p>
        <h2 className="mt-6 text-xl font-bold text-ink">{coverLetterData.subject || `Application for ${coverLetterData.jobTitle || 'Open Role'}`}</h2>
        {body.map((paragraph, index) => <p key={index} className="mt-4">{paragraph}</p>)}
      </article>
    </div>
  );
}

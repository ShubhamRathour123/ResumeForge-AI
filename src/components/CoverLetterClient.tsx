'use client';

import { Download, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useResumeStore } from '@/store/useResumeStore';
import type { CoverLetterTone } from '@/types/resume';

const tones: CoverLetterTone[] = ['professional', 'confident', 'warm', 'concise'];

export function CoverLetterClient() {
  const { coverLetterData, resumeData, updateCoverLetter, setCoverLetterBody } = useResumeStore();
  const [isGenerating, setIsGenerating] = useState(false);
  const body = coverLetterData.bodyParagraphs.length ? coverLetterData.bodyParagraphs : [
    `I am applying for the ${coverLetterData.jobTitle || 'target'} role at ${coverLetterData.companyName || 'your company'}.`,
    `${resumeData.summary || 'My background aligns with the role requirements and business goals.'}`,
    'I would welcome the opportunity to discuss how I can contribute measurable results.'
  ];
  const text = [coverLetterData.date, coverLetterData.subject || `Application for ${coverLetterData.jobTitle || 'Open Role'}`, ...body].join('\n\n');

  const generate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/ai/cover-letter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...coverLetterData, resume: resumeData })
      });
      const result = await response.json();
      if (response.ok && result.text) setCoverLetterBody(result.text);
    } finally {
      setIsGenerating(false);
    }
  };

  const exportTxt = () => {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${coverLetterData.companyName || 'cover-letter'}-${coverLetterData.jobTitle || 'role'}.txt`.replace(/\s+/g, '-').toLowerCase();
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-ink dark:text-white">Cover Letter</h1>
        <div className="mt-4 grid gap-3">
          <input aria-label="Job title" placeholder="Job title" value={coverLetterData.jobTitle} onChange={e => updateCoverLetter({ jobTitle: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <input aria-label="Company" placeholder="Company" value={coverLetterData.companyName} onChange={e => updateCoverLetter({ companyName: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <input aria-label="Target industry" placeholder="Target industry" value={coverLetterData.targetIndustry} onChange={e => updateCoverLetter({ targetIndustry: e.target.value })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <select aria-label="Professional tone" value={coverLetterData.tone} onChange={e => updateCoverLetter({ tone: e.target.value as CoverLetterTone })} className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950">{tones.map(tone => <option key={tone}>{tone}</option>)}</select>
          <textarea aria-label="Core achievements" placeholder="Core achievements" value={coverLetterData.coreAchievements} onChange={e => updateCoverLetter({ coreAchievements: e.target.value })} className="min-h-24 rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <textarea aria-label="Custom experience hooks" placeholder="Custom experience hooks" value={coverLetterData.experienceHooks} onChange={e => updateCoverLetter({ experienceHooks: e.target.value })} className="min-h-24 rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <textarea aria-label="Job description" placeholder="Job description" value={coverLetterData.jobDescription} onChange={e => updateCoverLetter({ jobDescription: e.target.value })} className="min-h-36 rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
          <button onClick={generate} disabled={isGenerating} className="inline-flex items-center justify-center gap-2 rounded-md bg-forge px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"><Sparkles size={16} /> {isGenerating ? 'Generating...' : 'Generate'}</button>
          <button onClick={exportTxt} className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-ink"><Download size={16} /> Export TXT</button>
        </div>
      </section>
      <article className="rounded-lg border border-slate-200 bg-white p-8 leading-7 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
        <p>{coverLetterData.date}</p>
        <h2 className="mt-6 text-xl font-bold text-ink dark:text-white">{coverLetterData.subject || `Application for ${coverLetterData.jobTitle || 'Open Role'}`}</h2>
        {body.map((paragraph, index) => <p key={index} className="mt-4">{paragraph}</p>)}
      </article>
    </div>
  );
}

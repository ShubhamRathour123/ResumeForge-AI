'use client';

import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';
import type { ResumeData } from '../../types/resume';

const templateStyles = {
  modern: 'font-sans border-t-4 border-forge',
  minimal: 'font-sans text-[13px]',
  executive: 'font-serif text-neutral-950',
  corporate: 'font-sans tracking-tight border border-slate-200',
  'ats-friendly': 'font-sans shadow-none'
};

const Layout = ({ d, styles, children }: { d: ResumeData; styles: string; children?: React.ReactNode }) => (
  <article className={`mx-auto w-full max-w-[8.5in] bg-white p-8 text-slate-900 print:max-w-full print:p-0 ${styles}`}>
    <section className="border-b pb-4 mb-4">
      <h1 className="text-3xl font-extrabold uppercase tracking-tight">{d.personalInfo.fullName || 'Your Name'}</h1>
      <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-600 font-mono">
        <span>{d.personalInfo.email}</span><span>{d.personalInfo.phone}</span><span>{d.personalInfo.location}</span>
        {d.personalInfo.linkedin && <span>{d.personalInfo.linkedin}</span>}{d.personalInfo.gitHub && <span>{d.personalInfo.gitHub}</span>}{d.personalInfo.portfolio && <span>{d.personalInfo.portfolio}</span>}
      </div>
    </section>
    {d.summary && <section className="mb-4"><h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Summary</h2><p className="text-sm leading-relaxed">{d.summary}</p></section>}
    {children}
    {d.skills.length > 0 && <section className="mb-4 print:break-inside-avoid"><h2 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">Skills</h2><p className="text-sm leading-6">{d.skills.join(' · ')}</p></section>}
    <section className="mb-4">
      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Experience</h2>
      <div className="space-y-3">
        {d.experience.map(e => (
          <div key={e.id} className="print:break-inside-avoid">
            <div className="flex justify-between items-baseline"><h3 className="text-base font-bold">{e.position} <span className="font-medium text-slate-500">at {e.company}</span></h3><span className="text-sm font-mono text-slate-500">{e.startDate} - {e.current?'Present':e.endDate}</span></div>
            <ul className="list-disc pl-5 mt-1 space-y-0.5">{e.bullets.map((b,i)=><li key={i} className="text-sm text-slate-700">{b}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
    {d.projects.length > 0 && <section className="mb-4"><h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Projects</h2>{d.projects.map(project => <div key={project.id} className="mb-2"><h3 className="text-sm font-bold">{project.name}</h3><p className="text-sm text-slate-600">{project.technologies.join(', ')}</p></div>)}</section>}
    {d.education.length > 0 && <section className="mb-4"><h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Education</h2>{d.education.map(education => <p key={education.id} className="text-sm"><strong>{education.degree}</strong>, {education.institution}</p>)}</section>}
    {d.certifications.length > 0 && <section className="mb-4"><h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Certifications</h2>{d.certifications.map(cert => <p key={cert.id} className="text-sm">{cert.name} - {cert.issuer}</p>)}</section>}
    {d.languages.length > 0 && <section><h2 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">Languages</h2><p className="text-sm">{d.languages.join(', ')}</p></section>}
  </article>
);

export const TemplateProvider = () => {
  const d = useResumeStore(s => s.resumeData);
  return (
    <Layout d={d} styles={templateStyles[d.template]}>
      {d.skillsMatrix && <section className="mb-4 print:break-inside-avoid"><h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Skills Matrix</h2><div className="rounded bg-slate-50 p-2 text-sm font-mono">{Object.entries(d.skillsMatrix).map(([c,l])=><div key={c}><strong>{c}:</strong> {l.join(', ')}</div>)}</div></section>}
    </Layout>
  );
};

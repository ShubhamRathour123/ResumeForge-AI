'use client';

import { Gauge } from 'lucide-react';
import { useResumeStore } from '@/store/useResumeStore';

export function AtsClient() {
  const { atsReport, analyzeAts } = useResumeStore();

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <section className="rounded-lg border border-slate-200 bg-white p-5">
        <h1 className="text-2xl font-bold text-ink">ATS Optimizer</h1>
        <textarea aria-label="Job description" onChange={e => analyzeAts(e.target.value)} placeholder="Paste job description" className="mt-4 min-h-80 w-full rounded-md border border-slate-300 p-3" />
      </section>
      <aside className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <Gauge className="text-forge" aria-hidden />
          <div>
            <p className="text-sm font-medium text-slate-500">ATS Score</p>
            <p className="text-4xl font-bold text-ink">{atsReport.score}</p>
          </div>
        </div>
        <ReportList title="Missing Keywords" items={atsReport.missingKeywords} />
        <ReportList title="Skill Gaps" items={atsReport.skillGaps} />
        <ReportList title="Formatting Checks" items={atsReport.formattingChecks} />
        <ReportList title="Recommendations" items={atsReport.recommendations} />
      </aside>
    </div>
  );
}

function ReportList({ title, items }: { title: string; items: string[] }) {
  return <section className="mt-5"><h2 className="text-sm font-bold text-ink">{title}</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">{items.length ? items.map(item => <li key={item}>{item}</li>) : <li>No issues yet.</li>}</ul></section>;
}

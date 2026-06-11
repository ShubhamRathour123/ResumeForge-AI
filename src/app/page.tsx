import Link from 'next/link';
import { ArrowRight, FileText, Gauge, LayoutDashboard } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';

const features = [
  { href: '/builder', icon: FileText, title: 'AI Resume Builder', copy: 'Structured resume flow with preview, draft state, and versioning.' },
  { href: '/ats', icon: Gauge, title: 'ATS Optimizer', copy: 'Keyword match, skill gaps, formatting checks, and recommendations.' },
  { href: '/dashboard', icon: LayoutDashboard, title: 'Dashboard', copy: 'Manage resumes, cover letters, ATS reports, and profile settings.' }
];

export default function HomePage() {
  return (
    <SaasShell>
      <section className="grid min-h-[calc(100vh-12rem)] content-center gap-10 py-10 md:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forge">ResumeForge AI</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 md:text-6xl">Build ATS-ready resumes for any market.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">Create tailored resumes, benchmark against job descriptions, and generate focused cover letters with country and profession-aware guidance.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/builder" className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900">
              Start builder <ArrowRight size={16} />
            </Link>
            <Link href="/ats" className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-white dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900">
              Check ATS score
            </Link>
          </div>
        </div>
        <div className="grid gap-3">
          {features.map((feature) => (
            <Link key={feature.href} href={feature.href} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
              <feature.icon className="text-forge" size={24} aria-hidden />
              <h2 className="mt-4 text-xl font-semibold text-slate-900 dark:text-slate-100">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.copy}</p>
            </Link>
          ))}
        </div>
      </section>
    </SaasShell>
  );
}

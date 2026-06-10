import { FileText, Gauge, Mail, Settings } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';

const cards = [
  { title: 'Resumes', value: '1 active', icon: FileText },
  { title: 'Cover Letters', value: 'Draft ready', icon: Mail },
  { title: 'ATS Reports', value: 'Latest score tracked', icon: Gauge },
  { title: 'Profile Settings', value: 'Free plan', icon: Settings }
];

export default function DashboardPage() {
  return (
    <SaasShell>
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-ink">Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage resumes, cover letters, ATS reports, and account settings.</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map(card => (
          <article key={card.title} className="rounded-lg border border-slate-200 bg-white p-5">
            <card.icon className="text-forge" aria-hidden />
            <h2 className="mt-4 text-lg font-semibold text-ink">{card.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{card.value}</p>
          </article>
        ))}
      </section>
    </SaasShell>
  );
}

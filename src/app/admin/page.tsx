import { BarChart3, Flag, LayoutTemplate, Users } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';
import { countryFormats } from '@/data/countries';
import { professionPresets } from '@/data/professions';
import { resumeTemplates } from '@/data/templates';

const stats = [
  { label: 'Users', value: 'Auth ready', icon: Users },
  { label: 'Templates', value: resumeTemplates.length, icon: LayoutTemplate },
  { label: 'Countries', value: countryFormats.length, icon: Flag },
  { label: 'Professions', value: professionPresets.length, icon: BarChart3 }
];

export default function AdminPage() {
  return (
    <SaasShell>
      <h1 className="text-3xl font-bold tracking-tight text-ink">Admin</h1>
      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(stat => (
          <article key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5">
            <stat.icon className="text-forge" aria-hidden />
            <h2 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{stat.label}</h2>
            <p className="mt-1 text-2xl font-bold text-ink">{stat.value}</p>
          </article>
        ))}
      </section>
    </SaasShell>
  );
}

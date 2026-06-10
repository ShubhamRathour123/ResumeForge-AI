import { Check } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';

const plans = [
  { name: 'Free', price: '$0', features: ['1 resume', 'Basic ATS report', '3 cover letters'] },
  { name: 'Pro', price: '$12/mo', features: ['Unlimited resumes', 'Advanced ATS reports', 'PDF/DOCX exports', 'Version history'] }
];

export default function PricingPage() {
  return (
    <SaasShell>
      <h1 className="text-3xl font-bold tracking-tight text-ink">Plans</h1>
      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {plans.map(plan => (
          <article key={plan.name} className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-bold text-ink">{plan.name}</h2>
            <p className="mt-2 text-3xl font-bold">{plan.price}</p>
            <ul className="mt-5 space-y-2 text-sm text-slate-600">{plan.features.map(feature => <li key={feature} className="flex items-center gap-2"><Check size={16} className="text-forge" /> {feature}</li>)}</ul>
          </article>
        ))}
      </section>
    </SaasShell>
  );
}

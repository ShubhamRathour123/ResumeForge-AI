import { Github, Mail } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';

export default function SignInPage() {
  return (
    <SaasShell>
      <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-2xl font-bold text-ink">Sign in</h1>
        <div className="mt-6 grid gap-3">
          <button className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-white">Continue with Google</button>
          <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold"><Github size={16} /> Continue with GitHub</button>
          <button className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold"><Mail size={16} /> Continue with Email</button>
        </div>
      </section>
    </SaasShell>
  );
}

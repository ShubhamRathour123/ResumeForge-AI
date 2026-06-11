'use client';

import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { Github, Mail } from 'lucide-react';
import { useState } from 'react';

type AuthMode = 'sign-in' | 'sign-up';

const oauthProviders = [
  ['google', 'Google'],
  ['github', 'GitHub'],
  ['azure-ad', 'Microsoft'],
  ['apple', 'Apple']
];

export function AuthForm({ mode }: { mode: AuthMode }) {
  const [adminId, setAdminId] = useState('');
  const isSignUp = mode === 'sign-up';

  const submitCredentials = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await signIn('credentials', {
      email: String(form.get('email') ?? ''),
      password: String(form.get('password') ?? ''),
      callbackUrl: '/dashboard'
    });
  };

  return (
    <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{isSignUp ? 'Create account' : 'Sign in'}</h1>
      <form onSubmit={submitCredentials} className="mt-6 grid gap-3">
        {isSignUp && <input name="name" aria-label="Full name" placeholder="Full name" className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />}
        <input name="email" aria-label="Email" type="email" placeholder="Email" required className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
        <input name="password" aria-label="Password" type="password" placeholder="Password" required className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />
        {isSignUp && <input name="company" aria-label="Company or role" placeholder="Company or role" className="rounded-md border border-slate-300 px-3 py-2 dark:border-slate-700 dark:bg-slate-950" />}
        <button className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-3 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900"><Mail size={16} /> {isSignUp ? 'Register' : 'Continue'}</button>
      </form>
      <div className="mt-5 grid gap-3">
        {oauthProviders.map(([id, label]) => (
          <button key={id} onClick={() => signIn(id, { callbackUrl: '/dashboard' })} className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800">
            {id === 'github' && <Github size={16} />}
            Continue with {label}
          </button>
        ))}
      </div>
      <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-400">
        {isSignUp ? 'Already have an account?' : 'New to ResumeForge AI?'}{' '}
        <Link href={isSignUp ? '/auth/sign-in' : '/auth/sign-up'} className="font-semibold text-slate-900 dark:text-slate-100">{isSignUp ? 'Sign in' : 'Sign up'}</Link>
      </p>
      {!isSignUp && (
        <div className="mt-8 border-t border-slate-200 pt-4 dark:border-slate-800">
          <label className="text-xs font-medium text-slate-500 dark:text-slate-400" htmlFor="admin-id">Admin access</label>
          <div className="mt-2 flex gap-2">
            <input id="admin-id" value={adminId} onChange={event => setAdminId(event.target.value)} placeholder="Admin ID" className="min-w-0 flex-1 rounded-md border border-slate-300 px-2 py-1 text-xs dark:border-slate-700 dark:bg-slate-950" />
            <Link href={`/admin?adminId=${encodeURIComponent(adminId)}`} className="rounded-md px-2 py-1 text-xs text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">Open</Link>
          </div>
        </div>
      )}
    </section>
  );
}

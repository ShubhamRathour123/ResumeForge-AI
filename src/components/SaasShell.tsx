import Link from 'next/link';
import { FileText, Gauge, LayoutDashboard, Mail, Shield } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { ThemeToggle } from '@/components/ThemeToggle';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/builder', label: 'Builder', icon: FileText },
  { href: '/ats', label: 'ATS', icon: Gauge },
  { href: '/cover-letter', label: 'Cover Letter', icon: Mail },
  { href: '/admin', label: 'Admin', icon: Shield }
];

export function SaasShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur print:hidden dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
          <Link href="/" className="text-lg font-bold tracking-tight text-ink">ResumeForge AI</Link>
          <nav className="flex gap-1 overflow-x-auto" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-ink dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white">
                <item.icon size={16} aria-hidden />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/auth/sign-in" className="rounded-md border border-slate-300 px-3 py-2 text-sm font-semibold text-ink hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-900">Sign In</Link>
            <Link href="/auth/sign-in" className="rounded-md bg-ink px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-ink">Sign Up</Link>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 print:max-w-none print:p-0 md:px-8">{children}</main>
      <Footer />
    </div>
  );
}

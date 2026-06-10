import Link from 'next/link';
import { FileText, Gauge, LayoutDashboard, Mail, Shield } from 'lucide-react';

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/builder', label: 'Builder', icon: FileText },
  { href: '/ats', label: 'ATS', icon: Gauge },
  { href: '/cover-letter', label: 'Cover Letter', icon: Mail },
  { href: '/admin', label: 'Admin', icon: Shield }
];

export function SaasShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <Link href="/" className="text-lg font-bold tracking-tight text-ink">ResumeForge AI</Link>
          <nav className="flex gap-1 overflow-x-auto" aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-ink">
                <item.icon size={16} aria-hidden />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">{children}</main>
    </div>
  );
}

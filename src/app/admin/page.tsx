import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import { BarChart3, CreditCard, FileText, TrendingUp, Users } from 'lucide-react';
import { SaasShell } from '@/components/SaasShell';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { secureEquals } from '@/lib/security';

export const dynamic = 'force-dynamic';

async function getMetrics() {
  try {
    const [totalUsers, totalResumes, proUsers] = await Promise.all([
      prisma.user.count(),
      prisma.resume.count(),
      prisma.user.count({ where: { plan: 'pro' } })
    ]);
    return {
      totalUsers,
      activeSubscriptions: proUsers,
      totalResumes,
      conversionRate: totalUsers ? `${Math.round((proUsers / totalUsers) * 100)}%` : '0%',
      mrr: `$${proUsers * 12}`
    };
  } catch {
    return { totalUsers: 0, activeSubscriptions: 0, totalResumes: 0, conversionRate: '0%', mrr: '$0' };
  }
}

export default async function AdminPage({ searchParams }: { searchParams?: { adminId?: string } }) {
  const session = await getServerSession(authOptions);
  const hasAdminId = secureEquals(searchParams?.adminId, process.env.ADMIN_ACCESS_ID ?? '');
  if (session?.user?.email !== 'rathishubham641@gmail.com' || !hasAdminId) redirect('/dashboard');

  const metrics = await getMetrics();
  const stats = [
    { label: 'Total Users', value: metrics.totalUsers, icon: Users },
    { label: 'Active Stripe Subscriptions', value: metrics.activeSubscriptions, icon: CreditCard },
    { label: 'Total Resumes Created', value: metrics.totalResumes, icon: FileText },
    { label: 'Conversion Rate', value: metrics.conversionRate, icon: TrendingUp },
    { label: 'Monthly Recurring Revenue', value: metrics.mrr, icon: BarChart3 }
  ];

  return (
    <SaasShell>
      <h1 className="text-3xl font-bold tracking-tight text-ink dark:text-white">Admin</h1>
      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(stat => (
          <article key={stat.label} className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <stat.icon className="text-forge" aria-hidden />
            <h2 className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">{stat.label}</h2>
            <p className="mt-1 text-2xl font-bold text-ink dark:text-white">{stat.value}</p>
          </article>
        ))}
      </section>
    </SaasShell>
  );
}

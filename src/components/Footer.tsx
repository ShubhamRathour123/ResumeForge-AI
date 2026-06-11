import Link from 'next/link';

const routes = [
  ['Home', '/'],
  ['Dashboard', '/dashboard'],
  ['Builder', '/builder'],
  ['ATS Optimizer', '/ats'],
  ['Cover Letter', '/cover-letter'],
  ['Pricing', '/pricing']
];

const developerLinks = [
  ['LinkedIn', 'https://www.linkedin.com/in/shubham-rathour-6839a8248/'],
  ['GitHub', 'https://github.com/ShubhamRathour123'],
  ['Instagram', 'https://www.instagram.com/shubhamrathour123'],
  ['Email', 'mailto:rathishubham641@gmail.com']
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white print:hidden dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm md:grid-cols-3 md:px-8">
        <div>
          <p className="font-bold text-slate-900 dark:text-slate-100">ResumeForge AI</p>
          <p className="mt-2 text-slate-600 dark:text-slate-400">ATS-ready resume tooling for global job searches.</p>
        </div>
        <nav aria-label="Footer routes" className="flex flex-wrap gap-3">
          {routes.map(([label, href]) => <Link key={href} href={href} className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">{label}</Link>)}
        </nav>
        <div className="flex flex-wrap gap-3 md:justify-end">
          {developerLinks.map(([label, href]) => <a key={href} href={href} className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">{label}</a>)}
        </div>
      </div>
    </footer>
  );
}

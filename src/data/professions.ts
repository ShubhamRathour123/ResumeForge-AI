import type { ProfessionId } from '@/types/resume';

export interface ProfessionPreset {
  id: ProfessionId;
  title: string;
  suggestedSkills: string[];
  keywords: string[];
  achievementExamples: string[];
}

const shared = ['Stakeholder communication', 'Process improvement', 'Cross-functional collaboration'];

export const professionPresets: ProfessionPreset[] = [
  ['frontend-developer','Frontend Developer',['React','Next.js','TypeScript','Accessibility','Performance'],['SPA','SSR','WCAG','Core Web Vitals'],['Improved Core Web Vitals by 35% across high-traffic pages.']],
  ['backend-developer','Backend Developer',['Node.js','PostgreSQL','API Design','Caching','Distributed Systems'],['REST','GraphQL','queues','observability'],['Reduced API latency by 42% through caching and query tuning.']],
  ['full-stack-developer','Full Stack Developer',['React','Node.js','PostgreSQL','Testing','CI/CD'],['full stack','end-to-end','Prisma','cloud'],['Shipped a customer workflow that increased activation by 18%.']],
  ['mobile-developer','Mobile Developer',['React Native','Swift','Kotlin','App Store','Mobile UX'],['iOS','Android','offline sync','push notifications'],['Raised crash-free sessions to 99.8% after release hardening.']],
  ['devops-engineer','DevOps Engineer',['AWS','Docker','Kubernetes','Terraform','CI/CD'],['SRE','IaC','monitoring','incident response'],['Cut deployment time from 45 minutes to 8 minutes.']],
  ['data-analyst','Data Analyst',['SQL','Power BI','Tableau','Excel','Experimentation'],['dashboards','KPIs','cohort analysis','forecasting'],['Automated executive reporting and saved 12 hours weekly.']],
  ['data-scientist','Data Scientist',['Python','Machine Learning','Statistics','Feature Engineering','MLOps'],['models','A/B testing','prediction','NLP'],['Improved churn model precision by 21%.']],
  ['ai-engineer','AI Engineer',['LLMs','RAG','Python','Vector Search','Evaluation'],['agents','embeddings','fine-tuning','OpenAI'],['Built a RAG workflow that improved answer accuracy by 28%.']],
  ['ui-ux-designer','UI/UX Designer',['Figma','Design Systems','Research','Prototyping','Usability'],['wireframes','journeys','accessibility','tokens'],['Increased task completion by 24% after checkout redesign.']],
  ['product-manager','Product Manager',['Roadmapping','Discovery','Analytics','Prioritization','Go-to-market'],['OKRs','PRD','activation','retention'],['Launched a pricing experiment that lifted ARPU by 11%.']],
  ['accountant','Accountant',['GAAP','Reconciliation','Month-end Close','Tax','Excel'],['ledger','audit','variance','compliance'],['Reduced month-end close by 3 business days.']],
  ['financial-analyst','Financial Analyst',['Forecasting','FP&A','Modeling','Power BI','Budgeting'],['P&L','scenario planning','variance','cash flow'],['Built a forecast model within 3% of quarterly actuals.']],
  ['digital-marketer','Digital Marketer',['SEO','Google Ads','Analytics','Email Marketing','CRO'],['paid search','funnels','CAC','ROAS'],['Improved paid campaign ROAS from 2.1x to 3.4x.']],
  ['sales-executive','Sales Executive',['Prospecting','CRM','Negotiation','Pipeline Management','Forecasting'],['quota','B2B','closing','SaaS sales'],['Exceeded annual quota by 126% through enterprise expansion.']],
  ['recruiter','Recruiter',['Sourcing','Interviewing','ATS','Employer Branding','Offer Management'],['talent acquisition','Boolean search','time-to-fill','pipeline'],['Reduced time-to-fill from 52 to 34 days.']]
].map(([id, title, suggestedSkills, keywords, achievementExamples]) => ({
  id: id as ProfessionId,
  title: title as string,
  suggestedSkills: [...(suggestedSkills as string[]), ...shared],
  keywords: keywords as string[],
  achievementExamples: achievementExamples as string[]
}));

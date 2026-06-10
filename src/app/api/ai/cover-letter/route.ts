import { NextResponse } from 'next/server';
import { generateWithOpenAICompatibleApi } from '@/lib/ai';
import { resumeToText } from '@/lib/ats';
import type { CoverLetterData, ResumeData } from '@/types/resume';

export async function POST(request: Request) {
  const body = await request.json() as Partial<CoverLetterData> & { resume?: ResumeData };
  const resumeText = body.resume ? resumeToText(body.resume) : '';
  const result = await generateWithOpenAICompatibleApi([
    'Write a portfolio-grade cover letter that is tailored, conversion-focused, and specific.',
    `Role: ${body.jobTitle ?? ''}`,
    `Company: ${body.companyName ?? ''}`,
    `Target industry: ${body.targetIndustry ?? ''}`,
    `Tone: ${body.tone ?? 'professional'}`,
    `Core achievements to emphasize: ${body.coreAchievements ?? ''}`,
    `Custom experience hooks: ${body.experienceHooks ?? ''}`,
    `Resume evidence: ${resumeText}`,
    `Job description: ${body.jobDescription ?? ''}`,
    'Return only the final cover letter text, 3-5 concise paragraphs, no markdown.'
  ].join('\n'));

  if (result.error) {
    return NextResponse.json(result, { status: 400 });
  }

  return NextResponse.json(result);
}

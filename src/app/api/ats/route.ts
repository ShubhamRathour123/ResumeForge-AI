import { NextResponse } from 'next/server';
import { analyzeResumeAgainstJob } from '@/lib/ats';
import type { ResumeData } from '@/types/resume';

export async function POST(request: Request) {
  const body = await request.json() as { resumeData?: ResumeData; jobDescription?: string };

  if (!body.resumeData || !body.jobDescription?.trim()) {
    return NextResponse.json({ error: 'Resume data and job description are required' }, { status: 400 });
  }

  return NextResponse.json(analyzeResumeAgainstJob(body.resumeData, body.jobDescription));
}

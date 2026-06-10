import { NextResponse } from 'next/server';
import { generateWithOpenAICompatibleApi } from '@/lib/ai';

export async function POST(request: Request) {
  const body = await request.json();
  const result = await generateWithOpenAICompatibleApi(`Write a concise ${body.tone ?? 'professional'} cover letter for ${body.jobTitle} at ${body.company}. Resume: ${body.resume}. Job: ${body.jobDescription}`);

  if (result.error) {
    return NextResponse.json(result, { status: 400 });
  }

  return NextResponse.json(result);
}

import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import type { Prisma } from '@prisma/client';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import type { ResumeData } from '@/types/resume';

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  const resumeData = await request.json() as ResumeData;

  if (!session?.user?.email) {
    return NextResponse.json({ saved: false, reason: 'Unauthenticated draft kept locally' }, { status: 202 });
  }

  const user = await prisma.user.upsert({
    where: { email: session.user.email },
    update: { name: session.user.name, image: session.user.image },
    create: { email: session.user.email, name: session.user.name, image: session.user.image }
  });
  const data = JSON.parse(JSON.stringify(resumeData)) as Prisma.InputJsonValue;

  const resume = await prisma.resume.upsert({
    where: { id: resumeData.id },
    update: { title: resumeData.title, country: resumeData.country, profession: resumeData.profession, template: resumeData.template, data },
    create: { id: resumeData.id, userId: user.id, title: resumeData.title, country: resumeData.country, profession: resumeData.profession, template: resumeData.template, data }
  });

  return NextResponse.json({ saved: true, resumeId: resume.id });
}

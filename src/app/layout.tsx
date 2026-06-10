import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ResumeForge AI',
  description: 'AI resume builder, ATS optimizer, and cover letter generator for global job searches.',
  metadataBase: new URL('https://resumeforge.ai')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

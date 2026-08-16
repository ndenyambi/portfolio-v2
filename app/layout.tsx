import type { Metadata } from 'next';
import { Outfit, Inter } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nde.ndetek.com'),
  title: 'Nfor Nde Nyambi | Senior Full Stack Software Engineer & CEO',
  description:
    'Senior Full Stack Software Engineer and Tech-Entrepreneur with 6+ years of experience across Next.js, NestJS, Laravel, React Native, and AI systems. CEO & Founder of NdeTek.',
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth dark`} suppressHydrationWarning>
      <body className="relative min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden antialiased" suppressHydrationWarning>
        {/* Ambient background glows */}
        <div className="grid-glow top-[-200px] left-[-200px] pointer-events-none z-0" />
        <div
          className="grid-glow bottom-[10%] right-[-200px] pointer-events-none z-0"
          style={{ background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, rgba(0,0,0,0) 70%)' }}
        />

        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

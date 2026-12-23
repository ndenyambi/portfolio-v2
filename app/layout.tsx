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
  title: 'Nfor Nde Nyambi | Senior Full Stack Software Engineer',
  description:
    'Senior Full Stack Software Engineer with 6+ years of experience across Next.js, NestJS, Laravel, React Native, and AI systems. Currently at Nkwa Tech and leading engineering at NdeTek.',
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="relative min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-200 selection:text-slate-900 overflow-x-hidden antialiased" suppressHydrationWarning>
        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}

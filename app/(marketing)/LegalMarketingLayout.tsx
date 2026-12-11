import type { ReactNode } from 'react';
import { Urbanist } from 'next/font/google';
import SunbeamHeader from './SunbeamHeader';
import SunbeamFooterLinks from './SunbeamFooterLinks';

const urbanist = Urbanist({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export default function LegalMarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${urbanist.className} flex min-h-screen flex-col bg-white text-[#111111] selection:bg-[#C8F94E]/40 [--bg-primary:#fff] [--bg-secondary:#F7F6F3] [--border-subtle:#EBE8E0] [--text-muted:#686868] [--text-primary:#111111] [--text-secondary:#555555]`}>
      <SunbeamHeader />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
        {children}
      </main>
      <footer className="relative px-5 pb-12 pt-16 sm:px-8">
        <SunbeamFooterLinks />
      </footer>
    </div>
  );
}

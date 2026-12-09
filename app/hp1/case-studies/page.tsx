'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import lottie from 'lottie-web';
import SunbeamHeader from '../SunbeamHeader';
import {
  ArrowRight24Filled,
} from '@fluentui/react-icons';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const NAV_LINKS = [
  { label: 'Product', href: '/hp1#product' },
  { label: 'Case studies', href: '/hp1/case-studies' },
  { label: 'Pricing', href: '/hp1/pricing' },
  { label: 'Blog', href: '/hp1/blog' },
  { label: 'About', href: '/hp1/about' },
  { label: 'Contact', href: '/hp1/contact' },
];

const CASE_STUDIES = [
  {
    name: 'Spectrum',
    logo: '/hp1-mirror/assets/images/yTwZr8iXmDRZLuLNWzKkcy4Q.svg',
    hoverBg: '/hp1-mirror/assets/images/veYaU0ZIJc33OTPXFFIGmS4SEg.jpg',
    summary: 'Spectrum Doubled online orders within six months of launching on the platform',
  },
  {
    name: 'Momentum',
    logo: '/hp1-mirror/assets/images/ECujuKm4qLnF2IM2XI9XAc268.svg',
    hoverBg: '/hp1-mirror/assets/images/4U6458YoaPIr9843jaZ1cmSuImU.jpg',
    summary: 'Momentum Reduced project delivery delays by 50% with centralized task management',
  },
  {
    name: 'Vertex Systems',
    logo: '/hp1-mirror/assets/images/CG6G8ZYNNmj7jAZIXYDFkf3p9U4.svg',
    hoverBg: '/hp1-mirror/assets/images/gDg4yQYGKdSICQgDRS2PkT3iLE.jpg',
    summary: 'Vertex Systems Expanded from one local shop to delivering in five cities',
  },
  {
    name: 'NextWave',
    logo: '/hp1-mirror/assets/images/iSQrx1wp6Oar2vUWkP1UkmTmvDA.svg',
    hoverBg: '/hp1-mirror/assets/images/TGZEGqpJzUykWPJ3Kl865iEHM.jpg',
    summary: 'Next Wave cut customer onboarding time by 40% with streamlined processes',
  },
  {
    name: 'NovaBrand',
    logo: '/hp1-mirror/assets/images/ULf1wMaxI0qinukL97tBw2srW1w.svg',
    hoverBg: '/hp1-mirror/assets/images/TfLiEsU9SeRNTQ7lDOtpj50Zag8.jpg',
    summary: 'NovaBrand Increased monthly revenue by 60% through better order management',
  },
  {
    name: 'Laura',
    logo: '/hp1-mirror/assets/images/o0zPnYJrBxFal0bl3sdUuFlPjtg.svg',
    hoverBg: '/hp1-mirror/assets/images/gDg4yQYGKdSICQgDRS2PkT3iLE.jpg',
    summary: 'Laura Increased client retention by 35% with a more structured workflow',
  },
];

function GreenMascot({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const anim = lottie.loadAnimation({
      container: containerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: '/hp1-mirror/assets/misc/SbAeiOaPJfsvLwcP6GHKd6AtYIE.json',
      rendererSettings: {
        preserveAspectRatio: 'xMidYMid slice',
      },
    });
    return () => {
      anim.destroy();
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}

export default function Hp1CaseStudiesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1/case-studies" />

      {/* Hero Section */}
      <section className="relative w-full pt-14 sm:pt-20 pb-16 sm:pb-24 px-5 sm:px-8 text-center overflow-hidden">
        {/* Left Dotted Cloud */}
        <img
          src="/hp1-mirror/assets/images/SOH5AGiVrpnawhkMCLx6JttTy8.png"
          alt=""
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute top-24 -left-16 w-64 sm:w-80 h-auto object-contain opacity-80"
        />

        {/* Right Dotted Cloud */}
        <img
          src="/hp1-mirror/assets/images/6zhBB2frMStTc88MoEaeNTyojQ.png"
          alt=""
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute top-2 -right-12 w-72 sm:w-96 h-auto object-contain opacity-80"
        />

        <div className="relative z-10 max-w-[660px] mx-auto">
          <h1 className="text-[40px] sm:text-[62px] font-medium tracking-[-0.03em] leading-[1.06] text-[#111111]">
            Stories from
            <br />
            real businesses
          </h1>

          <p className="mt-5 text-[15px] sm:text-[17px] text-[#555555] leading-[1.5]">
            Learn how top companies are boosting customer
            <br className="hidden sm:inline" /> rebooking and front-desk calm with AirBook
          </p>

          <div className="mt-7 flex justify-center">
            <Link
              href="/hp1/contact"
              className="px-6 py-3 rounded-full bg-[#F1EFEA] text-[#111111] text-[14px] font-medium hover:bg-[#E7E4DD] transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* 100+ Companies Logo Grid */}
      <section className="max-w-[960px] mx-auto pb-20 sm:pb-24 px-5 sm:px-8 text-center">
        <p className="text-[15px] font-medium text-[#555555] mb-10">
          100+ Companies Using Our Service
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-8 items-center justify-items-center text-[#535353]">
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M3 3h11v22H3V3zm11 4a7 7 0 1 1 0 14V7z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Spectrum</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M14 3v7m0 8v7M3 14h7m8 0h7M6.2 6.2l5 5m5.6 5.6l5 5M21.8 6.2l-5 5m-5.6 5.6l-5 5" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">NovaBrand</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M14 3a11 11 0 0 1 9.5 5.5H15l-4.5 4.5H3.1A11 11 0 0 1 14 3zm0 22a11 11 0 0 1-9.5-5.5H13l4.5-4.5h7.4A11 11 0 0 1 14 25z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">NextWave</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 32 24" className="w-7 h-5 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="12" r="8" />
              <circle cx="11" cy="12" r="4.5" />
              <circle cx="21" cy="12" r="8" />
              <circle cx="21" cy="12" r="4.5" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em] whitespace-nowrap">Vertex Systems</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M5 5h6a3 3 0 0 1 3 3v6H8a3 3 0 0 1-3-3V5zm12 0h6v6a3 3 0 0 1-3 3h-6V8a3 3 0 0 1 3-3zM5 17a3 3 0 0 1 3-3h6v6a3 3 0 0 1-3 3H5v-6zm12-3h6v6a3 3 0 0 1-3 3h-3v-9z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">GreenLeaf</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 stroke-current" fill="none" strokeWidth="1.6" aria-hidden="true">
              <circle cx="14" cy="14" r="10" />
              <circle cx="12" cy="12" r="6.5" />
              <circle cx="10.5" cy="10.5" r="3" fill="currentColor" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Laura</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M5 16a9 9 0 0 1 18 0H5zm0 2.5c2.2 0 2.8 1.5 4.5 1.5s2.3-1.5 4.5-1.5 2.8 1.5 4.5 1.5 2.3-1.5 4.5-1.5v2.2c-2.2 0-2.8 1.5-4.5 1.5s-2.3-1.5-4.5-1.5-2.8 1.5-4.5 1.5-2.3-1.5-4.5-1.5v-2.2z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Momentum</span>
          </div>

          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 30 24" className="w-7 h-5 fill-current" aria-hidden="true">
              <path d="M6 4h19l-4 16H2L6 4zm7.5 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Horizon</span>
          </div>
        </div>
      </section>

      {/* View Cases 6-Card Grid */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] mb-10">
          View cases
        </h2>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {CASE_STUDIES.map((cs) => (
              <div
                key={cs.name}
                className="group relative h-[360px] sm:h-[430px] rounded-[24px] bg-[#FAFAF9] p-6 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <img
                  src={cs.hoverBg}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                <div className="relative z-10 py-3 flex items-center justify-between">
                  <img
                    src={cs.logo}
                    alt={cs.name}
                    className="h-[28px] sm:h-[30px] w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <span className="w-7 h-7 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ArrowRight24Filled className="w-3.5 h-3.5" />
                  </span>
                </div>

                <p className="relative z-10 text-[15px] leading-[1.45] text-[#A1A1AA] group-hover:text-[#111111] line-clamp-2 transition-colors">
                  {cs.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA + Footer Card */}
      <footer className="relative w-full pt-8 pb-12 px-5 sm:px-8 overflow-hidden">
        <img
          src="/hp1-mirror/assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png"
          alt=""
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute -bottom-10 -left-16 w-[420px] lg:w-[460px] h-auto object-contain rotate-180 opacity-95 z-0"
        />

        <div className="relative max-w-[1160px] mx-auto pt-10 pb-28 sm:pb-32 text-center">
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 mx-auto mb-12"
          >
            <GreenMascot className="w-full h-full" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-24 left-[18%] w-9 h-9 rounded-sm rotate-45 blur-[6px] opacity-75"
            style={{ background: 'linear-gradient(135deg, #F9A8D4, #E879F9)' }}
          />

          <img
            src="/hp1-mirror/assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png"
            alt=""
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute -top-4 -right-12 w-72 lg:w-80 h-auto object-contain opacity-90"
          />

          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-32 right-[24%] w-7 h-7 rounded-full blur-[5px] opacity-85 bg-[#C8F94E]"
          />

          <h2 className="relative z-10 text-[38px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
            Run a calmer, fuller book
          </h2>
          <p className="relative z-10 mt-4 text-[15px] sm:text-[16px] text-[#555555]">
            Start using AirBook today and give your clients a seamless experience.
          </p>

          <div className="relative z-10 mt-8 flex justify-center">
            <Link
              href="/onboarding"
              className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold"
            >
              <span>Let&apos;s get started</span>
              <ArrowRight24Filled className="w-4 h-4" />
            </Link>
          </div>

          <motion.img
            src="/hp1-mirror/assets/images/O6kGvJ0evHtAgal4n8NVHS6uSk.png"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, 5, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block pointer-events-none select-none absolute bottom-2 right-[6%] w-20 sm:w-24 h-auto object-contain z-0"
          />
        </div>

        <div className="relative max-w-[1160px] mx-auto">
          <motion.img
            src="/hp1-mirror/assets/images/QD2NkGq2ReBFZuKx3auIinfobU.png"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block pointer-events-none select-none absolute -top-[56px] sm:-top-[68px] left-[9%] w-16 sm:w-20 h-auto object-contain z-0"
          />

          <div className="relative z-10 rounded-[24px] bg-white border border-black/[0.06] p-8 sm:p-12 shadow-2xs">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
              <div className="md:col-span-6 flex flex-col justify-between gap-10">
                <Link href="/hp1" className="text-[20px] font-bold tracking-[-0.03em] text-[#111111] w-fit">
                  AirBook
                </Link>

                <div className="flex items-center gap-2.5">
                  <a href="#facebook" aria-label="Facebook" className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors">f</a>
                  <a href="#instagram" aria-label="Instagram" className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center transition-colors">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true">
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  </a>
                  <a href="#x" aria-label="X" className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-semibold transition-colors">𝕏</a>
                  <a href="#linkedin" aria-label="LinkedIn" className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors">in</a>
                </div>

                <p className="text-[12px] text-[#777777]">
                  © 2026 AirBook. Built for salons, spas, barbershops &amp; independent pros.
                </p>
              </div>

              <div className="md:col-span-6 grid grid-cols-3 gap-6 text-[13px]">
                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Products</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    <li><Link href="/hp1#product" className="hover:opacity-70 transition-opacity">CRM</Link></li>
                    <li><Link href="/hp1#product" className="hover:opacity-70 transition-opacity">Invoicing</Link></li>
                    <li><Link href="/hp1#product" className="hover:opacity-70 transition-opacity">Scheduling</Link></li>
                    <li><Link href="/hp1#product" className="hover:opacity-70 transition-opacity">Proposals</Link></li>
                    <li><Link href="/hp1#product" className="hover:opacity-70 transition-opacity">Tasks</Link></li>
                  </ul>
                </div>

                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Company</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    <li><Link href="/hp1/case-studies" className="hover:opacity-70 transition-opacity">Case Studies</Link></li>
                    <li><Link href="/hp1/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link></li>
                    <li><Link href="/hp1/blog" className="hover:opacity-70 transition-opacity">Blog</Link></li>
                    <li><Link href="/hp1/about" className="hover:opacity-70 transition-opacity">About</Link></li>
                    <li><Link href="/hp1/contact" className="hover:opacity-70 transition-opacity">Contact</Link></li>
                  </ul>
                </div>

                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Resources</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    <li><Link href="/terms" className="hover:opacity-70 transition-opacity">Terms of services</Link></li>
                    <li><Link href="/privacy" className="hover:opacity-70 transition-opacity">Privacy policy</Link></li>
                    <li><Link href="/404" className="hover:opacity-70 transition-opacity">404</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

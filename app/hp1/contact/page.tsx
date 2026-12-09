'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import lottie from 'lottie-web';
import SunbeamHeader from '../SunbeamHeader';
import {
  ArrowRight24Filled,
  Star24Filled,
  CheckmarkCircle24Filled,
  LineHorizontal324Regular,
  Dismiss24Regular,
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
  { label: 'About', href: '/hp1#about' },
  { label: 'Contact', href: '/hp1/contact' },
];

const TEAM_STRENGTHS = [
  {
    title: 'Expertise',
    description: 'Skilled professionals with deep industry knowledge.',
    badge: '/hp1-mirror/assets/images/fP0th4nDJgBhfxMsMgMhbgW1wk.png',
  },
  {
    title: 'Collaboration',
    description: 'Strong teamwork that drives efficient and creative solutions.',
    badge: '/hp1-mirror/assets/images/0taJxER3DyuasIuxewz6kxI9sw.png',
  },
  {
    title: 'Reliability',
    description: 'Consistent delivery and commitment to high-quality results.',
    badge: '/hp1-mirror/assets/images/StudDZCg4O6xXBYA6BPBW5lDWA0.png',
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

export default function Hp1ContactPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1/contact" />

      {/* Hero Section (2-Column Contact Form) */}
      <section className="max-w-[1200px] mx-auto pt-12 sm:pt-16 pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 mb-5">
                <div className="flex items-center gap-0.5 text-[#111111]">
                  {[...Array(5)].map((_, i) => (
                    <Star24Filled key={i} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <span className="text-[13px] font-medium text-[#555555]">1200+ Reviews</span>
              </div>

              <h1 className="text-[40px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.06] text-[#111111]">
                Make something
                <br />
                awesome
              </h1>
            </div>

            {/* Bottom 2-Card Row */}
            <div className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-[18px] overflow-hidden h-[175px] bg-[#F4F2ED]">
                <img
                  src="/hp1-mirror/assets/images/fIEonCLcTM8GXLUWhcJojiGKFpQ.png"
                  alt="AirBook team collaborating"
                  className="w-full h-full object-cover"
                />
              </div>

              <Link
                href="/hp1#cases"
                className="group relative rounded-[18px] overflow-hidden h-[175px] p-5 flex flex-col justify-between"
              >
                <img
                  src="/hp1-mirror/assets/images/ZXUV8AsyEROAYeS2rB9e3qpQY.png"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover"
                />
                <div className="relative z-10">
                  <img
                    src="/hp1-mirror/assets/images/iSQrx1wp6Oar2vUWkP1UkmTmvDA.svg"
                    alt="NextWave"
                    className="h-6 w-auto"
                  />
                </div>
                <div className="relative z-10 flex items-end justify-between gap-2">
                  <p className="text-[12.5px] leading-[1.35] font-medium text-[#111111]">
                    Explore real success stories that show what’s possible
                  </p>
                  <span className="w-7 h-7 rounded-full bg-[#111111] text-white flex items-center justify-center flex-shrink-0 transition-transform duration-150 group-hover:scale-105">
                    <ArrowRight24Filled className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-6 rounded-[24px] bg-white border border-black/[0.06] p-7 sm:p-9 shadow-2xs">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckmarkCircle24Filled className="w-10 h-10 text-[#111111] mx-auto" />
                <h2 className="text-[24px] font-medium text-[#111111]">Message sent</h2>
                <p className="text-[14px] text-[#555555] max-w-sm mx-auto">
                  Thanks{firstName ? `, ${firstName}` : ''}! Our team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFirstName('');
                    setLastName('');
                    setEmail('');
                    setCompany('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-full bg-[#F1EFEA] text-[13px] font-medium text-[#111111] hover:bg-[#E7E4DD] transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="hp1-first-name" className="block text-[13px] font-medium text-[#555555] mb-2">
                    First name
                  </label>
                  <input
                    id="hp1-first-name"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                    className="w-full h-11 rounded-[12px] bg-[#F3F2EE] border border-black/[0.04] px-4 text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/15"
                  />
                </div>

                <div>
                  <label htmlFor="hp1-last-name" className="block text-[13px] font-medium text-[#555555] mb-2">
                    Last name
                  </label>
                  <input
                    id="hp1-last-name"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                    className="w-full h-11 rounded-[12px] bg-[#F3F2EE] border border-black/[0.04] px-4 text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/15"
                  />
                </div>

                <div>
                  <label htmlFor="hp1-email" className="block text-[13px] font-medium text-[#555555] mb-2">
                    Email address
                  </label>
                  <input
                    id="hp1-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full h-11 rounded-[12px] bg-[#F3F2EE] border border-black/[0.04] px-4 text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/15"
                  />
                </div>

                <div>
                  <label htmlFor="hp1-company" className="block text-[13px] font-medium text-[#555555] mb-2">
                    Company name
                  </label>
                  <input
                    id="hp1-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full h-11 rounded-[12px] bg-[#F3F2EE] border border-black/[0.04] px-4 text-[14px] text-[#111111] focus:outline-none focus:ring-2 focus:ring-[#111111]/15"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold cursor-pointer"
                  >
                    <span>Send a message</span>
                    <ArrowRight24Filled className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Our team strengths */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[34px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] mb-10">
          Our team strengths
        </h2>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {TEAM_STRENGTHS.map((item) => (
              <div
                key={item.title}
                className="rounded-[22px] bg-[#FAF9F6] p-7 min-h-[280px] flex flex-col justify-between"
              >
                <div className="w-14 h-14 rounded-full bg-[#EFECE6] flex items-center justify-center overflow-hidden p-1.5">
                  <img
                    src={item.badge}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="mt-12">
                  <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.5] text-[#555555]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories from real businesses */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] max-w-[600px]">
            Growing stronger with AirBook.{' '}
            <span className="text-[#999999]">Stories from real businesses.</span>
          </h2>

          <Link
            href="/hp1#cases"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#F1EFEA] text-[#111111] text-[13px] font-medium hover:bg-[#E7E4DD] transition-colors self-start sm:self-auto flex-shrink-0"
          >
            View all cases
          </Link>
        </div>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {/* Laura */}
            <div className="group relative h-[360px] sm:h-[430px] rounded-[24px] bg-[#FAFAF9] p-6 flex flex-col justify-between overflow-hidden cursor-pointer">
              <img
                src="/hp1-mirror/assets/images/gDg4yQYGKdSICQgDRS2PkT3iLE.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative z-10 py-3 flex items-center justify-between">
                <img
                  src="/hp1-mirror/assets/images/o0zPnYJrBxFal0bl3sdUuFlPjtg.svg"
                  alt="Laura"
                  className="h-[30px] w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="w-7 h-7 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowRight24Filled className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="relative z-10 text-[15px] leading-[1.45] text-[#A1A1AA] group-hover:text-[#111111] line-clamp-2 transition-colors">
                Laura Increased client retention by 35% with a more structured workflow
              </p>
            </div>

            {/* NextWave */}
            <div className="group relative h-[360px] sm:h-[430px] rounded-[24px] bg-[#FAFAF9] p-6 flex flex-col justify-between overflow-hidden cursor-pointer">
              <img
                src="/hp1-mirror/assets/images/TGZEGqpJzUykWPJ3Kl865iEHM.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative z-10 py-3 flex items-center justify-between">
                <img
                  src="/hp1-mirror/assets/images/iSQrx1wp6Oar2vUWkP1UkmTmvDA.svg"
                  alt="NextWave"
                  className="h-[30px] w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="w-7 h-7 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowRight24Filled className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="relative z-10 text-[15px] leading-[1.45] text-[#A1A1AA] group-hover:text-[#111111] line-clamp-2 transition-colors">
                Next Wave cut customer onboarding time by 40% with streamlined processes
              </p>
            </div>

            {/* Spectrum */}
            <div className="group relative h-[360px] sm:h-[430px] rounded-[24px] bg-[#FAFAF9] p-6 flex flex-col justify-between overflow-hidden cursor-pointer">
              <img
                src="/hp1-mirror/assets/images/veYaU0ZIJc33OTPXFFIGmS4SEg.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative z-10 py-3 flex items-center justify-between">
                <img
                  src="/hp1-mirror/assets/images/yTwZr8iXmDRZLuLNWzKkcy4Q.svg"
                  alt="Spectrum"
                  className="h-[30px] w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <span className="w-7 h-7 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ArrowRight24Filled className="w-3.5 h-3.5" />
                </span>
              </div>
              <p className="relative z-10 text-[15px] leading-[1.45] text-[#A1A1AA] group-hover:text-[#111111] line-clamp-2 transition-colors">
                Spectrum Doubled online orders within six months of launching on the platform
              </p>
            </div>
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
                    <li><Link href="/hp1#cases" className="hover:opacity-70 transition-opacity">Case Studies</Link></li>
                    <li><Link href="/hp1/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link></li>
                    <li><Link href="/hp1#blog" className="hover:opacity-70 transition-opacity">Blog</Link></li>
                    <li><Link href="/hp1#about" className="hover:opacity-70 transition-opacity">About</Link></li>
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

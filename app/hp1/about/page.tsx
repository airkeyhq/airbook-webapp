'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import lottie from 'lottie-web';
import SunbeamHeader from '../SunbeamHeader';
import { ArrowRight24Filled } from '@fluentui/react-icons';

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

const OFFICES = [
  {
    city: 'Helsinki',
    address: 'Bulevardi 12, 00120 Helsinki, Finland',
    image: '/hp1-mirror/assets/images/Ay7HjIs4EXp1sYs8HZObU6lD29s.png',
  },
  {
    city: 'Dubai',
    address: 'Office 2103, Business Bay Tower, Dubai, UAE',
    image: '/hp1-mirror/assets/images/Fy1ZwDFfDjndiPTBbsg1ptCZNc.png',
  },
];

const DEPARTMENTS = [
  {
    name: 'Development department',
    members: [
      { name: 'James Carter', role: 'Software Developer', avatar: '/hp1-mirror/assets/images/5bx8kZk56per6cn9r9PyHZfiCk.png' },
      { name: 'Emily Johnson', role: 'Fronted Developer', avatar: '/hp1-mirror/assets/images/d63tc7UZHq6g0NH4wtRCZPyzPWM.png' },
      { name: 'Michael Brown', role: 'Backend Developer', avatar: '/hp1-mirror/assets/images/LFj8exN2mguE46bwEhBVVBdvvDk.png' },
      { name: 'Noah Taylor', role: 'Backend Developer', avatar: '/hp1-mirror/assets/images/pC9Lg4Sf2Htpwd7Zjni8EtiIvuA.png' },
    ],
  },
  {
    name: 'Client relations department',
    members: [
      { name: 'Sophia Davis', role: 'Account Manager', avatar: '/hp1-mirror/assets/images/uthKt2eYC4iKOsHWocYYlozghd4.png' },
      { name: 'Olivia Martinez', role: 'Client Support Specialist', avatar: '/hp1-mirror/assets/images/glyb5D1u15xr2TarjRKTlqwpgY.png' },
      { name: 'Daniel Wilson', role: 'Customer Success Manager', avatar: '/hp1-mirror/assets/images/d4Kcnbq5LCnWjYnl1vSPPWIL6S8.png' },
      { name: 'Isabella Moore', role: 'Key Account Manager', avatar: '/hp1-mirror/assets/images/4Krpe5hl1knAHEdaaEqoN04Jo0.png' },
    ],
  },
  {
    name: 'Design department',
    members: [
      { name: 'Liam Anderson', role: 'UI Designer', avatar: '/hp1-mirror/assets/images/7ss6kTQ3PV7xQ648YyUFzhQjDI.png' },
      { name: 'Ava Thomas', role: 'UI Designer', avatar: '/hp1-mirror/assets/images/g3vo5BHQziG8C6b2WpQRiHfOzeA.png' },
    ],
  },
];

const INVESTOR_COLUMNS = [
  {
    banner: '/hp1-mirror/assets/images/SwXrWmKQNIHzOq5OQgm3aR497U.jpg',
    firmName: 'Horizon Ventures',
    partners: [
      { name: 'Alexander Reed', role: 'Managing Partner' },
      { name: 'Victoria Collins', role: 'Investment Director' },
      { name: 'Daniel Foster', role: 'Venture Partner' },
    ],
  },
  {
    banner: '/hp1-mirror/assets/images/s0IHNxB14oY7dXLnoXuSpO9wybo.jpg',
    firmName: 'NextWave Capital',
    partners: [
      { name: 'Sophia Bennett', role: 'Chief Investment Officer' },
      { name: 'Ethan Brooks', role: 'Senior Investment Manager' },
      { name: 'Olivia Hayes', role: 'Portfolio Manager' },
    ],
  },
  {
    banner: '/hp1-mirror/assets/images/mJfpO4CHDFeOqwcGrEOWM5j8TQ4.jpg',
    firmName: 'Spectrum Partners',
    partners: [
      { name: 'Liam Turner', role: 'Private Equity Partner' },
      { name: 'Isabella Clarke', role: 'Head of Investments' },
      { name: 'Noah Mitchell', role: 'Strategic Investment Advisor' },
    ],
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

export default function Hp1AboutPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1/about" />

      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto pt-12 sm:pt-16 pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10 sm:mb-14">
          <div className="lg:col-span-6">
            <h1 className="text-[40px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.06] text-[#111111]">
              Smarter business
              <br />
              management
            </h1>
          </div>
          <div className="lg:col-span-6 lg:pt-2">
            <p className="text-[15px] sm:text-[17px] leading-[1.55] text-[#555555] max-w-[520px]">
              AirBook is an all-in-one workspace built for appointment-based businesses — from 24/7 online booking and client formula notes to walk-in kiosks and instant checkout.
            </p>
          </div>
        </div>

        {/* Hero 2-Card Media Row with Peeking Green Mascot */}
        <div className="relative">
          <img
            src="/hp1-mirror/assets/images/0wsdHfKsZ19EVDII2ZaJLGpHcdE.png"
            alt=""
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute -top-11 left-[48%] -translate-x-1/2 w-24 h-auto object-contain z-0"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-8 rounded-[24px] overflow-hidden h-[300px] sm:h-[440px] bg-[#F4F2ED]">
              <img
                src="/hp1-mirror/assets/images/sMyf4asr9sLLSE6Onj5jilhUSI.jpg"
                alt="AirBook team collaborating around table"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-4 rounded-[24px] overflow-hidden h-[300px] sm:h-[440px] bg-[#EDE9FE]">
              <img
                src="/hp1-mirror/assets/images/vJuJdml3Yiy1Om2YKBY0FvY4dlI.jpg"
                alt="Create a new project modal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our offices */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-5">
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Our offices
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[15px] leading-[1.6] text-[#555555]">
            <p>
              Beyond our physical offices, our distributed team collaborates globally, ensuring we stay close to our customers and continuously improve the platform based on real business needs.
            </p>
            <p>
              Wherever we are, our mission remains the same: to build a single, powerful tool that brings everything you need to run and grow your business into one place — efficiently, transparently, and at scale.
            </p>
          </div>
        </div>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {OFFICES.map((office) => (
              <div
                key={office.city}
                className="rounded-[22px] bg-[#FAF9F6] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div className="mb-5">
                  <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#111111]">
                    {office.city}
                  </h3>
                  <p className="text-[14px] text-[#777777] mt-1">{office.address}</p>
                </div>
                <div className="rounded-[16px] overflow-hidden h-[240px] sm:h-[300px]">
                  <img
                    src={office.image}
                    alt={`${office.city} office`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet our team */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="max-w-[660px] mb-12 sm:mb-14">
          <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Meet our team
          </h2>
          <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.55] text-[#555555]">
            Our team operates across key locations, bringing together expertise in technology, operations, and business strategy to build a unified platform for modern business management.
          </p>
        </div>

        <div className="space-y-12">
          {DEPARTMENTS.map((dept) => (
            <div key={dept.name}>
              <h3 className="text-[18px] font-medium text-[#111111] mb-5">{dept.name}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {dept.members.map((member) => (
                  <div
                    key={member.name}
                    className="rounded-[20px] bg-[#FAF9F6] border border-black/[0.05] p-5 flex items-center gap-4"
                  >
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-[#111111] truncate">
                        {member.name}
                      </div>
                      <div className="text-[13px] text-[#777777] truncate mt-0.5">
                        {member.role}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our investors */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          <div className="lg:col-span-5">
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              Our investors
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-[15px] leading-[1.6] text-[#555555]">
              By partnering with leading investment firms and venture capital groups, we are able to accelerate product development, expand into new markets, and continuously improve the value we deliver to our clients. Their trust and commitment play a key role in driving our success and shaping the future of our company.
            </p>
          </div>
        </div>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {INVESTOR_COLUMNS.map((col) => (
              <div key={col.firmName} className="rounded-[22px] bg-[#FAF9F6] p-5 flex flex-col justify-between">
                <div className="relative rounded-[16px] overflow-hidden h-[150px] mb-5">
                  <img
                    src={col.banner}
                    alt={col.firmName}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/25 flex items-end p-4">
                    <span className="text-[16px] font-semibold text-white">{col.firmName}</span>
                  </div>
                </div>

                <div className="divide-y divide-black/[0.06]">
                  {col.partners.map((partner) => (
                    <div key={partner.name} className="py-3.5 first:pt-1 last:pb-1">
                      <div className="text-[15px] font-medium text-[#111111]">{partner.name}</div>
                      <div className="text-[13px] text-[#777777] mt-0.5">{partner.role}</div>
                    </div>
                  ))}
                </div>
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
                    <li><Link href="/hp1#cases" className="hover:opacity-70 transition-opacity">Case Studies</Link></li>
                    <li><Link href="/hp1/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link></li>
                    <li><Link href="/hp1#blog" className="hover:opacity-70 transition-opacity">Blog</Link></li>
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

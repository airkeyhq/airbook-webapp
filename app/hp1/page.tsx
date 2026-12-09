'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence, useTime, useTransform } from 'framer-motion';
import Link from 'next/link';
import lottie from 'lottie-web';
import SunbeamHeader from './SunbeamHeader';
import {
  OUTER_RING_BRANDS,
  INNER_RING_BRANDS,
  OrbitBrandLogo,
} from './OrbitIntegrationIcons';
import { AirBookFeatureIcon } from './AirBookFeatureIcons';
import {
  ChevronRight24Filled,
  ArrowRight24Filled,
  Star24Filled,
} from '@fluentui/react-icons';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

type ShowcaseTabId = 'booking' | 'clients' | 'pos' | 'kiosk' | 'operations';

const SHOWCASE_TABS: {
  id: ShowcaseTabId;
  label: string;
  icon: React.ReactNode;
  image: string;
  alt: string;
  bgFilter: string;
}[] = [
  {
    id: 'booking',
    label: 'Booking',
    icon: <AirBookFeatureIcon id="booking" className="w-[22px] h-[22px] flex-shrink-0" />,
    image: '/hp1-mirror/assets/images/UAUhtDXVqelk2HvtOWkqeN0m8.png',
    alt: 'AirBook online booking & team calendar',
    bgFilter: 'hue-rotate(-65deg) saturate(0.95) brightness(1.06)',
  },
  {
    id: 'clients',
    label: 'Clients',
    icon: <AirBookFeatureIcon id="clients" className="w-[22px] h-[22px] flex-shrink-0" />,
    image: '/hp1-mirror/assets/images/airbook-clients.png',
    alt: 'AirBook client profiles & history',
    bgFilter: 'none',
  },
  {
    id: 'pos',
    label: 'POS',
    icon: <AirBookFeatureIcon id="pos" className="w-[22px] h-[22px] flex-shrink-0" />,
    image: '/hp1-mirror/assets/images/7nJ4mHqyaZdeQzxj9x2d1WW6Sc.png',
    alt: 'AirBook instant checkout & receipts',
    bgFilter: 'hue-rotate(-175deg) saturate(1.2) brightness(1.08)',
  },
  {
    id: 'kiosk',
    label: 'Walk-Ins',
    icon: <AirBookFeatureIcon id="kiosk" className="w-[22px] h-[22px] flex-shrink-0" />,
    image: '/hp1-mirror/assets/images/M0XUwAYEasF4CIHMYD2kfk750I.png',
    alt: 'AirBook front-desk walk-in kiosk',
    bgFilter: 'none',
  },
  {
    id: 'operations',
    label: 'Operations',
    icon: <AirBookFeatureIcon id="operations" className="w-[22px] h-[22px] flex-shrink-0" />,
    image: '/hp1-mirror/assets/images/xEW1o4LazXMVXULdDGgNUGf5du8.png',
    alt: 'AirBook services, staff & inventory operations',
    bgFilter: 'hue-rotate(-175deg) saturate(1.2) brightness(1.08)',
  },
];

const FEATURE_ACCORDION_CARDS = [
  {
    id: 'save-time',
    title: 'Save Time',
    description:
      'Automate appointment reminders and daily front-desk tasks so you can focus on your clients.',
    mascot: '/hp1-mirror/assets/images/LPdufcuk7MyTCls6kV1b0xX47WQ.png',
    preview: '/hp1-mirror/assets/images/t8P00E5cZjqMUE2I7Xiq3PqjJts.jpg',
    previewAlt: 'Automated reminders and daily schedule preview',
  },
  {
    id: 'win-clients',
    title: 'Fill More Chairs',
    description:
      'Share a 24/7 booking storefront and walk-in kiosk that turns first-time guests into regulars.',
    mascot: '/hp1-mirror/assets/images/KxFf6CHPmeuaZwQtgAu2oMEXDmM.png',
    preview: '/hp1-mirror/assets/images/MPQNyOLhm4fI132pePtZnULO4.png',
    previewAlt: 'Online booking and walk-in check-in preview',
  },
  {
    id: 'stay-in-control',
    title: 'Stay in Control',
    description:
      'Keep your calendar, client formulas, tips, and payouts organized in one calm place.',
    mascot: '/hp1-mirror/assets/images/vEe4cNal39f8oqwUCKk5JfVTYo.png',
    preview: '/hp1-mirror/assets/images/6Hnxo5ryqpBdNaWRqhgMg4.png',
    previewAlt: 'Instant checkout and payout preview',
  },
];

const CLARITY_FEATURES = [
  {
    title: 'Client Management',
    description:
      'Remember every guest’s preferences, color formulas, and visit history in one clean profile—so every appointment feels personal from hello to checkout.',
    tags: [
      { label: 'Client Profiles', icon: <AirBookFeatureIcon id="client-profiles" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Formula Notes', icon: <AirBookFeatureIcon id="formula-notes" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Visit History', icon: <AirBookFeatureIcon id="visit-history" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Rebooking', icon: <AirBookFeatureIcon id="rebooking" className="w-6 h-6 flex-shrink-0" /> },
    ],
    image: '/hp1-mirror/assets/images/y7ButnPqoHClAUMwzF6HrUNKk.jpg',
    imageAlt: 'Client management workspace preview',
  },
  {
    title: 'Booking & Walk-Ins',
    description:
      'Accept online bookings 24/7, manage your team calendar, reduce no-shows with SMS reminders, and welcome walk-in guests with a tablet check-in queue.',
    tags: [
      { label: 'Online Booking', icon: <AirBookFeatureIcon id="online-booking" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Team Calendar', icon: <AirBookFeatureIcon id="team-calendar" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'SMS Reminders', icon: <AirBookFeatureIcon id="sms-reminders" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Walk-In Kiosk', icon: <AirBookFeatureIcon id="walk-in-kiosk" className="w-6 h-6 flex-shrink-0" /> },
    ],
    image: '/hp1-mirror/assets/images/e2Jp8RyhebvUfizfkcC3LdY1Sw0.jpg',
    imageAlt: 'Booking and walk-in calendar preview',
  },
  {
    title: 'POS & Payments',
    description:
      'Check out services and retail products in seconds, collect tips and deposits upfront, and see daily payouts clearly without messy spreadsheets.',
    tags: [
      { label: 'Tap-to-Pay', icon: <AirBookFeatureIcon id="tap-to-pay" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Tips & Splits', icon: <AirBookFeatureIcon id="tips-splits" className="w-6 h-6 flex-shrink-0" /> },
      { label: 'Packages', icon: <AirBookFeatureIcon id="packages" className="w-6 h-6 flex-shrink-0" /> },
    ],
    image: '/hp1-mirror/assets/images/0d3S2AESGnOcvHcfd3slO6tlK80.jpg',
    imageAlt: 'POS and payments preview',
  },
];

const TESTIMONIAL_COLUMNS = [
  [
    {
      quote: 'A simple platform that quickly connected our salon with consistent online bookings.',
      name: 'Linda Smith',
      role: 'Salon owner',
      avatar: '/hp1-mirror/assets/images/9Ish4xInFdtjW8PTKtBGBbRSVC4.png',
    },
    {
      quote: 'Reliable calendar and SMS reminders that keep our chairs full every week.',
      name: 'David Harper',
      role: 'Barbershop owner',
      avatar: '/hp1-mirror/assets/images/GWdQYeo0KMGKx9BTQe9vI8uE7PQ.jpg',
    },
  ],
  [
    {
      quote: 'Great tool for scaling our spa bookings and deposits without complex setup.',
      name: 'Daniel Carter',
      role: 'Spa Founder',
      avatar: '/hp1-mirror/assets/images/dcEeAoKpxW1uvSTh8HM1ESKcy8k.jpg',
    },
    {
      quote: 'Easy onboarding and immediate time savings for our entire front desk.',
      name: 'Natalie Collins',
      role: 'Studio Director',
      avatar: '/hp1-mirror/assets/images/cGHhRXstSZxKlN7ZWdWiXEGEhk.jpg',
    },
  ],
  [
    {
      quote: 'After switching to AirBook, our repeat client bookings grew noticeably within months.',
      name: 'Michael Turner',
      role: 'Studio manager',
      avatar: '/hp1-mirror/assets/images/Zt3c9uG3zrz1ZvL0vAix7vnbjw.jpg',
    },
    {
      quote: 'AirBook made walk-in check-ins and checkout flow much easier for our team.',
      name: 'Alexander Reed',
      role: 'Founder',
      avatar: '/hp1-mirror/assets/images/EzWJxcU5txzcr5EjUz4PEBtjk.jpg',
    },
  ],
];

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Case studies', href: '/hp1/case-studies' },
  { label: 'Pricing', href: '/hp1/pricing' },
  { label: 'Blog', href: '/hp1/blog' },
  { label: 'About', href: '/hp1/about' },
  { label: 'Contact', href: '/hp1/contact' },
];

function GreenMascot({ className = '' }: { className?: string; idSuffix?: string }) {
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

const HERO_PROFESSIONS = [
  'salon',
  'barbershop',
  'medspa',
  'pet grooming',
  'vet clinic',
  'nail studio',
  'tattoo studio',
  'wellness spa',
  'fitness studio',
];

export default function Hp1SunbeamPage() {
  const [activeTab, setActiveTab] = useState<ShowcaseTabId>('booking');
  const [activeCard, setActiveCard] = useState<string>('save-time');
  const [professionIdx, setProfessionIdx] = useState(0);

  // Shared clock ensures parent ring and child badges stay locked at 0deg upright at every frame
  const orbitTime = useTime();
  const outerRingRotate = useTransform(orbitTime, (t) => ((t / 75000) * 360) % 360);
  const outerBadgeCounterRotate = useTransform(outerRingRotate, (deg) => -deg);
  const innerRingRotate = useTransform(orbitTime, (t) => -(((t / 55000) * 360) % 360));
  const innerBadgeCounterRotate = useTransform(innerRingRotate, (deg) => -deg);

  useEffect(() => {
    const interval = setInterval(() => {
      setProfessionIdx((prev) => (prev + 1) % HERO_PROFESSIONS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const currentTab = SHOWCASE_TABS.find((t) => t.id === activeTab) || SHOWCASE_TABS[0];

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1" />

      {/* Section 1: Hero */}
      <section className="relative max-w-[1200px] mx-auto pt-14 sm:pt-20 pb-24 sm:pb-28 px-5 sm:px-8 text-center">
        {/* Top Blurred Blue Circle */}
        <motion.img
          src="/hp1-mirror/assets/images/9yAPstk3mGWwVwWGnAzRbUtJApo.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block pointer-events-none select-none absolute top-2 left-[48%] -translate-x-1/2 w-10 h-10 object-contain opacity-90"
        />

        {/* Left Lime-Green Scalloped Smiling Mascot */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [-6, -3, -6] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute top-14 left-[11%] lg:left-[15%] w-24 h-24 lg:w-28 lg:h-28"
        >
          <GreenMascot idSuffix="hero" className="w-full h-full drop-shadow-sm" />
        </motion.div>

        {/* Right Pastel Pink Arch Mascot (Mr.pink) */}
        <motion.img
          src="/hp1-mirror/assets/images/RLU2hsSKDveC2VpoHqketjvTr3s.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, 8, 0], rotate: [6, 9, 6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none select-none absolute top-24 right-[10%] lg:right-[14%] w-24 lg:w-28 h-auto object-contain"
        />

        {/* Bottom-Left Blurred Green Diamond */}
        <motion.img
          src="/hp1-mirror/assets/images/M2X9pjCJwdQIDSgXeFsJ66UcNM.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden sm:block pointer-events-none select-none absolute bottom-6 left-[20%] lg:left-[24%] w-12 h-12 object-contain"
        />

        {/* Bottom-Right Pastel Blue Semicircle Mascot (Mr.blue) */}
        <motion.img
          src="/hp1-mirror/assets/images/O6kGvJ0evHtAgal4n8NVHS6uSk.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -7, 0], rotate: [-4, -1, -4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none select-none absolute bottom-0 right-[18%] lg:right-[23%] w-24 lg:w-28 h-auto object-contain"
        />

        {/* Center Hero Content */}
        <div className="relative z-10 max-w-[740px] mx-auto">
          {/* 1200+ Reviews */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="flex items-center gap-0.5 text-[#111111]">
              {[...Array(5)].map((_, i) => (
                <Star24Filled key={i} className="w-3.5 h-3.5" />
              ))}
            </div>
            <span className="text-[13px] font-medium text-[#555555]">1200+ Reviews</span>
          </motion.div>

          {/* Dynamic Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="text-[38px] sm:text-[62px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]"
          >
            Booking for your
            <br />
            <span className="relative inline-block">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO_PROFESSIONS[professionIdx]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="inline-block underline decoration-[#C8F94E] decoration-[4px] underline-offset-[6px]"
                >
                  {HERO_PROFESSIONS[professionIdx]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-5 text-[15px] sm:text-[17px] font-normal text-[#555555] leading-[1.5]"
          >
            Simple online booking, client profiles, walk-ins, and
            <br className="hidden sm:inline" /> payments for every appointment-based business.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-5"
          >
            <Link
              href="/onboarding"
              className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold"
            >
              <span>Try for free</span>
              <ArrowRight24Filled className="w-4 h-4" />
            </Link>

            <Link
              href="/hp1/contact"
              className="btn-secondary !rounded-full !h-11 !px-6 inline-flex items-center text-[14px] font-semibold"
            >
              Contact us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Section 2: Segmented Control + Cloud UI Showcase */}
      <section id="product" className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        {/* Segmented Control Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-7">
          {SHOWCASE_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-[#111111]' : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sunbeamActiveTabPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#F1EFEA]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Cloud-Framed App Window Container */}
        <div className="relative rounded-[28px] overflow-hidden pt-8 sm:pt-14 px-5 sm:px-14 pb-0">
          {/* Full-bleed grainy cloud background texture */}
          <img
            src="/hp1-mirror/assets/images/rc75NSt7J17IDJDdESD4BWY5U.jpg"
            alt=""
            aria-hidden="true"
            style={{ filter: currentTab.bgFilter }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover transition-[filter] duration-300"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 rounded-t-[18px] sm:rounded-t-[22px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.14)] bg-white"
            >
              <img
                src={currentTab.image}
                alt={currentTab.alt}
                className="w-full h-auto block"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Section 3: Interactive 3-Card Accordion (Save Time / Fill More Chairs / Stay in Control) */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="bg-[#EEEBE7] rounded-[32px] p-2">
          <div className="flex flex-col lg:flex-row gap-2">
            {FEATURE_ACCORDION_CARDS.map((card) => {
              const isExpanded = card.id === activeCard;
              return (
                <motion.div
                  key={card.id}
                  initial={false}
                  animate={{
                    flexGrow: isExpanded ? 1.7 : 1,
                    backgroundColor: isExpanded ? '#FFFFFF' : '#F8F6F4',
                  }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  onMouseEnter={() => setActiveCard(card.id)}
                  onClick={() => setActiveCard(card.id)}
                  className="relative rounded-[24px] p-2 cursor-pointer overflow-hidden flex flex-col lg:flex-row lg:basis-0 items-stretch justify-between h-auto lg:h-[420px] min-w-0"
                >
                  {/* Left Column: Mascot Badge + Title & Copy */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between p-5 sm:p-6">
                    <div className="w-16 h-16 rounded-full bg-[#EFECE6] flex items-center justify-center overflow-hidden p-1.5 flex-shrink-0">
                      <img
                        src={card.mascot}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="mt-10 lg:mt-0">
                      <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.45] text-[#555555]">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Column (Desktop): Always-mounted preview gliding cleanly in/out */}
                  <motion.div
                    initial={false}
                    animate={{
                      width: isExpanded ? 268 : 0,
                      opacity: isExpanded ? 1 : 0,
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    className="hidden lg:block h-full overflow-hidden flex-shrink-0 rounded-[16px]"
                  >
                    <motion.div
                      initial={false}
                      animate={{ x: isExpanded ? 0 : 48 }}
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                      className="w-[268px] h-full rounded-[16px] overflow-hidden"
                    >
                      <img
                        src={card.preview}
                        alt={card.previewAlt}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </motion.div>

                  {/* Bottom Preview (Mobile/Tablet): Smooth height + opacity accordion */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isExpanded ? 280 : 0,
                      opacity: isExpanded ? 1 : 0,
                      marginTop: isExpanded ? 12 : 0,
                    }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    className="lg:hidden w-full overflow-hidden rounded-[16px]"
                  >
                    <img
                      src={card.preview}
                      alt={card.previewAlt}
                      className="w-full h-[280px] object-cover"
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: 100+ Companies Using Our Service */}
      <section className="max-w-[960px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8 text-center">
        <p className="text-[15px] font-medium text-[#555555] mb-10">
          100+ Companies Using Our Service
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-8 gap-x-8 items-center justify-items-center text-[#535353]">
          {/* Spectrum */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M3 3h11v22H3V3zm11 4a7 7 0 1 1 0 14V7z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Spectrum</span>
          </div>

          {/* NovaBrand */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 stroke-current" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M14 3v7m0 8v7M3 14h7m8 0h7M6.2 6.2l5 5m5.6 5.6l5 5M21.8 6.2l-5 5m-5.6 5.6l-5 5" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">NovaBrand</span>
          </div>

          {/* NextWave */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M14 3a11 11 0 0 1 9.5 5.5H15l-4.5 4.5H3.1A11 11 0 0 1 14 3zm0 22a11 11 0 0 1-9.5-5.5H13l4.5-4.5h7.4A11 11 0 0 1 14 25z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">NextWave</span>
          </div>

          {/* Vertex Systems */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 32 24" className="w-7 h-5 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true">
              <circle cx="11" cy="12" r="8" />
              <circle cx="11" cy="12" r="4.5" />
              <circle cx="21" cy="12" r="8" />
              <circle cx="21" cy="12" r="4.5" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em] whitespace-nowrap">Vertex Systems</span>
          </div>

          {/* GreenLeaf */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M5 5h6a3 3 0 0 1 3 3v6H8a3 3 0 0 1-3-3V5zm12 0h6v6a3 3 0 0 1-3 3h-6V8a3 3 0 0 1 3-3zM5 17a3 3 0 0 1 3-3h6v6a3 3 0 0 1-3 3H5v-6zm12-3h6v6a3 3 0 0 1-3 3h-3v-9z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">GreenLeaf</span>
          </div>

          {/* Laura */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 stroke-current" fill="none" strokeWidth="1.6" aria-hidden="true">
              <circle cx="14" cy="14" r="10" />
              <circle cx="12" cy="12" r="6.5" />
              <circle cx="10.5" cy="10.5" r="3" fill="currentColor" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Laura</span>
          </div>

          {/* Momentum */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 28 28" className="w-6 h-6 fill-current" aria-hidden="true">
              <path d="M5 16a9 9 0 0 1 18 0H5zm0 2.5c2.2 0 2.8 1.5 4.5 1.5s2.3-1.5 4.5-1.5 2.8 1.5 4.5 1.5 2.3-1.5 4.5-1.5v2.2c-2.2 0-2.8 1.5-4.5 1.5s-2.3-1.5-4.5-1.5-2.8 1.5-4.5 1.5-2.3-1.5-4.5-1.5v-2.2z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Momentum</span>
          </div>

          {/* Horizon */}
          <div className="inline-flex items-center gap-2.5">
            <svg viewBox="0 0 30 24" className="w-7 h-5 fill-current" aria-hidden="true">
              <path d="M6 4h19l-4 16H2L6 4zm7.5 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0z" />
            </svg>
            <span className="text-[18px] font-bold tracking-[-0.02em]">Horizon</span>
          </div>
        </div>
      </section>

      {/* Section 5: Manage your business with clarity and control */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] mb-10 sm:mb-12">
          Manage your business
          <br />
          with clarity and control
        </h2>

        <div className="space-y-8 pb-8">
          {CLARITY_FEATURES.map((feat, idx) => {
            const stickyTop = idx === 0 ? 'lg:top-24' : idx === 1 ? 'lg:top-28' : 'lg:top-32';
            return (
              <div
                key={feat.title}
                style={{ zIndex: idx + 1 }}
                className={`lg:sticky ${stickyTop} rounded-[28px] bg-[#F4F2ED] border border-black/[0.04] shadow-[0_-12px_32px_rgba(0,0,0,0.04)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch`}
              >
              {/* Left Column */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-[#111111]">
                    {feat.title}
                  </h3>
                  <p className="mt-3 text-[14px] leading-[1.55] text-[#555555]">
                    {feat.description}
                  </p>

                  {/* Vertical Pill Tags */}
                  <div className="mt-6 flex flex-col items-start gap-2.5">
                    {feat.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white text-[13px] font-medium text-[#111111] shadow-2xs"
                      >
                        {tag.icon}
                        <span>{tag.label}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    href="/onboarding"
                    className="btn-primary !rounded-full !h-10 !px-5 inline-flex items-center gap-2 text-[13px] font-bold"
                  >
                    <span>Try for free</span>
                    <ArrowRight24Filled className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Cloud-Framed Preview */}
              <div className="lg:col-span-7 rounded-[20px] overflow-hidden bg-white/40">
                <img
                  src={feat.image}
                  alt={feat.imageAlt}
                  className="w-full h-full object-cover block"
                />
              </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 6: Real feedback from customers using AirBook */}
      <section className="max-w-[1140px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] text-center mb-14 sm:mb-16">
          Real feedback from
          <br />
          studios using AirBook
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          {TESTIMONIAL_COLUMNS.map((col, colIdx) => (
            <div
              key={colIdx}
              className={`space-y-5 ${colIdx === 1 ? 'md:-mt-6' : ''}`}
            >
              {col.map((item) => (
                <div
                  key={item.name}
                  className="relative rounded-[22px] bg-white border border-black/[0.06] p-6 sm:p-7 min-h-[250px] flex flex-col justify-between shadow-2xs"
                >
                  {/* Top-Right Quote Mark */}
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-[15px] leading-[1.5] text-[#111111] pr-2">
                      {item.quote}
                    </p>
                    <svg
                      viewBox="0 0 28 22"
                      className="w-6 h-5 fill-[#ECEAE4] flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <path d="M0 22V11.2C0 4.8 3.6 1.2 10.4 0l1.2 2.8C7.6 3.8 5.6 6.2 5.4 10h5.4v12H0zm16 0V11.2C16 4.8 19.6 1.2 26.4 0l1.2 2.8c-4 1-6 3.4-6.2 7.2h5.4v12H16z" />
                    </svg>
                  </div>

                  {/* Bottom Author + Rounded-Square Photo */}
                  <div className="mt-10 flex items-end justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-semibold text-[#111111]">{item.name}</div>
                      <div className="text-[12px] text-[#777777] mt-0.5">{item.role}</div>
                    </div>
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-9 h-9 rounded-[10px] object-cover flex-shrink-0"
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Work smarter by keeping everything in one place */}
      <section className="w-full pt-6 pb-20 sm:pb-24 text-center overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Work smarter by keeping
            <br />
            everything in one place
          </h2>

          <div className="mt-7 flex justify-center">
            <Link
              href="/onboarding"
              className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold"
            >
              <span>Try for free</span>
              <ArrowRight24Filled className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Exact Sunbeam Concentric Rotating Orbit System */}
        <div className="relative mt-8 w-full h-[380px] sm:h-[544px] overflow-hidden flex items-end justify-center">
          {/* Ellipse big (1286px outermost static ring) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[582px] sm:-bottom-[742px] left-1/2 -translate-x-1/2 w-[965px] sm:w-[1286px] aspect-square rounded-full border-[1.5px] border-[#EEEBE7] opacity-40"
            style={{
              background:
                'radial-gradient(86.7% 32.76% at 50% 32.76%, #FAFAF8 29.43%, #F5F4F1 100%)',
            }}
          />

          {/* Large Orbiting Ring (1100px desktop / 825px mobile) - rotates clockwise */}
          <motion.div
            style={{ rotate: outerRingRotate }}
            className="pointer-events-none absolute -bottom-[512px] sm:-bottom-[649px] left-[calc(50%-412.5px)] sm:left-[calc(50%-550px)] w-[825px] h-[825px] sm:w-[1100px] sm:h-[1100px]"
          >
            {/* Ring Surface */}
            <div
              className="absolute inset-[39px] sm:inset-[52px] rounded-full border-[1.5px] border-[#EEEBE7]"
              style={{
                background:
                  'radial-gradient(149.55% 149.55% at 50% -16.87%, rgba(234, 230, 225, 0) 10.89%, rgba(234, 230, 225, 0.6) 100%)',
              }}
            />

            {/* 10 Integration Badges on the Large Ring */}
            {OUTER_RING_BRANDS.map((brand, idx) => {
              const angleRad = (idx * 36 * Math.PI) / 180;
              const leftPct = 50 + 45.2 * Math.sin(angleRad);
              const topPct = 50 - 45.2 * Math.cos(angleRad);
              return (
                <div
                  key={`large-${brand.id}-${idx}`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    style={{ rotate: outerBadgeCounterRotate }}
                    aria-label={brand.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border border-black/[0.04] shadow-[0_8px_24px_rgba(0,0,0,0.06)] flex items-center justify-center p-2.5 sm:p-3.5"
                  >
                    <OrbitBrandLogo id={brand.id} instanceKey={`outer-${idx}`} />
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Small Orbiting Ring (860px desktop / 645px mobile) - rotates counter-clockwise */}
          <motion.div
            style={{ rotate: innerRingRotate }}
            className="pointer-events-none z-[1] absolute -bottom-[422px] sm:-bottom-[529px] left-[calc(50%-322.5px)] sm:left-[calc(50%-430px)] w-[645px] h-[645px] sm:w-[860px] sm:h-[860px]"
          >
            {/* Ring Surface */}
            <div
              className="absolute inset-[39px] sm:inset-[52px] rounded-full border-[1.5px] border-[#EEEBE7]"
              style={{
                background:
                  'radial-gradient(149.55% 149.55% at 50% -16.87%, rgba(234, 230, 225, 0) 10.89%, rgba(234, 230, 225, 0.6) 100%)',
              }}
            />

            {/* 10 Integration Badges on the Small Ring */}
            {INNER_RING_BRANDS.map((brand, idx) => {
              const angleRad = ((idx * 36 + 18) * Math.PI) / 180;
              const leftPct = 50 + 44 * Math.sin(angleRad);
              const topPct = 50 - 44 * Math.cos(angleRad);
              return (
                <div
                  key={`small-${brand.id}-${idx}`}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.div
                    style={{ rotate: innerBadgeCounterRotate }}
                    aria-label={brand.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white border border-black/[0.04] shadow-[0_8px_24px_rgba(0,0,0,0.06)] flex items-center justify-center p-2.5 sm:p-3.5"
                  >
                    <OrbitBrandLogo id={brand.id} instanceKey={`inner-${idx}`} />
                  </motion.div>
                </div>
              );
            })}
          </motion.div>

          {/* Bottom-Center Peeking Lime-Green Scalloped Mascot */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="relative z-10 -mb-10 sm:-mb-12 w-36 h-36 sm:w-44 sm:h-44"
          >
            <GreenMascot idSuffix="orbit" className="w-full h-full" />
          </motion.div>

          {/* Subtle bottom white fade */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent z-20" />
        </div>
      </section>

      {/* Section 8: Growing stronger with AirBook. Stories from real businesses. */}
      <section id="cases" className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] max-w-[600px]">
            Growing stronger with AirBook.{' '}
            <span className="text-[#999999]">Stories from real studios.</span>
          </h2>

          <Link
            href="/hp1/case-studies"
            className="btn-secondary !rounded-full !h-10 !px-5 inline-flex items-center justify-center text-[13px] font-semibold self-start sm:self-auto flex-shrink-0"
          >
            View more cases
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

      {/* Section 9: Footer CTA + Footer Card */}
      <footer id="contact" className="relative w-full pt-8 pb-12 px-5 sm:px-8 overflow-hidden">
        {/* Bottom-Left Subtle Grainy Cloud clipped at bottom & left edges */}
        <img
          src="/hp1-mirror/assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png"
          alt=""
          aria-hidden="true"
          className="hidden md:block pointer-events-none select-none absolute -bottom-10 -left-16 w-[420px] lg:w-[460px] h-auto object-contain rotate-180 opacity-95 z-0"
        />

        {/* Top CTA Area */}
        <div className="relative max-w-[1160px] mx-auto pt-10 pb-28 sm:pb-32 text-center">
          {/* Top-center Green Lottie Mascot */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 mx-auto mb-12"
          >
            <GreenMascot className="w-full h-full" />
          </motion.div>

          {/* Left Blurred Pink Diamond */}
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-24 left-[18%] w-9 h-9 rounded-sm rotate-45 blur-[6px] opacity-75"
            style={{ background: 'linear-gradient(135deg, #F9A8D4, #E879F9)' }}
          />

          {/* Top-Right Soft Grainy Cloud */}
          <img
            src="/hp1-mirror/assets/images/ai0VvHqHujcuSlk64cKXqCk9oIU.png"
            alt=""
            aria-hidden="true"
            className="hidden md:block pointer-events-none select-none absolute -top-4 -right-12 w-72 lg:w-80 h-auto object-contain opacity-90"
          />

          {/* Right Blurred Lime Dot */}
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute top-32 right-[24%] w-7 h-7 rounded-full blur-[5px] opacity-85 bg-[#C8F94E]"
          />

          {/* Headline & Subtitle */}
          <h2 className="relative z-10 text-[38px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
            Streamline your bookings
          </h2>
          <p className="relative z-10 mt-4 text-[15px] sm:text-[16px] text-[#555555]">
            Start using AirBook today and give every client a calmer experience.
          </p>

          {/* CTA Button */}
          <div className="relative z-10 mt-8 flex justify-center">
            <Link
              href="/onboarding"
              className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold"
            >
              <span>Let&apos;s get started</span>
              <ArrowRight24Filled className="w-4 h-4" />
            </Link>
          </div>

          {/* Bottom-right Blue Semicircle Mascot (mr. Blue) */}
          <motion.img
            src="/hp1-mirror/assets/images/O6kGvJ0evHtAgal4n8NVHS6uSk.png"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, 5, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block pointer-events-none select-none absolute bottom-2 right-[6%] w-20 sm:w-24 h-auto object-contain z-0"
          />
        </div>

        {/* Footer White Card + Peeking mr. Violet */}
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
            {/* Left Brand + Socials + Copyright */}
            <div className="md:col-span-6 flex flex-col justify-between gap-10">
              <Link href="/hp1" className="text-[20px] font-bold tracking-[-0.03em] text-[#111111] w-fit">
                AirBook
              </Link>

              <div className="flex items-center gap-2.5">
                {/* Facebook */}
                <a
                  href="#facebook"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors"
                >
                  f
                </a>
                {/* Instagram */}
                <a
                  href="#instagram"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current" fill="none" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                {/* X */}
                <a
                  href="#x"
                  aria-label="X"
                  className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-semibold transition-colors"
                >
                  𝕏
                </a>
                {/* LinkedIn */}
                <a
                  href="#linkedin"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-[8px] bg-[#F7F6F3] text-[#444444] hover:bg-[#EFECE6] flex items-center justify-center text-[13px] font-bold transition-colors"
                >
                  in
                </a>
              </div>

              <p className="text-[12px] text-[#777777]">
                © 2026 AirBook. Built for salons, spas, barbershops &amp; independent pros.
              </p>
            </div>

            {/* Right Link Columns */}
            <div className="md:col-span-6 grid grid-cols-3 gap-6 text-[13px]">
              <div>
                <div className="text-[#888888] font-medium mb-3.5">Products</div>
                <ul className="space-y-2.5 text-[#111111]">
                  <li><Link href="/hp1/product/booking" className="hover:opacity-70 transition-opacity">Booking</Link></li>
                  <li><Link href="/hp1/product/clients" className="hover:opacity-70 transition-opacity">Clients</Link></li>
                  <li><Link href="/hp1/product/pos" className="hover:opacity-70 transition-opacity">POS &amp; Checkout</Link></li>
                  <li><Link href="/hp1/product/kiosk" className="hover:opacity-70 transition-opacity">Walk-In Kiosk</Link></li>
                  <li><Link href="/hp1/product/operations" className="hover:opacity-70 transition-opacity">Operations</Link></li>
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

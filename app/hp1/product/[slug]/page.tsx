'use client';

import React, { useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import lottie from 'lottie-web';
import SunbeamHeader from '../../SunbeamHeader';
import { ChevronRight24Filled, ArrowRight24Filled, Star24Filled } from '@fluentui/react-icons';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

type ProductSlug = 'booking' | 'clients' | 'pos' | 'kiosk' | 'operations';

const SLUG_ALIASES: Record<string, ProductSlug> = {
  booking: 'booking',
  scheduling: 'booking',
  clients: 'clients',
  crm: 'clients',
  pos: 'pos',
  invoicing: 'pos',
  kiosk: 'kiosk',
  proposals: 'kiosk',
  operations: 'operations',
  tasks: 'operations',
};

type ProductConfig = {
  slug: ProductSlug;
  name: string;
  headline: string;
  subtitle: string;
  heroImage: string;
  bgFilter: string;
  bentoTitle: string;
  bentoCards: { title: string; description: string; badge: string }[];
  detailsTitle: string;
  details: { title: string; description: string; image: string }[];
  quote: {
    author: string;
    role: string;
    text: string;
    avatar: string;
  };
};

const BENTO_BADGES = [
  '/hp1-mirror/assets/images/lB5DgKlC68Lkg6Wn48fqYzakswY.png',
  '/hp1-mirror/assets/images/hysw7tv2xhpKenvEDrSRIxPbw.png',
  '/hp1-mirror/assets/images/3slkqfoABKCvBKh6Qwn1Viz4lM.png',
  '/hp1-mirror/assets/images/fG4o87ST3niLrPW4DdsRUOwMck.png',
  '/hp1-mirror/assets/images/rgvEaLeNcPsRDw56Rx8i8uqwJs.png',
  '/hp1-mirror/assets/images/0taJxER3DyuasIuxewz6kxI9sw.png',
];

const PRODUCTS: Record<ProductSlug, ProductConfig> = {
  booking: {
    slug: 'booking',
    name: 'Booking & Calendar',
    headline: '24/7 online booking and a calm team calendar',
    subtitle:
      'Give clients a clean storefront to book anytime, while your team sees every chair, room, and reminder in one clear schedule.',
    heroImage: '/hp1-mirror/assets/images/UAUhtDXVqelk2HvtOWkqeN0m8.png',
    bgFilter: 'hue-rotate(-65deg) saturate(0.95) brightness(1.06)',
    bentoTitle: 'Fill your calendar without the back-and-forth',
    bentoCards: [
      { title: 'Branded storefront', description: 'Your own booking link ready for Instagram, Google, and repeat clients.', badge: BENTO_BADGES[0] },
      { title: 'Multi-staff calendar', description: 'View every stylist, therapist, and barber schedule side by side.', badge: BENTO_BADGES[1] },
      { title: 'Automated reminders', description: 'Cut no-shows with automatic SMS and email confirmations.', badge: BENTO_BADGES[2] },
      { title: 'Buffer & prep times', description: 'Leave automatic cleanup or processing gaps between appointments.', badge: BENTO_BADGES[3] },
      { title: 'Deposit protection', description: 'Collect card holds or deposits upfront for high-value bookings.', badge: BENTO_BADGES[4] },
      { title: 'Instant rescheduling', description: 'Drag, adjust, or rebook appointments in two taps on any device.', badge: BENTO_BADGES[5] },
    ],
    detailsTitle: 'Everything you need to run a full book',
    details: [
      {
        title: 'Online Booking Storefront',
        description:
          'Clients pick their service, choose their preferred specialist, and confirm a time in seconds—no account password required.',
        image: '/hp1-mirror/assets/images/UAUhtDXVqelk2HvtOWkqeN0m8.png',
      },
      {
        title: 'Smart Team Availability',
        description:
          'Set individual hours, breaks, and days off per team member so online availability is always accurate.',
        image: '/hp1-mirror/assets/images/Tj0VFGN3z86kzmOF1pMTYEKnkg.png',
      },
      {
        title: 'Zero-Surprise Reminders',
        description:
          'Automated confirmations and day-before reminders keep clients on time and your chairs full.',
        image: '/hp1-mirror/assets/images/e2Jp8RyhebvUfizfkcC3LdY1Sw0.jpg',
      },
    ],
    quote: {
      author: 'Elena Rostova, Founder',
      role: 'Aurelia Hair & Spa',
      text: 'Clients book from our link all evening while we are closed, and our front desk starts every morning with a clean, synced calendar.',
      avatar: '/hp1-mirror/assets/images/SkLAH2shSNf4UPYzAiDvP3RXCmw.jpg',
    },
  },
  clients: {
    slug: 'clients',
    name: 'Clients & CRM',
    headline: 'Every client profile, note, and visit in one place',
    subtitle:
      'Remember color formulas, treatment preferences, and visit history automatically—so every guest feels known the moment they walk in.',
    heroImage: '/hp1-mirror/assets/images/airbook-clients.png',
    bgFilter: 'none',
    bentoTitle: 'Build lasting client relationships effortlessly',
    bentoCards: [
      { title: 'Client directory', description: 'Search any guest in seconds by name, phone number, or email.', badge: BENTO_BADGES[0] },
      { title: 'Formula & service notes', description: 'Save color formulas, skin notes, and preferences right on each profile.', badge: BENTO_BADGES[1] },
      { title: 'Full visit history', description: 'See past appointments, favorite specialists, and total spend at a glance.', badge: BENTO_BADGES[2] },
      { title: 'VIP & loyalty tags', description: 'Spot regulars, new guests, and referral VIPs before their visit.', badge: BENTO_BADGES[3] },
      { title: 'Intake & preferences', description: 'Keep allergies, consultation notes, and consent details organized.', badge: BENTO_BADGES[4] },
      { title: '1-tap rebooking', description: 'Send quick follow-up reminders when it is time for their next visit.', badge: BENTO_BADGES[5] },
    ],
    detailsTitle: 'Everything you need to know your guests',
    details: [
      {
        title: 'Rich Client Profiles',
        description:
          'Keep contact details, appointment history, and private staff notes together in one clean record.',
        image: '/hp1-mirror/assets/images/tHNKGopSFazmIJwDX7H7iQ7lHE.png',
      },
      {
        title: 'Treatment & Formula Memory',
        description:
          'Never ask a regular what shade or pressure they liked last time—your notes are waiting right on their booking.',
        image: '/hp1-mirror/assets/images/oL4xTd9F0YwIQ4L5LOYFuVfenM.png',
      },
      {
        title: 'Gentle Retention Follow-Ups',
        description:
          'Stay top of mind with thoughtful reminders and rebooking prompts without feeling pushy.',
        image: '/hp1-mirror/assets/images/30qpK3VMhi8MX38Qr0wdAPdDpvY.png',
      },
    ],
    quote: {
      author: 'Camille Moreau, Director',
      role: 'Maison Aurelia',
      text: 'Having every formula note and visit history right next to the calendar means any specialist can step in seamlessly.',
      avatar: '/hp1-mirror/assets/images/SkLAH2shSNf4UPYzAiDvP3RXCmw.jpg',
    },
  },
  pos: {
    slug: 'pos',
    name: 'POS & Checkout',
    headline: 'Fast checkout, tips, and packages built for the front desk',
    subtitle:
      'Ring up services and retail products in seconds, collect tips and deposits smoothly, and keep your daily payouts crystal clear.',
    heroImage: '/hp1-mirror/assets/images/7nJ4mHqyaZdeQzxj9x2d1WW6Sc.png',
    bgFilter: 'hue-rotate(-175deg) saturate(1.2) brightness(1.08)',
    bentoTitle: 'Get paid smoothly at the chair or front desk',
    bentoCards: [
      { title: 'Tap-to-Pay checkout', description: 'Accept cards, Apple Pay, and cash with zero clunky hardware.', badge: BENTO_BADGES[0] },
      { title: 'Built-in tipping', description: 'Clean tip prompts that go straight to the right specialist.', badge: BENTO_BADGES[1] },
      { title: 'Services + retail', description: 'Add backbar products or add-on treatments to any ticket in one tap.', badge: BENTO_BADGES[2] },
      { title: 'Packages & memberships', description: 'Sell multi-session bundles and recurring monthly memberships.', badge: BENTO_BADGES[3] },
      { title: 'Instant receipts', description: 'Send clean digital receipts by email or SMS automatically.', badge: BENTO_BADGES[4] },
      { title: 'Daily closeout', description: 'See tips, taxes, and net sales broken down clearly at the end of the day.', badge: BENTO_BADGES[5] },
    ],
    detailsTitle: 'Everything you need from deposit to checkout',
    details: [
      {
        title: 'Effortless Checkout Flow',
        description:
          'Open any appointment on the calendar, add retail items if needed, collect tip and payment, and send a receipt in seconds.',
        image: '/hp1-mirror/assets/images/6Hnxo5ryqpBdNaWRqhgMg4.png',
      },
      {
        title: 'Packages & Gift Cards',
        description:
          'Lock in repeat visits with prepaid bundles, gift cards, and simple client memberships.',
        image: '/hp1-mirror/assets/images/0d3S2AESGnOcvHcfd3slO6tlK80.jpg',
      },
      {
        title: 'Clear Daily Revenue',
        description:
          'Track service revenue, retail sales, and staff tips without exporting messy spreadsheets.',
        image: '/hp1-mirror/assets/images/5uuDqWbItnxahohhKeNamokr0.png',
      },
    ],
    quote: {
      author: 'Marcus Vance, Owner',
      role: 'Vance Grooming Club',
      text: 'Checkout used to bottleneck at the desk on Saturdays. Now our barbers close tickets right from their station in seconds.',
      avatar: '/hp1-mirror/assets/images/SkLAH2shSNf4UPYzAiDvP3RXCmw.jpg',
    },
  },
  kiosk: {
    slug: 'kiosk',
    name: 'Walk-In Kiosk',
    headline: 'Turn walk-in traffic into calm, organized visits',
    subtitle:
      'Let walk-in guests check themselves in on a front-desk tablet, see live wait times, and get an SMS the second their chair is ready.',
    heroImage: '/hp1-mirror/assets/images/M0XUwAYEasF4CIHMYD2kfk750I.png',
    bgFilter: 'none',
    bentoTitle: 'A calm front desk even on your busiest Saturdays',
    bentoCards: [
      { title: 'Self check-in tablet', description: 'Guests pick their service and enter their name in under 20 seconds.', badge: BENTO_BADGES[0] },
      { title: 'Live wait queue', description: 'Show realistic wait estimates and keep the lobby calm and transparent.', badge: BENTO_BADGES[1] },
      { title: '1-tap SMS alerts', description: 'Text the guest automatically when their stylist or barber is ready.', badge: BENTO_BADGES[2] },
      { title: 'Specialist routing', description: 'Match walk-ins to the next available pro or their preferred specialist.', badge: BENTO_BADGES[3] },
      { title: 'Synced to calendar', description: 'Every checked-in walk-in appears right alongside booked appointments.', badge: BENTO_BADGES[4] },
      { title: 'Zero clipboards', description: 'Replace paper sign-in sheets with a clean, touch-first kiosk.', badge: BENTO_BADGES[5] },
    ],
    detailsTitle: 'Everything you need to welcome walk-ins',
    details: [
      {
        title: 'Touch-First Check-In',
        description:
          'Designed for iPads and counter tablets so guests can join the queue effortlessly while you finish with your current client.',
        image: '/hp1-mirror/assets/images/M0XUwAYEasF4CIHMYD2kfk750I.png',
      },
      {
        title: 'Instant Chair-Ready Texts',
        description:
          'Guests can grab a coffee nearby and receive a polite SMS the moment their station is ready.',
        image: '/hp1-mirror/assets/images/MPQNyOLhm4fI132pePtZnULO4.png',
      },
      {
        title: 'Unified Queue & Schedule',
        description:
          'Your team never double-books a walk-in with an online appointment—everything lives on one screen.',
        image: '/hp1-mirror/assets/images/30qpK3VMhi8MX38Qr0wdAPdDpvY.png',
      },
    ],
    quote: {
      author: 'David Kim, Lead Barber',
      role: 'Northside Fade Studio',
      text: 'Walk-ins used to crowd the doorway asking how long the wait was. The kiosk keeps the whole shop relaxed and moving.',
      avatar: '/hp1-mirror/assets/images/SkLAH2shSNf4UPYzAiDvP3RXCmw.jpg',
    },
  },
  operations: {
    slug: 'operations',
    name: 'Operations',
    headline: 'Services, staff, inventory, and analytics in one calm view',
    subtitle:
      'Manage your service menu, team permissions, retail stock levels, and business performance without juggling five separate tools.',
    heroImage: '/hp1-mirror/assets/images/xEW1o4LazXMVXULdDGgNUGf5du8.png',
    bgFilter: 'hue-rotate(-175deg) saturate(1.2) brightness(1.08)',
    bentoTitle: 'Run your entire studio from one workspace',
    bentoCards: [
      { title: 'Service menu', description: 'Organize treatments, durations, pricing, and deposits clearly.', badge: BENTO_BADGES[0] },
      { title: 'Team & schedules', description: 'Manage specialists, roles, shifts, and service assignments.', badge: BENTO_BADGES[1] },
      { title: 'Inventory alerts', description: 'Track retail and backbar stock with automatic low-stock warnings.', badge: BENTO_BADGES[2] },
      { title: 'Revenue analytics', description: 'See top services, rebooking rates, and peak hours at a glance.', badge: BENTO_BADGES[3] },
      { title: 'Multi-language ready', description: 'Serve teams and clients cleanly in English, Spanish, German, and French.', badge: BENTO_BADGES[4] },
      { title: 'Touch-first everywhere', description: 'Works smoothly on phones, tablets at the chair, and front-desk laptops.', badge: BENTO_BADGES[5] },
    ],
    detailsTitle: 'Everything behind a smooth client experience',
    details: [
      {
        title: 'Clean Service & Inventory Catalog',
        description:
          'Update service prices, durations, and retail stock counts in seconds—changes sync straight to your online booking page.',
        image: '/hp1-mirror/assets/images/xEW1o4LazXMVXULdDGgNUGf5du8.png',
      },
      {
        title: 'Team Clarity Without Clutter',
        description:
          'Give every stylist, esthetician, or barber the exact view they need for their day.',
        image: '/hp1-mirror/assets/images/t8P00E5cZjqMUE2I7Xiq3PqjJts.jpg',
      },
      {
        title: 'Actionable Studio Insights',
        description:
          'Know which services drive repeat visits and when your studio is busiest so you can staff and stock smarter.',
        image: '/hp1-mirror/assets/images/y7ButnPqoHClAUMwzF6HrUNKk.jpg',
      },
    ],
    quote: {
      author: 'Hannah Weber, Studio Director',
      role: 'Aurelia Haardesign & Spa',
      text: 'Replacing our booking tool, paper sheets, and inventory tracker with AirBook saved our managers hours every single week.',
      avatar: '/hp1-mirror/assets/images/SkLAH2shSNf4UPYzAiDvP3RXCmw.jpg',
    },
  },
};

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

export default function Hp1ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const rawSlug = params?.slug || 'booking';
  const resolvedSlug = SLUG_ALIASES[rawSlug] || 'booking';
  const product = PRODUCTS[resolvedSlug];

  const otherProducts = Object.values(PRODUCTS)
    .filter((p) => p.slug !== product.slug)
    .slice(0, 2);

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath={`/hp1/product/${product.slug}`} />

      {/* Product Hero */}
      <section className="max-w-[1200px] mx-auto pt-14 sm:pt-20 pb-16 sm:pb-24 px-5 sm:px-8 text-center">
        <div className="max-w-[760px] mx-auto">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="flex items-center gap-0.5 text-[#111111]">
              {[...Array(5)].map((_, i) => (
                <Star24Filled key={i} className="w-3.5 h-3.5" />
              ))}
            </div>
            <span className="text-[13px] font-medium text-[#555555]">1200+ Reviews</span>
          </div>

          <h1 className="text-[38px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
            {product.headline}
          </h1>

          <p className="mt-5 text-[15px] sm:text-[17px] text-[#555555] max-w-[600px] mx-auto leading-[1.5]">
            {product.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#111111] group"
            >
              <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                <ChevronRight24Filled className="w-4 h-4" />
              </span>
              <span>Try for free</span>
            </Link>

            <Link
              href="/hp1/contact"
              className="px-6 py-3 rounded-full bg-[#F1EFEA] text-[#111111] text-[14px] font-medium hover:bg-[#E7E4DD] transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>

        {/* Cloud-Framed Product UI Screenshot */}
        <div className="mt-14 relative rounded-[28px] overflow-hidden pt-8 sm:pt-14 px-5 sm:px-14 pb-0">
          <img
            src="/hp1-mirror/assets/images/rc75NSt7J17IDJDdESD4BWY5U.jpg"
            alt=""
            aria-hidden="true"
            style={{ filter: product.bgFilter }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover"
          />
          <div className="relative z-10 rounded-t-[18px] sm:rounded-t-[22px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.14)] bg-white">
            <img src={product.heroImage} alt={product.name} className="w-full h-auto block" />
          </div>
        </div>
      </section>

      {/* 6-Card Bento Grid */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[32px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] text-center max-w-[660px] mx-auto mb-12">
          {product.bentoTitle}
        </h2>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {product.bentoCards.map((card) => (
              <div
                key={card.title}
                className="rounded-[22px] bg-[#FAF9F6] p-7 min-h-[240px] flex flex-col justify-between"
              >
                <div className="w-12 h-12 rounded-full bg-[#EFECE6] flex items-center justify-center overflow-hidden p-1.5">
                  <img src={card.badge} alt="" aria-hidden="true" className="w-full h-full object-contain" />
                </div>
                <div className="mt-10">
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#111111]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.5] text-[#555555]">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Alternating Feature Cards */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[32px] sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111] max-w-[660px] mb-12">
          {product.detailsTitle}
        </h2>

        <div className="space-y-6">
          {product.details.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-[28px] bg-[#F4F2ED] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.02em] text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.55] text-[#555555]">
                  {item.description}
                </p>
              </div>
              <div className={`lg:col-span-7 rounded-[20px] overflow-hidden bg-white ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <img src={item.image} alt={item.title} className="w-full h-auto block object-cover" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Quote Highlight */}
      <section className="max-w-[1000px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="rounded-[28px] bg-[#FAF9F6] border border-black/[0.06] p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4">
            <img
              src={product.quote.avatar}
              alt={product.quote.author}
              className="w-full max-w-[240px] aspect-square rounded-[22px] object-cover mx-auto"
            />
          </div>
          <div className="md:col-span-8">
            <p className="text-[20px] sm:text-[24px] font-medium leading-[1.4] text-[#111111]">
              “{product.quote.text}”
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[15px] font-semibold text-[#111111]">{product.quote.author}</div>
                <div className="text-[13px] text-[#777777]">{product.quote.role}</div>
              </div>
              <Link
                href="/hp1/case-studies"
                className="px-5 py-2.5 rounded-full bg-[#EFECE6] text-[#111111] text-[13px] font-medium hover:bg-[#E5E1D8] transition-colors"
              >
                View story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Keep Exploring Other Features */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[30px] sm:text-[40px] font-medium tracking-[-0.03em] text-[#111111] mb-8">
          Keep exploring other features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {otherProducts.map((other) => (
            <Link
              key={other.slug}
              href={`/hp1/product/${other.slug}`}
              className="group rounded-[24px] bg-[#FAF9F6] border border-black/[0.05] p-7 flex flex-col justify-between hover:bg-[#F4F2ED] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[22px] font-medium text-[#111111]">{other.name}</span>
                  <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight24Filled className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-[14px] leading-[1.55] text-[#555555]">{other.subtitle}</p>
              </div>
            </Link>
          ))}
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
            Streamline your studio
          </h2>
          <p className="relative z-10 mt-4 text-[15px] sm:text-[16px] text-[#555555]">
            Start using AirBook today and give your clients a calmer experience.
          </p>

          <div className="relative z-10 mt-8 flex justify-center">
            <Link
              href="/onboarding"
              className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#111111] group"
            >
              <span className="w-8 h-8 rounded-full bg-[#111111] text-white flex items-center justify-center transition-transform duration-150 group-hover:scale-105">
                <ChevronRight24Filled className="w-4 h-4" />
              </span>
              <span>Let&apos;s get started</span>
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

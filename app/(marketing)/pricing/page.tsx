'use client';

import EarlyAccessLink from '@/app/(marketing)/EarlyAccessLink';
import FooterChangelogLink from '@/app/(marketing)/FooterChangelogLink';
import FooterSocialLinks from '@/app/(marketing)/FooterSocialLinks';

import { SHOW_SOCIAL_PROOF } from '../social-proof';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { AIRBOOK_PLAN_DEFINITIONS, getPlanPricing } from '@/lib/plans';
import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import lottie from 'lottie-web';
import SunbeamHeader from '../SunbeamHeader';
import {
  ArrowRight24Filled,
  Star24Filled,
  Checkmark24Filled,
  Dismiss24Regular,
  Add24Regular,
} from '@fluentui/react-icons';

const urbanist = Urbanist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const NAV_LINKS = [
  { label: 'Product', href: '/#product' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const PLAN_FEATURES = [
  'Basic workflow automation',
  'Email support',
  'Team workspaces',
  'Analytics dashboard',
  'Advanced automation',
  'Priority email',
  '24/7 chat support',
  'API access',
  'Custom integrations',
];

const PLANS = [
  {
    id: 'solo' as const,
    name: 'Solo Pro',
    tagline: 'Built for independent pros',
    includedCount: 4,
    summary: 'Everything an independent stylist, barber, or specialist needs to get booked.',
    featured: false,
  },
  {
    id: 'team' as const,
    name: 'Team & Boutique',
    tagline: 'For growing salons & studios',
    includedCount: 7,
    summary: 'Sync up to 10 specialists, walk-in kiosks, deposits, and retail inventory.',
    featured: true,
  },
  {
    id: 'scale' as const,
    name: 'Scale',
    tagline: 'For multi-location teams',
    includedCount: 9,
    summary: 'White-label custom domains, Stripe Terminal readers, and priority support.',
    featured: false,
  },
];

const OUTCOME_STATS = [
  {
    metric: '83.7%',
    description: 'Automated SMS reminders and online booking save hours at the front desk every week.',
    image: '/hp1-mirror/assets/images/0kcgphZEH5d6ql1MMq43eGbK4.png',
  },
  {
    metric: '0% Fee',
    description: 'No client marketplace commissions—keep 100% of every new and repeat booking.',
    image: '/hp1-mirror/assets/images/aWvHiR4bQyrLg4YRyDbPGLD7HM.png',
  },
  {
    metric: '95%',
    description: 'Clients love passwordless booking, instant Apple Pay checkout, and calm check-ins.',
    image: '/hp1-mirror/assets/images/boiz845d0ATHjdXYG9EvAwt31kM.png',
  },
];

const COMPARE_ROWS: {
  feature: string;
  starter: string | boolean;
  professional: string | boolean;
  enterprise: string | boolean;
}[] = [
  { feature: 'Best for', starter: 'Independent pros', professional: 'Growing studios', enterprise: 'Multi-location' },
  { feature: 'Online booking', starter: 'Unlimited', professional: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'Staff & chair splits', starter: '1 specialist', professional: 'Up to 10 staff', enterprise: 'Unlimited' },
  { feature: 'Walk-In Kiosk & POS', starter: false, professional: true, enterprise: true },
  { feature: 'Support', starter: 'Email', professional: 'Priority Email', enterprise: '24/7 Concierge' },
  { feature: 'White-label domain', starter: false, professional: false, enterprise: true },
  { feature: 'Stripe Terminal', starter: false, professional: false, enterprise: true },
];

const FAQS = [
  {
    code: 'Q1',
    question: 'What is AirBook and how can it help my studio?',
    answer:
      'AirBook brings 24/7 online booking, client profiles & formula notes, walk-in kiosk check-in, and fast checkout together in one calm workspace.',
  },
  {
    code: 'Q2',
    question: 'Can I try AirBook before choosing a paid plan?',
    answer:
      'Yes — you can start using AirBook free, set up your services and booking link, and test the calendar before upgrading to a paid plan.',
  },
  {
    code: 'Q3',
    question: 'What’s included in each pricing plan?',
    answerKey: 'pricingPaidPlanSummary' as const,
  },
  {
    code: 'Q4',
    question: 'Does AirBook charge marketplace commissions on bookings?',
    answer:
      'Never. Unlike marketplace directories that take a cut of new clients, AirBook charges 0% client commission—your storefront and client list are 100% yours.',
  },
  {
    code: 'Q5',
    question: 'How secure is my business and client data with AirBook?',
    answer:
      'Your data is protected with enterprise-grade encryption, passwordless WebAuthn Passkeys, and PCI-compliant Stripe Connect processing.',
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

export default function Hp1PricingPage() {
  const { t, language } = useTranslation();
  const currency = new Intl.NumberFormat(language, { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 });
  const compareRows = [
    ...COMPARE_ROWS,
    {
      feature: t('pricingMonthlySmsCredits'),
      starter: AIRBOOK_PLAN_DEFINITIONS.solo.limits.smsCreditsPerMonth.toLocaleString(language),
      professional: AIRBOOK_PLAN_DEFINITIONS.team.limits.smsCreditsPerMonth.toLocaleString(language),
      enterprise: AIRBOOK_PLAN_DEFINITIONS.scale.limits.smsCreditsPerMonth.toLocaleString(language),
    },
    { feature: t('pricingGuarantee1'), starter: true, professional: true, enterprise: true },
  ];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isYearly, setIsYearly] = useState(true);
  const [mobileCompareTab, setMobileCompareTab] = useState<'starter' | 'professional' | 'enterprise'>('starter');
  const [openFaq, setOpenFaq] = useState<string | null>('Q1');

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/pricing" />

      {/* Pricing Hero */}
      <section className="relative max-w-[1200px] mx-auto pt-14 sm:pt-20 pb-12 sm:pb-16 px-5 sm:px-8 text-center">
        {/* Right Blue Semicircle Mascot */}
        <motion.img
          src="/hp1-mirror/assets/images/jttPcdEAQLw71fWyyBQRpbEirQ.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none select-none absolute top-16 right-[6%] lg:right-[10%] w-20 lg:w-24 h-auto object-contain"
        />

        <div className="relative z-10 max-w-[740px] mx-auto">
          {SHOW_SOCIAL_PROOF && (
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="flex items-center gap-0.5 text-[#111111]">
              {[...Array(5)].map((_, i) => (
                <Star24Filled key={i} className="w-3.5 h-3.5" />
              ))}
            </div>
            <span className="text-[13px] font-medium text-[#555555]">1200+ Reviews</span>
          </div>
          )}

          <h1 className="text-[40px] sm:text-[62px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
            Simple, transparent pricing
            <br />
            that grows with you
          </h1>

          <p className="mt-5 text-[15px] sm:text-[17px] text-[#555555]">
            Pick a plan that fits you—simple, clear, and no surprises.
          </p>
        </div>
      </section>

      {/* Billing Switch + 3 Pricing Cards */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="mb-8 text-center text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl">
          {t('pricingBeautyTrack')}
        </h2>
        <p className="mb-8 text-center text-sm text-[#555555]">{t('pricingTrialCardRequired')}</p>
        {/* Monthly / Yearly Toggle */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => setIsYearly(false)}
            className={`text-[14px] font-medium transition-colors cursor-pointer ${
              !isYearly ? 'text-[#111111]' : 'text-[#888888]'
            }`}
          >
            Monthly
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={isYearly}
            aria-label="Toggle yearly billing"
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
              isYearly ? 'bg-[#111111]' : 'bg-[#E5E2DC]'
            }`}
          >
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
              className={`block w-5 h-5 rounded-full bg-white shadow-xs ${
                isYearly ? 'ml-auto' : 'ml-0'
              }`}
            />
          </button>

          <div className="relative inline-flex items-center">
            <button
              type="button"
              onClick={() => setIsYearly(true)}
              className={`text-[14px] font-medium transition-colors cursor-pointer ${
                isYearly ? 'text-[#111111]' : 'text-[#888888]'
              }`}
            >
              Yearly
            </button>

            <span className="absolute -top-4 -right-9 px-2 py-0.5 rounded-full bg-[#DBFC74] text-[#111111] text-[10px] font-semibold leading-tight">
              -20%
            </span>
          </div>
        </div>

        {/* 3 Pricing Cards inside #F4F2ED Tray */}
        <div className="bg-[#F4F2ED] rounded-[28px] p-2">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            {PLANS.map((plan) => {
              const rates = getPlanPricing(plan.id, 'USD');
              const price = currency.format(isYearly ? rates.yearly : rates.monthly);
              return (
                <div
                  key={plan.id}
                  className="rounded-[22px] bg-[#FFFFFF] border border-[#F8F6F4] p-7 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[20px] font-medium text-[#111111]">{plan.name}</div>

                    <div className="my-5 border-t border-[#EFECE8]" />

                    <div className="text-[13px] text-[#777777] mb-3">{plan.tagline}</div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[36px] sm:text-[42px] font-medium tracking-[-0.03em] text-[#111111]">
                        {price}
                      </span>
                      <span className="text-[14px] text-[#777777]">/month</span>
                    </div>
                    {isYearly && <p className="mt-2 text-sm text-[#555555]">{t('pricingAnnualCharge', { total: currency.format(rates.yearly * 12) })}</p>}

                    <ul className="mt-7 space-y-3">
                      {PLAN_FEATURES.map((feat, idx) => {
                        const included = idx < plan.includedCount;
                        return (
                          <li
                            key={feat}
                            className={`flex items-center gap-3 text-[13.5px] ${
                              included ? 'text-[#333333]' : 'text-[#B8B5AE]'
                            }`}
                          >
                            {included ? (
                              <span className="w-4 h-4 rounded-full bg-[#DBFC74] flex items-center justify-center flex-shrink-0">
                                <Checkmark24Filled className="w-2.5 h-2.5 text-[#111111]" />
                              </span>
                            ) : (
                              <span className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                            )}
                            <span>{feat}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <p className="text-[13px] text-[#555555] leading-[1.45] mb-5">
                      {plan.summary}
                    </p>
                    <Link
                      href={`/onboarding?plan=${plan.id}&cycle=${isYearly ? 'yearly' : 'monthly'}`}
                      className={`w-full inline-flex items-center justify-center !h-11 !rounded-full text-[14px] font-bold ${
                        plan.featured ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      {t('pricingChoosePlan')}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="medspa" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="flex flex-col items-start gap-6 rounded-[28px] border border-black/[0.06] bg-[#F4F2ED] p-7 sm:rounded-[32px] sm:p-10 md:flex-row md:items-center md:justify-between">
          <div className="max-w-[590px]">
            <span className="inline-flex rounded-full bg-[#DBFC74] px-3 py-1 text-xs font-semibold text-[#111111]">
              {t('pricingMedspaEarlyAccess')}
            </span>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#111111] sm:text-4xl">
              {t('pricingMedspaTrack')}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#555555]">{t('pricingMedspaDescription')}</p>
          </div>
          <Link href="/founding/form?interest=medspa" className="btn-primary inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold">
            {t('requestEarlyAccess')}
            <ArrowRight24Filled className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Customer Outcome Stats */}
      {SHOW_SOCIAL_PROOF && (
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <h2 className="text-[32px] sm:text-[44px] font-medium tracking-[-0.03em] leading-[1.12] text-[#111111] max-w-[780px] mb-10 sm:mb-12">
          Studios are delighted to choose AirBook.{' '}
          <span className="text-[#999999]">
            Here’s what keeps them coming back again and again
          </span>
        </h2>

        <div className="bg-[#F4F2ED] rounded-[28px] p-2.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {OUTCOME_STATS.map((item) => (
              <div
                key={item.metric}
                className="rounded-[22px] bg-[#FAF9F6] p-7 flex flex-col justify-between min-h-[340px]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[38px] sm:text-[44px] font-medium tracking-[-0.03em] text-[#111111]">
                    {item.metric}
                  </span>
                  <img
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover flex-shrink-0"
                  />
                </div>

                <div className="mt-12">
                  <p className="text-[15px] leading-[1.5] text-[#555555] mb-5">
                    {item.description}
                  </p>
                  <Link
                    href="/#cases"
                    className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#EFECE6] text-[#111111] text-[13px] font-medium hover:bg-[#E5E1D8] transition-colors"
                  >
                    See story
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Compare Table */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <div className="text-center max-w-[600px] mx-auto mb-10 sm:mb-14">
          <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Find the perfect plan for your business
          </h2>
          <p className="mt-3 text-[15px] text-[#555555]">
            Compare plans and pick the one that fits your team best.
          </p>
        </div>

        {/* Mobile Plan Switcher */}
        <div className="flex md:hidden items-center justify-center gap-2 mb-5">
          {(['starter', 'professional', 'enterprise'] as const).map((tier) => (
            <button
              key={tier}
              type="button"
              onClick={() => setMobileCompareTab(tier)}
              className={`px-4 py-2 rounded-full text-[13px] font-medium capitalize transition-colors ${
                mobileCompareTab === tier
                  ? 'bg-[#111111] text-white'
                  : 'bg-[#F4F2ED] text-[#555555]'
              }`}
            >
              {tier === 'professional' ? 'Pro' : tier}
            </button>
          ))}
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden md:block rounded-[24px] border border-[#EFECE8] overflow-hidden bg-white">
          <div className="grid grid-cols-4 border-b border-[#EFECE8]">
            <div className="p-6 bg-[#FAFAF8] text-[14px] font-medium text-[#52525B] flex items-end">
              Features
            </div>
            {PLANS.map((plan) => (
              <div key={plan.id} className="p-6 border-l border-[#EFECE8]">
                <div className="text-[14px] font-medium text-[#52525B]">{plan.name}</div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="text-[28px] font-medium tracking-[-0.02em] text-[#111111]">
                    {currency.format(getPlanPricing(plan.id, 'USD')[isYearly ? 'yearly' : 'monthly'])}
                  </span>
                  <span className="text-[13px] text-[#777777]">/month</span>
                </div>
              </div>
            ))}
          </div>

          {compareRows.map((row) => (
            <div key={row.feature} className="grid grid-cols-4 border-b last:border-b-0 border-[#EFECE8]">
              <div className="p-5 bg-[#FAFAF8] text-[14px] font-medium text-[#52525B]">
                {row.feature}
              </div>
              {(['starter', 'professional', 'enterprise'] as const).map((col) => {
                const val = row[col];
                return (
                  <div
                    key={col}
                    className="p-5 border-l border-[#EFECE8] text-[14px] text-[#111111] flex items-center"
                  >
                    {typeof val === 'boolean' ? (
                      val ? (
                        <Checkmark24Filled className="w-4 h-4 text-[#111111]" />
                      ) : (
                        <Dismiss24Regular className="w-4 h-4 text-[#C5C2BC]" />
                      )
                    ) : (
                      <span>{val}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Mobile Comparison Card */}
        <div className="md:hidden rounded-[22px] border border-[#EFECE8] overflow-hidden bg-white">
          {compareRows.map((row) => {
            const val = row[mobileCompareTab];
            return (
              <div
                key={row.feature}
                className="flex items-center justify-between p-4 border-b last:border-b-0 border-[#EFECE8]"
              >
                <span className="text-[13px] font-medium text-[#52525B]">{row.feature}</span>
                <span className="text-[13px] font-medium text-[#111111]">
                  {typeof val === 'boolean' ? (val ? 'Included' : '—') : val}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative max-w-[820px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        <motion.img
          src="/hp1-mirror/assets/images/8hi3VheW8JtKsPQ8wyqzcMs4M.png"
          alt=""
          aria-hidden="true"
          animate={{ y: [0, -5, 0], rotate: [3, 6, 3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none select-none absolute -top-6 -right-24 w-24 h-auto object-contain"
        />

        <div className="text-center mb-12">
          <h2 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
            Got Questions?{' '}
            <span className="text-[#999999]">We’ve Got Answers!</span>
          </h2>
          <p className="mt-4 text-[15px] text-[#555555] max-w-[540px] mx-auto">
            Everything you need to know about AirBook, your booking flow, and plans — simple, clear, and friendly.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.code;
            return (
              <div
                key={faq.code}
                className="rounded-[20px] bg-[#FAF9F6] border border-[#EFECE8] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : faq.code)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[13px] font-semibold text-[#999999] flex-shrink-0">
                      {faq.code}
                    </span>
                    <span className="text-[15px] sm:text-[16px] font-medium text-[#111111]">
                      {faq.question}
                    </span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.18 }}
                    className="w-7 h-7 rounded-full bg-white border border-black/[0.06] flex items-center justify-center flex-shrink-0 text-[#111111]"
                  >
                    <Add24Regular className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pl-14 text-[14px] leading-[1.6] text-[#555555]">
                      {faq.answerKey ? t(faq.answerKey) : faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer CTA + Footer Card */}
      <footer id="contact" className="relative w-full pt-8 pb-12 px-5 sm:px-8 overflow-hidden">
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
            <EarlyAccessLink className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-[14px] font-bold" />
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
                <Link href="/" className="text-[20px] font-bold tracking-[-0.03em] text-[#111111] w-fit">
                  AirBook
                </Link>

                <FooterSocialLinks />

                <p className="text-[12px] text-[#777777]">
                  © 2026 AirBook. Built for salons, spas, barbershops &amp; independent pros.
                </p>
              </div>

              <div className="md:col-span-6 grid grid-cols-3 gap-6 text-[13px]">
                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Products</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    <li><Link href="/#product" className="hover:opacity-70 transition-opacity">CRM</Link></li>
                    <li><Link href="/#product" className="hover:opacity-70 transition-opacity">Invoicing</Link></li>
                    <li><Link href="/#product" className="hover:opacity-70 transition-opacity">Scheduling</Link></li>
                    <li><Link href="/#product" className="hover:opacity-70 transition-opacity">Proposals</Link></li>
                    <li><Link href="/#product" className="hover:opacity-70 transition-opacity">Tasks</Link></li>
                  </ul>
                </div>

                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Company</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    {SHOW_SOCIAL_PROOF && <li><Link href="/#cases" className="hover:opacity-70 transition-opacity">Case Studies</Link></li>}
                    <li><Link href="/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link></li>
                    <li><Link href="/blog" className="hover:opacity-70 transition-opacity">Blog</Link></li>
                    <li><a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a></li>
                  </ul>
                </div>

                <div>
                  <div className="text-[#888888] font-medium mb-3.5">Resources</div>
                  <ul className="space-y-2.5 text-[#111111]">
                    <li><Link href="/terms" className="hover:opacity-70 transition-opacity">Terms of services</Link></li>
                    <li><Link href="/privacy" className="hover:opacity-70 transition-opacity">Privacy policy</Link></li>
                    <li><Link href="/data-protection" className="hover:opacity-70 transition-opacity">Data Protection</Link></li>
                    <li><Link href="/help" className="hover:opacity-70 transition-opacity">Help Center</Link></li>
                    <li><FooterChangelogLink /></li>
                    <li><Link href="/founding" className="hover:opacity-70 transition-opacity">Founding Program</Link></li>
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

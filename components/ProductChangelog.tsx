'use client';

import React from 'react';
import { RELEASES } from '@/lib/product-releases';
import Link from 'next/link';
import { motion } from 'framer-motion';
import LegalMarketingLayout from '@/app/(marketing)/LegalMarketingLayout';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { Icon } from '@/components/primitives/Icon';
import {
  ArrowRight24Filled,
  Calendar24Regular,
  Payment24Regular,
  Tag24Regular,
  Sparkle24Regular,
  ShieldCheckmark24Regular,
  CheckmarkCircle24Regular,
} from '@fluentui/react-icons';

const highlightIcons = {
  calendar: Calendar24Regular,
  payment: Payment24Regular,
  sparkle: Sparkle24Regular,
  tag: Tag24Regular,
  shield: ShieldCheckmark24Regular,
  check: CheckmarkCircle24Regular,
};

export default function ProductChangelog() {
  const { t, language } = useTranslation();

  const releases = (
    <div className="space-y-12">
        {/* Header Title */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2BB5FF]/10 text-[#2BB5FF] text-xs font-extrabold">
            <Icon regular={Sparkle24Regular} size="sm" />
            <span>Product Updates</span>
          </div>
          <h1 className="text-[40px] font-medium leading-[1.06] tracking-[-0.03em] sm:text-[58px]">
            What's new in AirBook
          </h1>
          <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
            Follow our latest updates, improvements, and releases as we build the most delightful booking platform.
          </p>
        </div>

        {/* Releases Timeline */}
        <div className="space-y-12">
          {RELEASES.map((rel, idx) => (
            <motion.article
              key={rel.version}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="rounded-[28px] border border-[#EBE8E0] bg-white p-6 text-left sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EBE8E0] pb-5">
                <div className="flex items-center gap-3">
                  <span className="text-base font-semibold tracking-tight">{rel.version}</span>
                  <span className="rounded-full bg-[#E2FBAB] px-3 py-1 text-xs font-semibold text-[#252B19]">
                    {rel.badge}
                  </span>
                </div>
                <span className="text-sm font-medium text-[#555555]">{rel.publishedAt
                  ? new Intl.DateTimeFormat(language, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(rel.publishedAt))
                  : rel.date}</span>
              </div>

              <div className="mt-7 space-y-3">
                <h2 className="max-w-3xl text-[26px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[36px]">
                  {rel.title}
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-[#555555]">
                  {rel.description}
                </p>
              </div>

              <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
                {rel.highlights.map((h, hIdx) => {
                  const HighlightIcon = highlightIcons[h.icon];
                  return (
                    <div
                      key={hIdx}
                      className="flex items-start gap-3 border-t border-[#EBE8E0] py-4"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[#F1EFEA] text-[#222222]">
                        <Icon regular={HighlightIcon} size="sm" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-base font-semibold leading-snug">{h.title}</h3>
                        <p className="text-sm leading-relaxed text-[#555555]">{h.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="space-y-4 rounded-[28px] border border-[#EBE8E0] bg-[#F7F6F3] p-8 text-center">
          <h3 className="text-2xl font-medium tracking-tight">
            Experience the latest version of AirBook
          </h3>
          <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
            Get your link live in less than 5 minutes. Free to start, no credit card required.
          </p>
          <div className="pt-2">
            <Link href="/founding" className="btn-primary !rounded-full !h-11 !px-6 inline-flex items-center gap-2 text-sm font-bold">
              <span>{t('applyForFoundingProgram')}</span>
              <Icon filled={ArrowRight24Filled} active size="sm" />
            </Link>
          </div>
        </div>
    </div>
  );

  return <LegalMarketingLayout><div className="mx-auto max-w-4xl">{releases}</div></LegalMarketingLayout>;
}

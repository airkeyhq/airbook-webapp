'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Urbanist } from 'next/font/google';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import lottie from 'lottie-web';
import SunbeamHeader from '../../SunbeamHeader';
import {
  ArrowRight24Filled,
  ChevronLeft24Regular,
  Checkmark24Filled,
  Link24Regular,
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

type ArticleSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  closing?: string;
};

type ArticleData = {
  slug: string;
  category: string;
  tag: string;
  title: string;
  excerpt: string;
  author: string;
  avatar: string;
  date: string;
  cover: string;
  intro: string[];
  sections: ArticleSection[];
};

const ARTICLES: Record<string, ArticleData> = {
  'get-paid-without-the-stress': {
    slug: 'get-paid-without-the-stress',
    category: 'System',
    tag: 'Work',
    title: 'Get Paid Without the Stress',
    excerpt:
      'Easily link your clients and payment methods to ensure that receiving payments is straightforward, reliable, and hassle-free.',
    author: 'Oliver Blackthorne',
    avatar: '/hp1-mirror/assets/images/MCDIJY7ZTnYXjlPQp4mVH9tAas.jpg',
    date: 'Mar 10, 2026',
    cover: '/hp1-mirror/assets/images/1ADVoxZyqTAOmOuntpbW3v4xcE.jpg',
    intro: [
      'Getting paid should be the easiest part of running a business — but for many teams, it’s anything but. Chasing invoices, tracking payments, and managing multiple tools can quickly turn into a daily headache.',
      'It doesn’t have to be this way.',
    ],
    sections: [
      {
        id: 'why-getting-paid-feels-so-hard',
        heading: 'Why Getting Paid Feels So Hard',
        paragraphs: [
          'Late payments, manual processes, and disconnected systems slow everything down. You send an invoice, wait days (or weeks), follow up, and repeat the cycle. Not only does this affect your cash flow — it drains your time and energy.',
          'And the more your business grows, the worse it gets.',
        ],
      },
      {
        id: 'automate-the-chaos',
        heading: 'Automate the Chaos',
        paragraphs: [
          'Modern businesses are moving toward automation — not just to save time, but to eliminate friction entirely.',
          'With the right system in place, you can:',
        ],
        bullets: [
          'Send invoices instantly',
          'Automate payment reminders',
          'Accept payments from anywhere',
          'Track everything in real time',
        ],
        closing: 'No more spreadsheets. No more chasing clients.',
      },
      {
        id: 'focus-on-what-matters',
        heading: 'Focus on What Matters',
        paragraphs: [
          'When payments run smoothly in the background, your team can focus on what actually drives growth — building relationships, closing deals, and delivering value.',
          'Automation doesn’t just improve efficiency — it gives you peace of mind.',
        ],
      },
      {
        id: 'better-payment-experience',
        heading: 'A Better Payment Experience for Everyone',
        paragraphs: [
          'Your clients benefit too. Clear invoices, simple payment options, and timely reminders make it easier for them to pay — which means you get paid faster.',
          'It’s a win-win.',
        ],
      },
      {
        id: 'take-control-of-cash-flow',
        heading: 'Take Control of Your Cash Flow',
        paragraphs: [
          'Predictable income changes everything. When you know when payments are coming in, you can plan, invest, and grow with confidence.',
          'No stress. No guesswork.',
        ],
      },
      {
        id: 'start-getting-paid-smart-way',
        heading: 'Start Getting Paid — the Smart Way',
        paragraphs: [
          'The future of payments is simple: automated, seamless, and reliable.',
          'Stop chasing payments — and start getting paid the way you should have from the beginning.',
        ],
      },
    ],
  },
  'how-to-run-your-service-business-without-burning-out': {
    slug: 'how-to-run-your-service-business-without-burning-out',
    category: 'Clients',
    tag: 'Clients',
    title: 'How to Run Your Service Business Without Burning Out',
    excerpt:
      'Running a service business often feels heavier than it should. You’re juggling clients, deadlines, invoices, follow-ups — and somewhere in between, you’re supposed to actually do the work you enjoy.',
    author: 'Sophia Kensington',
    avatar: '/hp1-mirror/assets/images/cRQzPmaLoxaIFYhxqRlxsm4unyA.jpg',
    date: 'Mar 27, 2026',
    cover: '/hp1-mirror/assets/images/Hg8DbAeGzn8epWqTpasYKoQcCk0.jpg',
    intro: [
      'Running a service business often feels heavier than it should. You’re juggling clients, deadlines, invoices, follow-ups — and somewhere in between, you’re supposed to actually do the work you enjoy.',
      'Burnout rarely comes from the craft itself. It comes from the invisible administrative weight around it.',
    ],
    sections: [
      {
        id: 'spot-the-hidden-friction',
        heading: 'Spot the Hidden Friction',
        paragraphs: [
          'When client notes live in email, schedules sit in one app, and billing happens in another, your brain becomes the glue holding everything together.',
        ],
      },
      {
        id: 'build-repeatable-rhythms',
        heading: 'Build Repeatable Rhythms',
        paragraphs: [
          'Standardize how every client enters your studio—from intake and scheduling to automatic follow-ups and deposits.',
        ],
        bullets: [
          'Automated booking confirmations',
          'Centralized client preferences',
          'Upfront deposits & clear policies',
        ],
      },
      {
        id: 'protect-your-deep-work',
        heading: 'Protect Your Deep Work',
        paragraphs: [
          'When your daily workflow runs calmly in one place, you finish the week with energy left for your clients and yourself.',
        ],
      },
    ],
  },
  'how-to-spend-less-time-on-admin': {
    slug: 'how-to-spend-less-time-on-admin',
    category: 'Payments',
    tag: 'Payments',
    title: 'How to Spend Less Time on Admin',
    excerpt:
      'Admin work quietly eats up your day. Learn how to reduce repetitive tasks, automate what matters, and free up time for actual client work.',
    author: 'Lucas Whitmore',
    avatar: '/hp1-mirror/assets/images/S4CQYaxSM9pMWAf3D9q3Urwnljc.jpg',
    date: 'Feb 10, 2026',
    cover: '/hp1-mirror/assets/images/aVCOlwbzrOifDdM8mDVe7hYyA0.jpg',
    intro: [
      'Admin work quietly eats up your day. Five minutes here to send a reminder, ten minutes there to reconcile an invoice—by Friday, hours are gone.',
    ],
    sections: [
      {
        id: 'audit-repetitive-tasks',
        heading: 'Audit Your Repetitive Tasks',
        paragraphs: [
          'Write down every manual message or check-in you send more than three times a week. Those are your highest-leverage automation wins.',
        ],
      },
      {
        id: 'automate-client-touchpoints',
        heading: 'Automate Client Touchpoints',
        paragraphs: [
          'Let your workspace handle confirmations, reminders, and receipts automatically while keeping every message warm and personal.',
        ],
      },
    ],
  },
  'the-5-systems-every-service-business-needs': {
    slug: 'the-5-systems-every-service-business-needs',
    category: 'Work',
    tag: 'Clients',
    title: 'The 5 Systems Every Service Business Needs',
    excerpt:
      'You don’t need dozens of tools to stay organized. Here are the five essential systems that keep your business running smoothly — and what to ignore.',
    author: 'Mira Lark',
    avatar: '/hp1-mirror/assets/images/W7ZQ2o3V9tacgHQoqZcPXGoo38.jpg',
    date: 'Jan 31, 2026',
    cover: '/hp1-mirror/assets/images/CxPxMcrIL0Bwfps3ADjLyLGPaI.jpg',
    intro: [
      'You don’t need dozens of tools to stay organized. In fact, stacking too many apps creates more work than it solves.',
    ],
    sections: [
      {
        id: 'the-five-pillars',
        heading: 'The Five Core Pillars',
        paragraphs: [
          'Every calm, profitable service studio relies on five connected systems:',
        ],
        bullets: [
          'Client CRM & history',
          'Smart scheduling & reminders',
          'Clear proposals & packages',
          'Fast invoicing & deposits',
          'Daily team task checklists',
        ],
      },
    ],
  },
  'why-your-workflow-feels-messy': {
    slug: 'why-your-workflow-feels-messy',
    category: 'Growth',
    tag: 'Growth',
    title: 'Why Your Workflow Feels Messy',
    excerpt:
      'If everything feels scattered, there’s a reason. Discover what’s actually causing the chaos — and how to bring everything into one clear, connected system.',
    author: 'Ethan Caldwell',
    avatar: '/hp1-mirror/assets/images/avKcE9OL4ycZtq1JYIwoRdp8M3U.jpg',
    date: 'Jan 19, 2026',
    cover: '/hp1-mirror/assets/images/PXb2VxCtk68nFE8poH4PF6BJCc.jpg',
    intro: [
      'If everything feels scattered, there’s a reason. Most studios outgrow spreadsheets long before they replace them.',
    ],
    sections: [
      {
        id: 'bring-everything-together',
        heading: 'Bring Everything Into One Clear System',
        paragraphs: [
          'Connecting scheduling, client notes, and payments in one place removes the mental clutter and lets your whole team move in sync.',
        ],
      },
    ],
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

export default function Hp1BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || 'get-paid-without-the-stress';
  const article = ARTICLES[slug] || ARTICLES['get-paid-without-the-stress'];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const related = Object.values(ARTICLES)
    .filter((a) => a.slug !== article.slug)
    .slice(0, 2);

  const handleCopyLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1/blog" />

      {/* Main Article Container */}
      <main className="max-w-[1160px] mx-auto pt-10 sm:pt-14 pb-20 px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky TOC Sidebar ("On this page") */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24">
            <div className="text-[15px] font-medium text-[#111111] mb-4">On this page</div>
            <nav className="space-y-2.5">
              {article.sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block text-[13px] leading-[1.45] text-[#666666] hover:text-[#111111] transition-colors"
                >
                  {sec.heading}
                </a>
              ))}
            </nav>
          </aside>

          {/* Right Article Content */}
          <article className="lg:col-span-9">
            {/* Top Navigation & Share Row */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <Link
                href="/hp1/blog"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#555555] hover:text-[#111111] transition-colors"
              >
                <ChevronLeft24Regular className="w-4 h-4" />
                <span>Blog</span>
              </Link>

              <div className="flex items-center gap-2">
                <a
                  href="#share-fb"
                  aria-label="Share on Facebook"
                  className="w-9 h-9 rounded-[10px] bg-[#F3F2EE] text-[#444444] hover:bg-[#EAE7E1] flex items-center justify-center text-[13px] font-bold transition-colors"
                >
                  f
                </a>
                <a
                  href="#share-x"
                  aria-label="Share on X"
                  className="w-9 h-9 rounded-[10px] bg-[#F3F2EE] text-[#444444] hover:bg-[#EAE7E1] flex items-center justify-center text-[13px] font-semibold transition-colors"
                >
                  𝕏
                </a>
                <a
                  href="#share-linkedin"
                  aria-label="Share on LinkedIn"
                  className="w-9 h-9 rounded-[10px] bg-[#F3F2EE] text-[#444444] hover:bg-[#EAE7E1] flex items-center justify-center text-[13px] font-bold transition-colors"
                >
                  in
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  aria-label="Copy link"
                  className="w-9 h-9 rounded-[10px] bg-[#F3F2EE] text-[#444444] hover:bg-[#EAE7E1] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Checkmark24Filled className="w-4 h-4 text-[#111111]" />
                  ) : (
                    <Link24Regular className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Article Title */}
            <h1 className="text-[34px] sm:text-[48px] font-medium tracking-[-0.03em] leading-[1.1] text-[#111111]">
              {article.title}
            </h1>

            {/* Cover Image */}
            <div className="mt-7 rounded-[24px] overflow-hidden bg-[#F4F2ED]">
              <img
                src={article.cover}
                alt={article.title}
                className="w-full h-auto max-h-[460px] object-cover block"
              />
            </div>

            {/* Tags & Author Metadata */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[13px]">
                <span className="text-[#777777]">Tags:</span>
                <span className="px-3 py-0.5 rounded-full bg-[#F3F2EE] text-[#111111] font-medium">
                  {article.tag}
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-[13px]">
                <img
                  src={article.avatar}
                  alt={article.author}
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span className="font-medium text-[#111111]">{article.author}</span>
                <span className="text-[#888888]">Last updated: {article.date}</span>
              </div>
            </div>

            {/* Rich Text Body */}
            <div className="mt-10 space-y-9 text-[15px] sm:text-[16px] leading-[1.65] text-[#444444]">
              <div className="space-y-4">
                {article.intro.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {article.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
                  <h2 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] leading-[1.2] text-[#111111]">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-2 text-[#444444]">
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.closing && <p>{sec.closing}</p>}
                </section>
              ))}
            </div>

            {/* Read more like this */}
            <div className="mt-20 pt-12 border-t border-black/[0.06]">
              <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] text-[#111111] mb-8">
                Read more like this
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {related.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/hp1/blog/${post.slug}`}
                    className="group rounded-[24px] bg-[#FAF9F6] border border-black/[0.05] overflow-hidden flex flex-col justify-between p-3"
                  >
                    <div>
                      <div className="rounded-[18px] overflow-hidden h-[200px]">
                        <img
                          src={post.cover}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>

                      <div className="p-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-white border border-black/[0.05] text-[12px] font-medium text-[#111111] mb-3">
                          {post.category}
                        </span>
                        <h3 className="text-[20px] font-medium tracking-[-0.02em] leading-[1.2] text-[#111111]">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.5] text-[#555555] line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-3 pt-1 flex items-center gap-2.5">
                      <img
                        src={post.avatar}
                        alt={post.author}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <span className="text-[12.5px] font-medium text-[#111111]">{post.author}</span>
                      <span className="text-[12.5px] text-[#888888]">{post.date}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </main>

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

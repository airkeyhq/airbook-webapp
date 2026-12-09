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

const CATEGORIES = ['All', 'Growth', 'Clients', 'Work', 'Payments', 'System'] as const;
type BlogCategory = (typeof CATEGORIES)[number];

const FEATURED_POST = {
  category: 'Clients',
  title: 'How to Run Your Service Business Without Burning Out',
  excerpt:
    'Running a service business often feels heavier than it should. You’re juggling clients, deadlines, invoices, follow-ups — and somewhere in between, you’re supposed to actually do the work you enjoy.',
  author: 'Sophia Kensington',
  avatar: '/hp1-mirror/assets/images/cRQzPmaLoxaIFYhxqRlxsm4unyA.jpg',
  date: 'Mar 27, 2026',
  cover: '/hp1-mirror/assets/images/Hg8DbAeGzn8epWqTpasYKoQcCk0.jpg',
};

const BLOG_POSTS = [
  {
    id: 'get-paid-without-the-stress',
    category: 'System',
    title: 'Get Paid Without the Stress',
    excerpt:
      'Easily link your clients and payment methods to ensure that receiving payments is straightforward, reliable, and hassle-free. This seamless integration allows you to focus on what matters most—growing your business and serving your clients.',
    author: 'Oliver Blackthorne',
    avatar: '/hp1-mirror/assets/images/MCDIJY7ZTnYXjlPQp4mVH9tAas.jpg',
    date: 'Mar 10, 2026',
    cover: '/hp1-mirror/assets/images/1ADVoxZyqTAOmOuntpbW3v4xcE.jpg',
  },
  {
    id: 'how-to-spend-less-time-on-admin',
    category: 'Payments',
    title: 'How to Spend Less Time on Admin',
    excerpt:
      'Admin work quietly eats up your day. Learn how to reduce repetitive tasks, automate what matters, and free up time for actual client work.',
    author: 'Lucas Whitmore',
    avatar: '/hp1-mirror/assets/images/S4CQYaxSM9pMWAf3D9q3Urwnljc.jpg',
    date: 'Feb 10, 2026',
    cover: '/hp1-mirror/assets/images/aVCOlwbzrOifDdM8mDVe7hYyA0.jpg',
  },
  {
    id: 'the-5-systems-every-service-business-needs',
    category: 'Work',
    title: 'The 5 Systems Every Service Business Needs',
    excerpt:
      'You don’t need dozens of tools to stay organized. Here are the five essential systems that keep your business running smoothly — and what to ignore.',
    author: 'Mira Lark',
    avatar: '/hp1-mirror/assets/images/W7ZQ2o3V9tacgHQoqZcPXGoo38.jpg',
    date: 'Jan 31, 2026',
    cover: '/hp1-mirror/assets/images/CxPxMcrIL0Bwfps3ADjLyLGPaI.jpg',
  },
  {
    id: 'why-your-workflow-feels-messy',
    category: 'Growth',
    title: 'Why Your Workflow Feels Messy',
    excerpt:
      'If everything feels scattered, there’s a reason. Discover what’s actually causing the chaos — and how to bring everything into one clear, connected system.',
    author: 'Ethan Caldwell',
    avatar: '/hp1-mirror/assets/images/avKcE9OL4ycZtq1JYIwoRdp8M3U.jpg',
    date: 'Jan 19, 2026',
    cover: '/hp1-mirror/assets/images/PXb2VxCtk68nFE8poH4PF6BJCc.jpg',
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

export default function Hp1BlogPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<BlogCategory>('All');

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <div className={`${urbanist.className} min-h-screen bg-[#FFFFFF] text-[#111111] selection:bg-[#C8F94E]/40 overflow-x-clip`}>
      <SunbeamHeader activePath="/hp1/blog" />

      {/* Blog Hero + Featured Article */}
      <section className="max-w-[1200px] mx-auto pt-12 sm:pt-16 pb-16 px-5 sm:px-8">
        <div className="text-center max-w-[700px] mx-auto mb-12 sm:mb-16">
          <h1 className="text-[40px] sm:text-[58px] font-medium tracking-[-0.03em] leading-[1.08] text-[#111111]">
            Insights for service businesses
          </h1>
          <p className="mt-4 text-[15px] sm:text-[17px] text-[#555555]">
            Practical guides on running a calmer, more profitable service business.
          </p>
        </div>

        {/* Featured Post Card */}
        <Link
          href="/hp1/blog/how-to-run-your-service-business-without-burning-out"
          className="group rounded-[24px] bg-[#ECEAE4]/85 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-6 p-2 sm:p-2.5">
            <div className="rounded-[18px] overflow-hidden h-[260px] sm:h-[360px]">
              <img
                src={FEATURED_POST.cover}
                alt={FEATURED_POST.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white text-[12px] font-medium text-[#111111] mb-5">
                {FEATURED_POST.category}
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.02em] leading-[1.15] text-[#111111]">
                {FEATURED_POST.title}
              </h2>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.55] text-[#555555]">
                {FEATURED_POST.excerpt}
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <img
                src={FEATURED_POST.avatar}
                alt={FEATURED_POST.author}
                className="w-8 h-8 rounded-full object-cover"
              />
              <span className="text-[13px] font-medium text-[#111111]">
                {FEATURED_POST.author}
              </span>
              <span className="text-[13px] text-[#888888]">{FEATURED_POST.date}</span>
            </div>
          </div>
        </Link>
      </section>

      {/* Category Filter + Blog Grid */}
      <section className="max-w-[1200px] mx-auto pb-20 sm:pb-28 px-5 sm:px-8">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F1EFEA] text-[#111111]'
                    : 'text-[#666666] hover:text-[#111111] hover:bg-[#FAF9F6]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 2-Column Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <Link
              key={post.id}
              href={`/hp1/blog/${post.id}`}
              className="group rounded-[24px] bg-[#FAF9F6] border border-black/[0.05] overflow-hidden flex flex-col justify-between p-3"
            >
              <div>
                <div className="rounded-[18px] overflow-hidden h-[240px] sm:h-[290px]">
                  <img
                    src={post.cover}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-4 sm:p-5">
                  <span className="inline-block px-3 py-1 rounded-full bg-white border border-black/[0.05] text-[12px] font-medium text-[#111111] mb-3.5">
                    {post.category}
                  </span>
                  <h3 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em] leading-[1.2] text-[#111111]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.55] text-[#555555]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-2 flex items-center gap-3">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-[13px] font-medium text-[#111111]">{post.author}</span>
                <span className="text-[13px] text-[#888888]">{post.date}</span>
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

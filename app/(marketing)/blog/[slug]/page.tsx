'use client';

import EarlyAccessLink from '@/app/(marketing)/EarlyAccessLink';
import FooterChangelogLink from '@/app/(marketing)/FooterChangelogLink';
import FooterSocialLinks from '@/app/(marketing)/FooterSocialLinks';

import { useTranslation } from '@/lib/i18n/useTranslation';
import { getBlogPosts } from '../posts';

import { SHOW_SOCIAL_PROOF } from '../../social-proof';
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
  { label: 'Product', href: '/#product' },
  { label: 'Case studies', href: '/case-studies' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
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

export default function Hp1BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || 'get-paid-without-the-stress';
  const { language } = useTranslation();
  const posts = getBlogPosts(language);
  const article = posts.find((post) => post.slug === slug) ?? posts[1];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const related = posts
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
      <SunbeamHeader activePath="/blog" />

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
                href="/blog"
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

              <figure className="rounded-[28px] border border-black/[0.06] bg-[#F4F2ED] p-5 sm:p-7">
                <figcaption className="mb-4 text-lg font-semibold tracking-tight text-[#111111]">
                  {article.flowTitle}
                </figcaption>
                <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
                  {article.flowSteps.map((step, stepIndex) => (
                    <li key={step} className="flex min-w-0 flex-1 items-center gap-2 rounded-[16px] bg-white p-3 text-sm font-medium leading-tight text-[#111111] md:flex-col md:items-start">
                      <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#C8F94E] text-xs font-semibold">
                        {stepIndex + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </figure>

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
                    href={`/blog/${post.slug}`}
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
                    {SHOW_SOCIAL_PROOF && <li><Link href="/case-studies" className="hover:opacity-70 transition-opacity">Case Studies</Link></li>}
                    <li><Link href="/pricing" className="hover:opacity-70 transition-opacity">Pricing</Link></li>
                    <li><Link href="/blog" className="hover:opacity-70 transition-opacity">Blog</Link></li>
                    <li><Link href="/contact" className="hover:opacity-70 transition-opacity">Contact</Link></li>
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

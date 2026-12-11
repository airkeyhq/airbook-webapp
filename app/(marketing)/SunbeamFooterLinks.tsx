'use client';

import FooterChangelogLink from '@/app/(marketing)/FooterChangelogLink';
import FooterSocialLinks from '@/app/(marketing)/FooterSocialLinks';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { SHOW_SOCIAL_PROOF } from './social-proof';

export default function SunbeamFooterLinks() {
  return (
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
          <Link href="/" className="text-[20px] font-bold tracking-[-0.03em] text-[#111111] w-fit">
            AirBook
          </Link>

          <FooterSocialLinks />

          <p className="text-[12px] text-[#777777]">
            © 2026 AirBook. Built for salons, spas, barbershops &amp; independent pros.
          </p>
        </div>

        {/* Right Link Columns */}
        <div className="md:col-span-6 grid grid-cols-3 gap-6 text-[13px]">
          <div>
            <div className="text-[#888888] font-medium mb-3.5">Products</div>
            <ul className="space-y-2.5 text-[#111111]">
              <li><Link href="/product/booking" className="hover:opacity-70 transition-opacity">Booking</Link></li>
              <li><Link href="/product/clients" className="hover:opacity-70 transition-opacity">Clients</Link></li>
              <li><Link href="/product/pos" className="hover:opacity-70 transition-opacity">POS &amp; Checkout</Link></li>
              <li><Link href="/product/kiosk" className="hover:opacity-70 transition-opacity">Walk-In Kiosk</Link></li>
              <li><Link href="/product/operations" className="hover:opacity-70 transition-opacity">Operations</Link></li>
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
  );
}

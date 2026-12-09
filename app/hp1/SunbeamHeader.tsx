'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineHorizontal324Regular,
  Dismiss24Regular,
} from '@fluentui/react-icons';
import { AirBookFeatureIcon } from './AirBookFeatureIcons';
import { useSession } from '@/lib/auth-client';
import { GoToAppPill } from '@/components/GoToAppPill';

export const PRODUCT_LINKS = [
  {
    label: 'Booking & Calendar',
    href: '/hp1/product/booking',
    icon: <AirBookFeatureIcon id="booking" className="w-[22px] h-[22px] flex-shrink-0" />,
  },
  {
    label: 'Clients & CRM',
    href: '/hp1/product/clients',
    icon: <AirBookFeatureIcon id="clients" className="w-[22px] h-[22px] flex-shrink-0" />,
  },
  {
    label: 'POS & Checkout',
    href: '/hp1/product/pos',
    icon: <AirBookFeatureIcon id="pos" className="w-[22px] h-[22px] flex-shrink-0" />,
  },
  {
    label: 'Walk-In Kiosk',
    href: '/hp1/product/kiosk',
    icon: <AirBookFeatureIcon id="kiosk" className="w-[22px] h-[22px] flex-shrink-0" />,
  },
  {
    label: 'Operations',
    href: '/hp1/product/operations',
    icon: <AirBookFeatureIcon id="operations" className="w-[22px] h-[22px] flex-shrink-0" />,
  },
];

const NAV_LINKS = [
  { label: 'Case studies', href: '/hp1/case-studies' },
  { label: 'Pricing', href: '/hp1/pricing' },
  { label: 'Blog', href: '/hp1/blog' },
  { label: 'About', href: '/hp1/about' },
  { label: 'Contact', href: '/hp1/contact' },
];

export default function SunbeamHeader({ activePath }: { activePath?: string }) {
  const { data: session } = useSession();
  const [productOpen, setProductOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setProductOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setProductOpen(false), 120);
  };

  return (
    <header className="w-full bg-[#FFFFFF]/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 h-[76px] flex items-center justify-between">
        <Link href="/hp1" className="text-[22px] font-bold tracking-[-0.03em] text-[#111111]">
          AirBook
        </Link>

        {/* Center Nav with Product Dropdown */}
        <nav className="hidden md:flex items-center gap-7">
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={openDropdown}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              onClick={() => setProductOpen((prev) => !prev)}
              aria-expanded={productOpen}
              className={`text-[14px] font-medium transition-colors cursor-pointer ${
                productOpen || activePath?.startsWith('/hp1/product')
                  ? 'text-[#999999]'
                  : 'text-[#111111]/85 hover:text-[#111111]'
              }`}
            >
              Product
            </button>

            <AnimatePresence>
              {productOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="absolute left-0 top-full mt-3 w-[216px] rounded-[20px] bg-white border border-black/[0.06] shadow-[0_18px_45px_rgba(0,0,0,0.08)] p-2 z-50"
                >
                  {PRODUCT_LINKS.map((prod) => (
                    <Link
                      key={prod.label}
                      href={prod.href}
                      onClick={() => setProductOpen(false)}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium text-[#333333] hover:text-[#111111] hover:bg-[#F6F5F2] transition-colors"
                    >
                      {prod.icon}
                      <span>{prod.label}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {NAV_LINKS.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-[14px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#111111]'
                    : 'text-[#111111]/85 hover:text-[#111111]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <GoToAppPill
            isLoggedIn={Boolean(session?.user)}
            name={session?.user?.name}
            image={session?.user?.image}
            email={session?.user?.email}
          />
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-full hover:bg-black/5 text-[#111111]"
        >
          {mobileMenuOpen ? <Dismiss24Regular className="w-5 h-5" /> : <LineHorizontal324Regular className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-black/[0.06] bg-white px-6 py-4 space-y-3"
          >
            <div className="text-[12px] font-semibold uppercase tracking-wider text-[#888888] pt-1">
              Products
            </div>
            <div className="grid grid-cols-2 gap-1.5 pb-2">
              {PRODUCT_LINKS.map((prod) => (
                <Link
                  key={prod.label}
                  href={prod.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FAF9F6] text-[14px] font-medium text-[#111111]"
                >
                  {prod.icon}
                  <span>{prod.label}</span>
                </Link>
              ))}
            </div>

            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[15px] font-medium text-[#111111] py-1"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-3 flex items-center gap-3">
              <GoToAppPill
                isLoggedIn={Boolean(session?.user)}
                name={session?.user?.name}
                image={session?.user?.image}
                email={session?.user?.email}
                onClick={() => setMobileMenuOpen(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

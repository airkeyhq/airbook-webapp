'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useToast } from '@/components/Toast';
import { CustomSelect } from './CustomSelect';
import { FloatingInput, FloatingTextarea } from './FloatingInput';
import { DatePicker } from './primitives/DatePicker';
import { EmptyState } from './EmptyState';
import { DEMO_SERVICES, useAirBookStore } from '@/lib/store';
import { getDemoClient, getDemoSpecialists } from '@/lib/i18n/demographics';
import { Icon } from '@/components/primitives/Icon';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';
import { PillButton, PillGroup } from '@/components/primitives/PillButton';
import { Card } from '@/components/primitives/Card';
import { ToggleGroup } from '@/components/primitives/ToggleGroup';
import { InlineIndicator } from '@/components/primitives/Indicator';
import { StatCard } from '@/components/StatCard';
import {
  Tag24Filled,
  Tag24Regular,
  GiftCard24Filled,
  GiftCard24Regular,
  Sparkle24Filled,
  Sparkle24Regular,
  Add24Filled,
  Copy24Filled,
  Checkmark24Filled,
  CheckmarkCircle24Filled,
  Dismiss24Filled,
  Edit24Filled,
  Delete24Filled,
  Money24Regular,
  Calendar24Regular,
  Mail24Regular,
  Person24Regular,
  ArrowTrending24Regular,
} from '@fluentui/react-icons';

interface GiftCard {
  id: string;
  code: string;
  initialBalanceCents: number;
  currentBalanceCents: number;
  recipientName?: string | null;
  recipientEmail?: string | null;
  senderName?: string | null;
  notes?: string | null;
  status: 'active' | 'redeemed' | 'expired';
  expiresAt?: string | null;
  createdAt: string;
}

interface Package {
  id: string;
  name: string;
  serviceId?: string | null;
  serviceName?: string | null;
  totalSessions: number;
  priceCents: number;
  discountPercent: number;
  validityDays: number;
  isActive: boolean;
  createdAt: string;
}

interface Membership {
  id: string;
  name: string;
  monthlyPriceCents: number;
  includedServicesCount: number;
  discountPercentRetail: number;
  perks?: string | null;
  isActive: boolean;
  createdAt: string;
}

export const PackagesModule: React.FC = () => {
  const { t, language } = useTranslation();
  const { addToast } = useToast();
  const workspaceId = useAirBookStore((s) => s.workspaceId);
  const isDemoMode = useAirBookStore((s) => s.isDemoMode);

  const [activeTab, setActiveTab] = useState<'gift_cards' | 'packages' | 'memberships'>('gift_cards');

  // Data States
  const [giftCards, setGiftCards] = useState<GiftCard[]>([]);
  const [packagesList, setPackagesList] = useState<Package[]>([]);
  const [membershipsList, setMembershipsList] = useState<Membership[]>([]);
  const [servicesList, setServicesList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Modals & Drawers
  const [isGiftCardDrawerOpen, setIsGiftCardDrawerOpen] = useState(false);
  const [isPackageDrawerOpen, setIsPackageDrawerOpen] = useState(false);
  const [isMembershipDrawerOpen, setIsMembershipDrawerOpen] = useState(false);

  // Editing Entities
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [editingMembership, setEditingMembership] = useState<Membership | null>(null);
  const [redeemingCard, setRedeemingCard] = useState<GiftCard | null>(null);
  const [redeemAmount, setRedeemAmount] = useState<string>('');

  // Gift Card Form
  const [gcAmount, setGcAmount] = useState<number>(100);
  const [gcCustomAmount, setGcCustomAmount] = useState<string>('');
  const [gcRecipientName, setGcRecipientName] = useState('');
  const [gcRecipientEmail, setGcRecipientEmail] = useState('');
  const [gcSenderName, setGcSenderName] = useState('');
  const [gcNotes, setGcNotes] = useState('');
  const [gcExpiresAt, setGcExpiresAt] = useState('');

  // Package Form
  const [pkgName, setPkgName] = useState('');
  const [pkgServiceName, setPkgServiceName] = useState('Haircut & Styling');
  const [pkgTotalSessions, setPkgTotalSessions] = useState<number>(5);
  const [pkgPrice, setPkgPrice] = useState<string>('225');
  const [pkgDiscountPercent, setPkgDiscountPercent] = useState<number>(15);
  const [pkgValidityDays, setPkgValidityDays] = useState<number>(365);

  // Membership Form
  const [memName, setMemName] = useState('');
  const [memPrice, setMemPrice] = useState<string>('120');
  const [memIncludedServices, setMemIncludedServices] = useState<number>(2);
  const [memDiscountRetail, setMemDiscountRetail] = useState<number>(15);
  const [memPerks, setMemPerks] = useState('');

  const [saving, setSaving] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Load all initial data
  const fetchData = async (signal: AbortSignal) => {
    try {
      setLoading(true);
      const qs = workspaceId ? `?workspaceId=${encodeURIComponent(workspaceId)}` : '';
      const [gcRes, pkgRes, memRes, srvRes] = await Promise.all([
        fetch(`/api/gift-cards${qs}`, { signal }),
        fetch(`/api/packages${qs}`, { signal }),
        fetch(`/api/memberships${qs}`, { signal }),
        fetch(`/api/services${qs}`, { signal }),
      ]);

      const [gcData, pkgData, memData, srvData] = await Promise.all([
        gcRes.json(),
        pkgRes.json(),
        memRes.json(),
        srvRes.json(),
      ]);

      if (signal.aborted) return;
      setGiftCards(gcData.success && Array.isArray(gcData.giftCards) ? gcData.giftCards : []);
      setPackagesList(pkgData.success && Array.isArray(pkgData.packages) ? pkgData.packages : []);
      setMembershipsList(memData.success && Array.isArray(memData.memberships) ? memData.memberships : []);
      setServicesList(srvData.success && Array.isArray(srvData.services) ? srvData.services : []);
    } catch (err) {
      if (signal.aborted) return;
      console.error('Error fetching packages data:', err);
      setGiftCards([]);
      setPackagesList([]);
      setMembershipsList([]);
      setServicesList([]);
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    if (isDemoMode) {
      const createdAt = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 365 * 86_400_000).toISOString();
      const client = getDemoClient(language);
      const specialists = getDemoSpecialists(language);
      const [haircut, , facial] = DEMO_SERVICES;
      setGiftCards([
        { id: 'gc-sample-1', code: 'AUR-4821', initialBalanceCents: 15000, currentBalanceCents: 10000, recipientName: client.name, senderName: specialists[0]?.name, status: 'active', expiresAt, createdAt },
        { id: 'gc-sample-2', code: 'AUR-5934', initialBalanceCents: 7500, currentBalanceCents: 7500, recipientName: specialists[1]?.name, status: 'active', expiresAt, createdAt },
        { id: 'gc-sample-3', code: 'AUR-2308', initialBalanceCents: 5000, currentBalanceCents: 0, status: 'redeemed', expiresAt, createdAt },
      ]);
      setPackagesList([
        { id: 'pkg-sample-1', name: t('demoPrecisionPackage'), serviceId: haircut.id, serviceName: haircut.name, totalSessions: 5, priceCents: 30000, discountPercent: 20, validityDays: 365, isActive: true, createdAt },
        { id: 'pkg-sample-2', name: t('demoHydrationPackage'), serviceId: facial.id, serviceName: facial.name, totalSessions: 3, priceCents: 40800, discountPercent: 15, validityDays: 180, isActive: true, createdAt },
      ]);
      setMembershipsList([
        { id: 'mem-sample-1', name: t('demoWellnessMembership'), monthlyPriceCents: 12900, includedServicesCount: 1, discountPercentRetail: 15, isActive: true, createdAt },
      ]);
      setServicesList(DEMO_SERVICES.map((service) => ({ ...service, priceCents: Math.round(service.price * 100) })));
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [workspaceId, isDemoMode, language]);

  // Copy Code to Clipboard
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(t('codeCopied'), 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Issue Gift Card
  const handleIssueGiftCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) return;
    const finalAmount = gcCustomAmount ? Number(gcCustomAmount) : gcAmount;
    if (!finalAmount || finalAmount <= 0) return;

    try {
      setSaving(true);
      const res = await fetch('/api/gift-cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalAmount,
          recipientName: gcRecipientName,
          recipientEmail: gcRecipientEmail,
          senderName: gcSenderName,
          notes: gcNotes,
          expiresAt: gcExpiresAt || null,
        }),
      });

      const data = await res.json();
      if (data.success && data.giftCard) {
        setGiftCards((prev) => [data.giftCard, ...prev]);
        setIsGiftCardDrawerOpen(false);
        setGcCustomAmount('');
        setGcRecipientName('');
        setGcRecipientEmail('');
        setGcSenderName('');
        setGcNotes('');
        setGcExpiresAt('');
        addToast(t('giftCardIssued'), 'success');
      } else {
        addToast(data.error || 'Failed to issue gift card.', 'error');
      }
    } catch (err: any) {
      addToast('Network error issuing gift card.', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Redeem Gift Card
  const handleRedeemGiftCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) return;
    if (!redeemingCard) return;

    const amountToRedeem = Number(redeemAmount);
    if (!amountToRedeem || amountToRedeem <= 0) return;

    try {
      setSaving(true);
      const res = await fetch('/api/gift-cards', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: redeemingCard.id,
          redeemAmountCents: Math.round(amountToRedeem * 100),
        }),
      });

      const data = await res.json();
      if (data.success && data.giftCard) {
        setGiftCards((prev) => prev.map((c) => (c.id === data.giftCard.id ? data.giftCard : c)));
        setRedeemingCard(null);
        setRedeemAmount('');
        addToast(t('giftCardRedeemed'), 'success');
      } else {
        addToast(data.error || 'Failed to redeem balance.', 'error');
      }
    } catch (err: any) {
      addToast('Network error redeeming gift card.', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Save Package (Create or Update)
  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) return;
    if (!pkgName.trim()) return;

    try {
      setSaving(true);
      if (editingPackage) {
        const res = await fetch('/api/packages', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingPackage.id,
            name: pkgName,
            serviceName: pkgServiceName,
            totalSessions: pkgTotalSessions,
            price: Number(pkgPrice) || 100,
            discountPercent: pkgDiscountPercent,
            validityDays: pkgValidityDays,
          }),
        });

        const data = await res.json();
        if (data.success && data.package) {
          setPackagesList((prev) => prev.map((p) => (p.id === data.package.id ? data.package : p)));
          setIsPackageDrawerOpen(false);
          setEditingPackage(null);
          addToast(t('packageUpdated'), 'success');
        }
      } else {
        const res = await fetch('/api/packages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: pkgName,
            serviceName: pkgServiceName,
            totalSessions: pkgTotalSessions,
            price: Number(pkgPrice) || 100,
            discountPercent: pkgDiscountPercent,
            validityDays: pkgValidityDays,
          }),
        });

        const data = await res.json();
        if (data.success && data.package) {
          setPackagesList((prev) => [data.package, ...prev]);
          setIsPackageDrawerOpen(false);
          addToast(t('packageCreated'), 'success');
        }
      }
    } catch (err: any) {
      addToast('Network error saving package.', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Delete Package
  const handleDeletePackage = async (id: string) => {
    if (isDemoMode) return;
    try {
      const res = await fetch(`/api/packages?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setPackagesList((prev) => prev.filter((p) => p.id !== id));
        setIsPackageDrawerOpen(false);
        setEditingPackage(null);
        addToast(t('packageDeleted'), 'success');
      }
    } catch (err) {
      addToast('Failed to delete package.', 'error');
    }
  };

  // Save Membership (Create or Update)
  const handleSaveMembership = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) return;
    if (!memName.trim()) return;

    try {
      setSaving(true);
      if (editingMembership) {
        const res = await fetch('/api/memberships', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingMembership.id,
            name: memName,
            monthlyPrice: Number(memPrice) || 100,
            includedServicesCount: memIncludedServices,
            discountPercentRetail: memDiscountRetail,
            perks: memPerks,
          }),
        });

        const data = await res.json();
        if (data.success && data.membership) {
          setMembershipsList((prev) => prev.map((m) => (m.id === data.membership.id ? data.membership : m)));
          setIsMembershipDrawerOpen(false);
          setEditingMembership(null);
          addToast(t('membershipUpdated'), 'success');
        }
      } else {
        const res = await fetch('/api/memberships', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: memName,
            monthlyPrice: Number(memPrice) || 100,
            includedServicesCount: memIncludedServices,
            discountPercentRetail: memDiscountRetail,
            perks: memPerks,
          }),
        });

        const data = await res.json();
        if (data.success && data.membership) {
          setMembershipsList((prev) => [data.membership, ...prev]);
          setIsMembershipDrawerOpen(false);
          addToast(t('membershipCreated'), 'success');
        }
      }
    } catch (err: any) {
      addToast('Network error saving membership.', 'error');
    } finally {
      setSaving(false);
    }
  };

  // Delete Membership
  const handleDeleteMembership = async (id: string) => {
    if (isDemoMode) return;
    try {
      const res = await fetch(`/api/memberships?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMembershipsList((prev) => prev.filter((m) => m.id !== id));
        setIsMembershipDrawerOpen(false);
        setEditingMembership(null);
        addToast(t('membershipDeleted'), 'success');
      }
    } catch (err) {
      addToast('Failed to delete membership.', 'error');
    }
  };

  // Metrics Calculations
  const totalGiftCardBalance = giftCards.reduce((acc, c) => acc + (c.status === 'active' ? c.currentBalanceCents : 0), 0) / 100;
  const activeGiftCardsCount = giftCards.filter((c) => c.status === 'active').length;
  const activePackagesCount = packagesList.filter((p) => p.isActive).length;
  const activeMembershipsCount = membershipsList.filter((m) => m.isActive).length;
  const estimatedMRR = membershipsList.reduce((acc, m) => acc + (m.isActive ? m.monthlyPriceCents : 0), 0) / 100;
  const hasAnyItems = giftCards.length > 0 || packagesList.length > 0 || membershipsList.length > 0;

  const headerAction = (() => {
    if (activeTab === 'gift_cards' && giftCards.length > 0) {
      return (
        <PillButton
          variant="primary"
          size="md"
          onClick={() => {
            setGcAmount(100);
            setGcCustomAmount('');
            setGcRecipientName('');
            setGcRecipientEmail('');
            setGcSenderName('');
            setGcNotes('');
            setGcExpiresAt('');
            setIsGiftCardDrawerOpen(true);
          }}
        >
          <Icon filled={Add24Filled} size="sm" />
          <span>{t('issueGiftCard')}</span>
        </PillButton>
      );
    }
    if (activeTab === 'packages' && packagesList.length > 0) {
      return (
        <PillButton
          variant="primary"
          size="md"
          onClick={() => {
            setEditingPackage(null);
            setPkgName('');
            setPkgServiceName(servicesList[0]?.name || 'Haircut & Styling');
            setPkgTotalSessions(5);
            setPkgPrice('225');
            setPkgDiscountPercent(15);
            setPkgValidityDays(365);
            setIsPackageDrawerOpen(true);
          }}
        >
          <Icon filled={Add24Filled} size="sm" />
          <span>{t('createPackage')}</span>
        </PillButton>
      );
    }
    if (activeTab === 'memberships' && membershipsList.length > 0) {
      return (
        <PillButton
          variant="primary"
          size="md"
          onClick={() => {
            setEditingMembership(null);
            setMemName('');
            setMemPrice('120');
            setMemIncludedServices(2);
            setMemDiscountRetail(15);
            setMemPerks('Priority Weekend Access · 15% Off Retail Products');
            setIsMembershipDrawerOpen(true);
          }}
        >
          <Icon filled={Add24Filled} size="sm" />
          <span>{t('createMembership')}</span>
        </PillButton>
      );
    }
    return null;
  })();

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ModuleHeader
        items={[{ label: 'Packages & Gifts' }]}
        right={headerAction}
      />
      <div className="flex-1 overflow-y-auto p-4">
        <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-6">

      {!loading && !hasAnyItems ? (
        <EmptyState
          icon={GiftCard24Regular}
          title={t('noGiftCardsFound')}
          description={t('noGiftCardsSub')}
          action={{
            label: t('issueGiftCard'),
            onClick: () => {
              setGcRecipientName('');
              setGcRecipientEmail('');
              setGcSenderName('');
              setGcNotes('');
              setGcExpiresAt('');
              setIsGiftCardDrawerOpen(true);
            },
            icon: Add24Filled,
          }}
        />
      ) : (
        <div className="space-y-6">
          {/* Live Metrics Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <StatCard
              title={t('totalOutstandingBalance')}
              value={totalGiftCardBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              prefix="$"
              subtitle={`${activeGiftCardsCount} ${t('activeCards')}`}
              icon={<Icon regular={GiftCard24Regular} size="sm" tone="secondary" />}
            />

            <StatCard
              title={t('activePackages')}
              value={activePackagesCount}
              subtitle={t('totalBundlesCount').replace('{count}', String(packagesList.length))}
              icon={<Icon regular={Tag24Regular} size="sm" tone="secondary" />}
            />

            <StatCard
              title={t('recurringRevenueMRR')}
              value={Math.round(estimatedMRR).toLocaleString()}
              prefix="$"
              suffix={` ${t('perMonthShort')}`}
              subtitle={`${activeMembershipsCount} ${t('activeMemberships')}`}
              icon={<Icon regular={Sparkle24Regular} size="sm" tone="secondary" />}
            />
          </div>

          <div className="space-y-3.5">
            {/* Segmented Control */}
            <ToggleGroup
              variant="segmented"
              value={activeTab}
              onChange={(val) => setActiveTab(val as 'gift_cards' | 'packages' | 'memberships')}
              options={[
                {
                  value: 'gift_cards',
                  icon: <Icon regular={GiftCard24Regular} filled={GiftCard24Filled} active={activeTab === 'gift_cards'} size="sm" />,
                  label: (
                    <span className="flex items-center gap-2">
                      <span>{t('tabGiftCards')}</span>
                      {giftCards.length > 0 && (
                        <InlineIndicator
                          value={giftCards.length}
                          variant={activeTab === 'gift_cards' ? 'pill-solid' : 'pill-muted'}
                          rolling
                        />
                      )}
                    </span>
                  ),
                },
                {
                  value: 'packages',
                  icon: <Icon regular={Tag24Regular} filled={Tag24Filled} active={activeTab === 'packages'} size="sm" />,
                  label: (
                    <span className="flex items-center gap-2">
                      <span>{t('tabServicePackages')}</span>
                      {packagesList.length > 0 && (
                        <InlineIndicator
                          value={packagesList.length}
                          variant={activeTab === 'packages' ? 'pill-solid' : 'pill-muted'}
                          rolling
                        />
                      )}
                    </span>
                  ),
                },
                {
                  value: 'memberships',
                  icon: <Icon regular={Sparkle24Regular} filled={Sparkle24Filled} active={activeTab === 'memberships'} size="sm" />,
                  label: (
                    <span className="flex items-center gap-2">
                      <span>{t('tabMemberships')}</span>
                      {membershipsList.length > 0 && (
                        <InlineIndicator
                          value={membershipsList.length}
                          variant={activeTab === 'memberships' ? 'pill-solid' : 'pill-muted'}
                          rolling
                        />
                      )}
                    </span>
                  ),
                },
              ]}
            />

      {/* ─── TAB 1: GIFT CARDS ─── */}
      {activeTab === 'gift_cards' && (
        <div className="space-y-4">
          {giftCards.length === 0 ? (
            <EmptyState
              icon={GiftCard24Regular}
              title={t('noGiftCardsFound')}
              description={t('noGiftCardsSub')}
              action={{
                label: t('issueGiftCard'),
                onClick: () => {
                  setGcRecipientName('');
                  setGcRecipientEmail('');
                  setGcSenderName('');
                  setGcNotes('');
                  setGcExpiresAt('');
                  setIsGiftCardDrawerOpen(true);
                },
                icon: Add24Filled,
              }}
            />
          ) : (
            <div className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y divide-[var(--border-subtle)] shadow-xs">
              {giftCards.map((card) => {
                const isRedeemed = card.status === 'redeemed' || card.currentBalanceCents === 0;
                const isExpired = card.status === 'expired';

                return (
                  <div
                    key={card.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                          isRedeemed
                            ? 'bg-black/5 dark:bg-white/5 text-[var(--text-muted)]'
                            : 'bg-pink-500/10 text-pink-600 dark:text-pink-400'
                        }`}
                      >
                        <Icon regular={GiftCard24Regular} size="lg" />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <button
                            type="button"
                            onClick={() => handleCopyCode(card.code)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-mono font-black text-[var(--text-primary)] transition-colors cursor-pointer"
                            title={t('clickToCopyCode')}
                          >
                            <span>{card.code}</span>
                            {copiedCode === card.code ? (
                              <Icon filled={Checkmark24Filled} size="sm" className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <Icon filled={Copy24Filled} size="sm" tone="muted" className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              isRedeemed
                                ? 'bg-black/5 dark:bg-white/5 text-[var(--text-muted)]'
                                : isExpired
                                ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                                : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {isRedeemed
                              ? t('giftCardStatusRedeemed')
                              : isExpired
                              ? t('giftCardStatusExpired')
                              : t('giftCardStatusActive')}
                          </span>
                        </div>

                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          {card.recipientName ? `To: ${card.recipientName}` : t('digitalGiftCertificate')}
                          {card.recipientEmail ? ` (${card.recipientEmail})` : ''}
                        </p>
                        {card.notes && (
                          <p className="text-[11px] text-[var(--text-secondary)] italic">
                            &quot;{card.notes}&quot; {card.senderName ? `— ${card.senderName}` : ''}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 border-[var(--border-subtle)] pt-3 sm:pt-0">
                      <div className="text-left sm:text-right">
                        <p className="text-base font-black text-[var(--text-primary)] font-mono">
                          ${(card.currentBalanceCents / 100).toFixed(2)}
                        </p>
                        <p className="text-[10px] text-[var(--text-muted)] font-semibold">
                          {t('ofInitialBalance').replace('{amount}', (card.initialBalanceCents / 100).toFixed(2))}
                        </p>
                      </div>

                      {card.status === 'active' && card.currentBalanceCents > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setRedeemingCard(card);
                            setRedeemAmount((card.currentBalanceCents / 100).toString());
                          }}
                          className="px-3 py-1.5 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 text-pink-600 dark:text-pink-400 text-xs font-bold transition-colors cursor-pointer"
                        >
                          {t('redeemGiftCard')}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 2: PACKAGES ─── */}
      {activeTab === 'packages' && (
        <div className="space-y-4">
          {packagesList.length === 0 ? (
            <EmptyState
              icon={Tag24Regular}
              title={t('noPackagesFound')}
              description={t('noPackagesSub')}
              action={{
                label: t('createPackage'),
                onClick: () => {
                  setEditingPackage(null);
                  setPkgName('');
                  setPkgServiceName(servicesList[0]?.name || 'Haircut & Styling');
                  setPkgTotalSessions(5);
                  setPkgPrice('225');
                  setPkgDiscountPercent(15);
                  setPkgValidityDays(365);
                  setIsPackageDrawerOpen(true);
                },
                icon: Add24Filled,
              }}
            />
          ) : (
            <div className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y divide-[var(--border-subtle)] shadow-xs">
              {packagesList.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => {
                    setEditingPackage(pkg);
                    setPkgName(pkg.name);
                    setPkgServiceName(pkg.serviceName || 'Haircut & Styling');
                    setPkgTotalSessions(pkg.totalSessions);
                    setPkgPrice((pkg.priceCents / 100).toString());
                    setPkgDiscountPercent(pkg.discountPercent);
                    setPkgValidityDays(pkg.validityDays);
                    setIsPackageDrawerOpen(true);
                  }}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center flex-shrink-0">
                      <Icon regular={Tag24Regular} size="lg" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xs font-extrabold text-[var(--text-primary)]">{pkg.name}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-extrabold uppercase">
                          {t('sessionsCount', { count: pkg.totalSessions })}
                        </span>
                        {pkg.discountPercent > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold">
                            {t('savePercent').replace('{percent}', String(pkg.discountPercent))}
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-[var(--text-secondary)]">
                        {pkg.serviceName || t('standardService')} · {t('validDaysCount').replace('{days}', String(pkg.validityDays))}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 border-[var(--border-subtle)] pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-base font-black text-[var(--text-primary)] font-mono">
                        ${(pkg.priceCents / 100).toFixed(2)}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)] font-semibold">
                        ${(pkg.priceCents / (100 * pkg.totalSessions)).toFixed(2)} {t('perSession')}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      <Icon filled={Edit24Filled} size="sm" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 3: MEMBERSHIPS ─── */}
      {activeTab === 'memberships' && (
        <div className="space-y-4">
          {membershipsList.length === 0 ? (
            <EmptyState
              icon={Sparkle24Regular}
              title={t('noMembershipsFound')}
              description={t('noMembershipsSub')}
              action={{
                label: t('createMembership'),
                onClick: () => {
                  setEditingMembership(null);
                  setMemName('');
                  setMemPrice('120');
                  setMemIncludedServices(2);
                  setMemDiscountRetail(15);
                  setMemPerks('Priority Weekend Access · 15% Off Retail Products');
                  setIsMembershipDrawerOpen(true);
                },
                icon: Add24Filled,
              }}
            />
          ) : (
            <div className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden divide-y divide-[var(--border-subtle)] shadow-xs">
              {membershipsList.map((mem) => (
                <div
                  key={mem.id}
                  onClick={() => {
                    setEditingMembership(mem);
                    setMemName(mem.name);
                    setMemPrice((mem.monthlyPriceCents / 100).toString());
                    setMemIncludedServices(mem.includedServicesCount);
                    setMemDiscountRetail(mem.discountPercentRetail);
                    setMemPerks(mem.perks || '');
                    setIsMembershipDrawerOpen(true);
                  }}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">
                      <Icon regular={Sparkle24Regular} size="lg" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-xs font-extrabold text-[var(--text-primary)]">{mem.name}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-extrabold uppercase">
                          {t('servicesPerMonthBadge').replace('{count}', String(mem.includedServicesCount))}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-extrabold">
                          {t('retailDiscountBadge').replace('{percent}', String(mem.discountPercentRetail))}
                        </span>
                      </div>

                      {mem.perks && (
                        <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                          {mem.perks}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 border-[var(--border-subtle)] pt-3 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-base font-black text-emerald-600 dark:text-emerald-400 font-mono">
                        ${(mem.monthlyPriceCents / 100).toFixed(2)}
                      </p>
                      <p className="text-[10px] text-[var(--text-muted)] font-semibold">
                        {t('perMonth')}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="p-2 rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      <Icon filled={Edit24Filled} size="sm" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
          </div>
        </div>
      )}

      {/* ─── DRAWER 1: ISSUE DIGITAL GIFT CARD ─── */}
      {mounted && createPortal(
        <AnimatePresence>
          {isGiftCardDrawerOpen && (
            <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsGiftCardDrawerOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.98 }}
                transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                className="relative w-full md:max-w-lg bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl shadow-2xl z-10 flex flex-col max-h-[92vh] md:max-h-[85vh] overflow-hidden"
              >
                {/* Mobile & Tablet Drag Handle */}
                <div className="w-full pt-3 pb-1 flex md:hidden justify-center bg-[var(--bg-primary)] flex-shrink-0">
                  <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                </div>

                {/* Header */}
                <div className="w-full px-6 py-4 flex items-center justify-between flex-shrink-0 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                      {t('issueGiftCard')}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {t('issueGiftCardDesc')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsGiftCardDrawerOpen(false)}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-secondary)] transition-colors cursor-pointer"
                  >
                    <Icon filled={Dismiss24Filled} size="md" />
                  </button>
                </div>

                {/* Body */}
                <form onSubmit={handleIssueGiftCard} className="flex flex-col flex-1 overflow-hidden">
                  <div className="p-6 overflow-y-auto space-y-4 flex-1">
                    {/* Amount Selector */}
                    <div>
                      <label className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2 block">
                        {t('initialBalance')}
                      </label>
                      <PillGroup className="w-full mb-3">
                        {[25, 50, 100, 200].map((amt) => {
                          const isSelected = gcAmount === amt && !gcCustomAmount;
                          return (
                            <PillButton
                              key={amt}
                              variant="ghost"
                              size="lg"
                              active={isSelected}
                              onClick={() => {
                                setGcAmount(amt);
                                setGcCustomAmount('');
                              }}
                              className={`relative flex-1 font-black !bg-transparent ${
                                isSelected ? '!text-[var(--text-primary)]' : ''
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="giftCardAmountPill"
                                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                                  className="absolute inset-0 rounded-full bg-white dark:bg-slate-800 shadow-sm"
                                />
                              )}
                              <span className="relative z-10">${amt}</span>
                            </PillButton>
                          );
                        })}
                      </PillGroup>
                      <FloatingInput
                        label={t('initialBalance')}
                        type="number"
                        placeholder="0.00"
                        value={gcCustomAmount}
                        onChange={(e) => {
                          setGcCustomAmount(e.target.value);
                          if (e.target.value) setGcAmount(Number(e.target.value));
                        }}
                        className="font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FloatingInput
                        label={t('recipientName')}
                        placeholder={t('recipientNamePlaceholder')}
                        value={gcRecipientName}
                        onChange={(e) => setGcRecipientName(e.target.value)}
                      />
                      <FloatingInput
                        label={t('recipientEmail')}
                        type="email"
                        placeholder={t('recipientEmailPlaceholder')}
                        value={gcRecipientEmail}
                        onChange={(e) => setGcRecipientEmail(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FloatingInput
                        label={t('senderName')}
                        placeholder={t('senderNamePlaceholder')}
                        value={gcSenderName}
                        onChange={(e) => setGcSenderName(e.target.value)}
                      />
                      <DatePicker
                        floating
                        label={t('expiresOn')}
                        value={gcExpiresAt ? new Date(`${gcExpiresAt}T00:00:00`) : new Date()}
                        onChange={(d) => {
                          const yyyy = d.getFullYear();
                          const mm = String(d.getMonth() + 1).padStart(2, '0');
                          const dd = String(d.getDate()).padStart(2, '0');
                          setGcExpiresAt(`${yyyy}-${mm}-${dd}`);
                        }}
                      />
                    </div>

                    <FloatingTextarea
                      label={t('personalGreeting')}
                      rows={2}
                      placeholder={t('personalGreetingPlaceholder')}
                      value={gcNotes}
                      onChange={(e) => setGcNotes(e.target.value)}
                    />
                  </div>

                  {/* Side-to-Side Bottom Action Banner */}
                  <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 sm:p-5 rounded-none flex-shrink-0 z-30">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary w-full disabled:opacity-50"
                    >
                      <Icon filled={GiftCard24Filled} size="sm" />
                      <span>{saving ? t('issuingGiftCard') : t('issueGiftCard')}</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ─── MODAL 1: REDEEM GIFT CARD MODAL ─── */}
      {mounted && createPortal(
        <AnimatePresence>
          {redeemingCard && (
            <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setRedeemingCard(null)}
                className="fixed inset-0 bg-black/60 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative w-full md:max-w-sm bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl p-6 shadow-2xl z-10 space-y-4 max-h-[92vh] md:max-h-[85vh] overflow-y-auto"
              >
                {/* Mobile & Tablet Drag Handle */}
                <div className="w-full pt-1 pb-1 flex md:hidden justify-center bg-transparent flex-shrink-0">
                  <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                </div>
                <form onSubmit={handleRedeemGiftCard} className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                      {t('redeemGiftCard')}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] font-mono">
                      Code: {redeemingCard.code}
                    </p>
                    <p className="text-xs font-black text-primary">
                      {t('availableBalance').replace('{amount}', (redeemingCard.currentBalanceCents / 100).toFixed(2))}
                    </p>
                  </div>

                  <FloatingInput
                    label={t('amountToDeduct')}
                    type="number"
                    step="0.01"
                    required
                    placeholder="0.00"
                    value={redeemAmount}
                    onChange={(e) => setRedeemAmount(e.target.value)}
                    className="font-mono text-base"
                  />

                  <div className="flex gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setRedeemingCard(null)}
                      className="btn-secondary flex-1"
                    >
                      {t('cancel')}
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary flex-1 disabled:opacity-50"
                    >
                      <Icon filled={Checkmark24Filled} size="sm" />
                      <span>{saving ? t('redeeming') : t('redeemGiftCard')}</span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ─── DRAWER 2: CREATE / EDIT SERVICE PACKAGE ─── */}
      {mounted && createPortal(
        <AnimatePresence>
          {isPackageDrawerOpen && (
            <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsPackageDrawerOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.98 }}
                transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                className="relative w-full md:max-w-lg bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl shadow-2xl z-10 flex flex-col max-h-[92vh] md:max-h-[85vh] overflow-hidden"
              >
                {/* Mobile & Tablet Drag Handle */}
                <div className="w-full pt-3 pb-1 flex md:hidden justify-center bg-[var(--bg-primary)] flex-shrink-0">
                  <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                </div>

                {/* Header */}
                <div className="w-full px-6 py-4 flex items-center justify-between flex-shrink-0 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                      {editingPackage ? t('editPackage') : t('createPackage')}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {t('packageDrawerDesc')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPackageDrawerOpen(false)}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-secondary)] transition-colors cursor-pointer"
                  >
                    <Icon filled={Dismiss24Filled} size="md" />
                  </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSavePackage} className="flex flex-col flex-1 overflow-hidden">
                  <div className="p-6 overflow-y-auto space-y-3.5 flex-1">
                    <FloatingInput
                      label={t('packageName')}
                      required
                      placeholder={t('packageNamePlaceholder')}
                      value={pkgName}
                      onChange={(e) => setPkgName(e.target.value)}
                    />

                    <CustomSelect
                      label={t('serviceCovered')}
                      value={pkgServiceName}
                      onChange={(val) => setPkgServiceName(val)}
                      options={
                        servicesList.length > 0
                          ? servicesList.map((s) => ({ value: s.name, label: `${s.name} ($${(s.priceCents / 100).toFixed(0)})` }))
                          : [
                              { value: 'Haircut & Styling', label: 'Haircut & Styling ($65)' },
                              { value: 'Balayage & Glaze', label: 'Balayage & Glaze ($180)' },
                              { value: 'Gel Manicure', label: 'Gel Manicure ($45)' },
                              { value: 'Deep Tissue Massage', label: 'Deep Tissue Massage ($110)' },
                            ]
                      }
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FloatingInput
                        label={t('totalSessions')}
                        type="number"
                        min="2"
                        max="50"
                        required
                        value={pkgTotalSessions}
                        onChange={(e) => setPkgTotalSessions(Number(e.target.value))}
                        className="font-mono"
                      />
                      <FloatingInput
                        label={t('packagePrice')}
                        type="number"
                        step="1"
                        required
                        value={pkgPrice}
                        onChange={(e) => setPkgPrice(e.target.value)}
                        className="font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <FloatingInput
                        label={t('savingsPercent')}
                        type="number"
                        min="0"
                        max="80"
                        value={pkgDiscountPercent}
                        onChange={(e) => setPkgDiscountPercent(Number(e.target.value))}
                        className="font-mono"
                      />
                      <FloatingInput
                        label={t('validityDays')}
                        type="number"
                        min="30"
                        max="730"
                        value={pkgValidityDays}
                        onChange={(e) => setPkgValidityDays(Number(e.target.value))}
                        className="font-mono"
                      />
                    </div>
                  </div>

                  {/* Side-to-Side Bottom Action Banner */}
                  <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 sm:p-5 rounded-none flex-shrink-0 z-30 flex flex-col gap-2.5">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary w-full disabled:opacity-50"
                    >
                      <Icon filled={Tag24Filled} size="sm" />
                      <span>{saving ? t('savingState') : editingPackage ? t('updatePackage') : t('createPackage')}</span>
                    </button>

                    {editingPackage && (
                      <button
                        type="button"
                        onClick={() => handleDeletePackage(editingPackage.id)}
                        className="w-full py-2.5 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-bold text-xs transition-colors cursor-pointer"
                      >
                        {t('deletePackage')}
                      </button>
                    )}
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* ─── DRAWER 3: CREATE / EDIT MEMBERSHIP TIER ─── */}
      {mounted && createPortal(
        <AnimatePresence>
          {isMembershipDrawerOpen && (
            <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMembershipDrawerOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.98 }}
                transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                className="relative w-full md:max-w-lg bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl shadow-2xl z-10 flex flex-col max-h-[92vh] md:max-h-[85vh] overflow-hidden"
              >
                {/* Mobile & Tablet Drag Handle */}
                <div className="w-full pt-3 pb-1 flex md:hidden justify-center bg-[var(--bg-primary)] flex-shrink-0">
                  <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                </div>

                {/* Header */}
                <div className="w-full px-6 py-4 flex items-center justify-between flex-shrink-0 bg-[var(--bg-primary)] border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                      {editingMembership ? t('editMembership') : t('createMembership')}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {t('membershipDrawerDesc')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsMembershipDrawerOpen(false)}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-secondary)] transition-colors cursor-pointer"
                  >
                    <Icon filled={Dismiss24Filled} size="md" />
                  </button>
                </div>

                {/* Body */}
                <form onSubmit={handleSaveMembership} className="flex flex-col flex-1 overflow-hidden">
                  <div className="p-6 overflow-y-auto space-y-3.5 flex-1">
                    <FloatingInput
                      label={t('tierName')}
                      required
                      placeholder={t('tierNamePlaceholder')}
                      value={memName}
                      onChange={(e) => setMemName(e.target.value)}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <FloatingInput
                        label={t('monthlyPrice')}
                        type="number"
                        step="1"
                        required
                        value={memPrice}
                        onChange={(e) => setMemPrice(e.target.value)}
                        className="font-mono"
                      />

                      <FloatingInput
                        label={t('servicesPerMonth')}
                        type="number"
                        min="1"
                        max="20"
                        value={memIncludedServices}
                        onChange={(e) => setMemIncludedServices(Number(e.target.value))}
                        className="font-mono"
                      />

                      <FloatingInput
                        label={t('retailDiscountPercent')}
                        type="number"
                        min="0"
                        max="50"
                        value={memDiscountRetail}
                        onChange={(e) => setMemDiscountRetail(Number(e.target.value))}
                        className="font-mono"
                      />
                    </div>

                    <FloatingTextarea
                      label={t('tierPerks')}
                      rows={3}
                      placeholder={t('tierPerksPlaceholder')}
                      value={memPerks}
                      onChange={(e) => setMemPerks(e.target.value)}
                    />
                  </div>

                  {/* Side-to-Side Bottom Action Banner */}
                  <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 sm:p-5 rounded-none flex-shrink-0 z-30 flex flex-col gap-2.5">
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary w-full disabled:opacity-50"
                    >
                      <Icon filled={Sparkle24Filled} size="sm" />
                      <span>{saving ? t('savingState') : editingMembership ? t('updateTier') : t('createMembership')}</span>
                    </button>

                    {editingMembership && (
                      <button
                        type="button"
                        onClick={() => handleDeleteMembership(editingMembership.id)}
                        className="w-full py-2.5 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 font-bold text-xs transition-colors cursor-pointer"
                      >
                        {t('deleteTier')}
                      </button>
                    )}
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
        </div>
      </div>
    </div>
  );
};

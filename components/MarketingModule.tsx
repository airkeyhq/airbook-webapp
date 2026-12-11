'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAirBookStore } from '@/lib/store';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useToast } from '@/components/Toast';
import { CustomSelect } from './CustomSelect';
import { FloatingInput, FloatingTextarea } from './FloatingInput';
import { EmptyState } from './EmptyState';
import { Icon } from '@/components/primitives/Icon';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';
import { Card } from '@/components/primitives/Card';
import { PillButton } from '@/components/primitives/PillButton';
import { Switch } from '@/components/primitives/Switch';
import { RollingNumber } from '@/components/primitives/RollingNumber';
import { Badge } from '@/components/primitives/Badge';
import { Dialog } from '@/components/primitives/Dialog';
import { ActionFooter } from '@/components/primitives/ActionFooter';
import {
  Send24Filled,
  Send24Regular,
  Sparkle24Filled,
  Star24Regular,
  Dismiss24Filled,
  Add24Filled,
  Mail24Filled,
  Mail24Regular,
  Phone24Filled,
  Phone24Regular,
  ArrowRepeatAll24Regular,
  ShieldCheckmark24Regular,
  MoreHorizontal24Filled,
} from '@fluentui/react-icons';

interface Campaign {
  id: string;
  name: string;
  channel: 'sms' | 'email' | 'both';
  audienceFilter: 'all' | 'vip' | 'lapsed' | 'new';
  recipientCount: number;
  creditsUsed: number;
  messageTemplate: string;
  status: 'draft' | 'scheduled' | 'sent';
  sentAt: string;
  createdAt: string;
}

export const MarketingModule: React.FC = () => {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const workspaceId = useAirBookStore((s) => s.workspaceId);
  const isDemoMode = useAirBookStore((s) => s.isDemoMode);

  // Marketing & Ledger States
  const [campaignsList, setCampaignsList] = useState<Campaign[]>([]);
  const [smsCreditsRemaining, setSmsCreditsRemaining] = useState<number>(50);
  const [googleReviewUrl, setGoogleReviewUrl] = useState<string>('https://g.page/r/your-business/review');
  const [autoReviewEnabled, setAutoReviewEnabled] = useState<boolean>(true);
  const [reengagementDays, setReengagementDays] = useState<number>(21);
  const [autoReengagementEnabled, setAutoReengagementEnabled] = useState<boolean>(true);
  const [totalClientsCount, setTotalClientsCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Modals & Drawers
  const [isTopUpOpen, setIsTopUpOpen] = useState(false);
  const [isCampaignDrawerOpen, setIsCampaignDrawerOpen] = useState(false);
  const [sendingCampaign, setSendingCampaign] = useState(false);
  const [buyingCredits, setBuyingCredits] = useState(false);
  const [testSmsSending, setTestSmsSending] = useState(false);
  const [reviewActionsOpen, setReviewActionsOpen] = useState(false);
  const reviewActionsRef = useRef<HTMLDivElement>(null);

  // New Campaign Form State
  const [campName, setCampName] = useState('');
  const [campAudience, setCampAudience] = useState<'all' | 'vip' | 'lapsed' | 'new'>('all');
  const [campChannel, setCampChannel] = useState<'sms' | 'email' | 'both'>('sms');
  const [campMessage, setCampMessage] = useState(
    'Hey {clientName}! We have special promotions this week at {businessName}. Tap here to reserve: {bookingUrl}'
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (reviewActionsRef.current && !reviewActionsRef.current.contains(event.target as Node)) {
        setReviewActionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Load Data
  const fetchData = async () => {
    if (isDemoMode) {
      const now = Date.now();
      setCampaignsList([
        {
          id: 'demo-camp-1',
          name: 'Weekend Glow & Blowout Flash Offer',
          channel: 'sms',
          audienceFilter: 'vip',
          recipientCount: 48,
          creditsUsed: 48,
          messageTemplate: 'Hey {clientName}! Enjoy 15% off your weekend blowout at {businessName}. Book now: {bookingUrl}',
          status: 'sent',
          sentAt: new Date(now - 2 * 86400000).toISOString(),
          createdAt: new Date(now - 2 * 86400000).toISOString(),
        },
        {
          id: 'demo-camp-2',
          name: '21-Day We Miss You Re-engagement',
          channel: 'both',
          audienceFilter: 'lapsed',
          recipientCount: 34,
          creditsUsed: 34,
          messageTemplate: 'It has been a while, {clientName}! Reserve your next chair with Ivo or Dennis: {bookingUrl}',
          status: 'sent',
          sentAt: new Date(now - 5 * 86400000).toISOString(),
          createdAt: new Date(now - 5 * 86400000).toISOString(),
        },
        {
          id: 'demo-camp-3',
          name: 'Holiday Gloss & Scalp Ritual',
          channel: 'email',
          audienceFilter: 'all',
          recipientCount: 142,
          creditsUsed: 0,
          messageTemplate: 'Treat yourself this December at {businessName}. Limited slots available: {bookingUrl}',
          status: 'scheduled',
          sentAt: new Date(now + 86400000).toISOString(),
          createdAt: new Date(now - 86400000).toISOString(),
        },
      ]);
      setSmsCreditsRemaining(418);
      setTotalClientsCount(142);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const qs = workspaceId ? `?workspaceId=${encodeURIComponent(workspaceId)}` : '';
      const [campRes, clientRes] = await Promise.all([
        fetch(`/api/campaigns${qs}`),
        fetch(`/api/clients${qs}`),
      ]);

      const [campData, clientData] = await Promise.all([
        campRes.json(),
        clientRes.json(),
      ]);

      if (campData.success) {
        setCampaignsList(campData.campaigns || []);
        setSmsCreditsRemaining(campData.smsCreditsRemaining ?? 50);
        setGoogleReviewUrl(campData.googleReviewUrl || 'https://g.page/r/your-business/review');
        setAutoReviewEnabled(campData.autoReviewEnabled ?? true);
        setReengagementDays(campData.reengagementDays ?? 21);
        setAutoReengagementEnabled(campData.autoReengagementEnabled ?? true);
      } else {
        setCampaignsList([]);
      }

      if (clientData.success && Array.isArray(clientData.clients)) {
        setTotalClientsCount(clientData.clients.length || 0);
      } else {
        setTotalClientsCount(0);
      }
    } catch (err) {
      console.error('Error fetching marketing data:', err);
      setCampaignsList([]);
      setTotalClientsCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [workspaceId, isDemoMode]);

  // Auto-Save Automation Settings
  const persistAutomationSettings = async (updates: {
    googleReviewUrl?: string;
    autoReviewEnabled?: boolean;
    reengagementDays?: number;
    autoReengagementEnabled?: boolean;
  }) => {
    try {
      const res = await fetch('/api/campaigns', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          googleReviewUrl: updates.googleReviewUrl ?? googleReviewUrl,
          autoReviewEnabled: updates.autoReviewEnabled ?? autoReviewEnabled,
          reengagementDays: updates.reengagementDays ?? Number(reengagementDays),
          autoReengagementEnabled: updates.autoReengagementEnabled ?? autoReengagementEnabled,
        }),
      });

      const data = await res.json();
      if (data.success) {
        addToast(t('settingsSaved'), 'success');
      } else {
        addToast('Failed to update automation rules.', 'error');
      }
    } catch (err) {
      addToast('Network error saving automation rules.', 'error');
    }
  };

  const handleToggleAutoReview = (val: boolean) => {
    setAutoReviewEnabled(val);
    persistAutomationSettings({ autoReviewEnabled: val });
  };

  const handleToggleAutoReengagement = (val: boolean) => {
    setAutoReengagementEnabled(val);
    persistAutomationSettings({ autoReengagementEnabled: val });
  };

  const handleChangeReengagementDays = (days: number) => {
    setReengagementDays(days);
    persistAutomationSettings({ reengagementDays: days });
  };

  // Top Up SMS Credits Pack
  const handleBuyCredits = async (credits: number, priceDollars: number) => {
    try {
      setBuyingCredits(true);
      const res = await fetch('/api/campaigns/credits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          creditsAmount: credits,
          amountCents: priceDollars * 100,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSmsCreditsRemaining(data.newBalance);
        setIsTopUpOpen(false);
        addToast(t('creditsAddedSuccess'), 'success');
      } else {
        addToast(data.error || 'Failed to purchase SMS credits.', 'error');
      }
    } catch (err) {
      addToast('Network error purchasing credits.', 'error');
    } finally {
      setBuyingCredits(false);
    }
  };

  // Launch Broadcast Campaign
  const handleLaunchCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!campName.trim()) {
      addToast('Please enter a campaign name.', 'error');
      return;
    }

    const recipientCount = getAudienceCount(campAudience);
    const requiredSmsCredits = (campChannel === 'sms' || campChannel === 'both') ? recipientCount * smsSegments : 0;

    if (requiredSmsCredits > smsCreditsRemaining) {
      addToast(t('insufficientCredits'), 'error');
      return;
    }

    try {
      setSendingCampaign(true);
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: campName,
          channel: campChannel,
          audienceFilter: campAudience,
          messageTemplate: campMessage,
          recipientCount,
        }),
      });

      const data = await res.json();
      if (data.success && data.campaign) {
        setCampaignsList((prev) => [data.campaign, ...prev]);
        setSmsCreditsRemaining(data.smsCreditsRemaining);
        setIsCampaignDrawerOpen(false);
        setCampName('');
        addToast(t('campaignSentSuccess'), 'success');
      } else {
        addToast(data.error || 'Failed to send campaign.', 'error');
      }
    } catch (err) {
      addToast('Network error launching broadcast campaign.', 'error');
    } finally {
      setSendingCampaign(false);
    }
  };

  // Send Test Review SMS
  const handleSendTestReviewSms = async () => {
    try {
      setTestSmsSending(true);
      const res = await fetch('/api/notifications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'sms',
          recipient: '+1 (555) 234-5678',
          message: `Thank you for choosing us! We hope you enjoyed your service. Could you take 30 seconds to leave us a 5-star Google review? ${googleReviewUrl}`,
        }),
      });

      const data = await res.json();
      if (data.success) {
        addToast(t('testSmsSent'), 'success');
      }
    } catch (err) {
      console.warn('Test notification error:', err);
    } finally {
      setTimeout(() => setTestSmsSending(false), 1000);
    }
  };

  // Audience Count Resolution
  const getAudienceCount = (filter: 'all' | 'vip' | 'lapsed' | 'new') => {
    if (filter === 'all') return totalClientsCount;
    if (filter === 'vip') return Math.max(5, Math.round(totalClientsCount * 0.25));
    if (filter === 'lapsed') return Math.max(8, Math.round(totalClientsCount * 0.4));
    return Math.max(4, Math.round(totalClientsCount * 0.15));
  };

  // Estimated SMS segments calculation
  const previewText = campMessage
    .replace('{clientName}', 'Sarah')
    .replace('{businessName}', 'AirBook Salon')
    .replace('{bookingUrl}', 'getairbook.com/book/demo')
    .replace('{staffName}', 'Elena');

  const charCount = previewText.length;
  const smsSegments = Math.ceil(charCount / 160) || 1;
  const requiredCredits = (campChannel === 'sms' || campChannel === 'both') ? getAudienceCount(campAudience) * smsSegments : 0;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ModuleHeader
        items={[{ label: 'AI Marketing' }]}
        right={
          campaignsList.length > 0 ? (
            <PillButton
              variant="primary"
              size="md"
              onClick={() => setIsCampaignDrawerOpen(true)}
            >
              <Icon filled={Add24Filled} size="sm" />
              <span>{t('newBroadcastCampaign')}</span>
            </PillButton>
          ) : null
        }
      />
      <div className="flex-1 overflow-y-auto p-4">
        <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-6">

      {/* ─── SECTION 2: UNIFORM METRICS & BALANCE RIBBON ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {/* Metric 1: SMS Credits Balance */}
        <Card
          variant="envelope"
          trayHeader={
            <div className="flex items-center gap-2">
              <Icon regular={Phone24Regular} size="sm" tone="secondary" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)]">
                {t('smsCreditsBalance')}
              </span>
            </div>
          }
        >
          <div className="flex items-center justify-between">
            <p className="text-3xl font-extrabold text-[var(--text-primary)] font-mono">
              <RollingNumber value={smsCreditsRemaining} />
            </p>
            <PillButton onClick={() => setIsTopUpOpen(true)}>
              <Icon filled={Add24Filled} size="sm" className="w-3.5 h-3.5" />
              <span>{t('topUpBtn')}</span>
            </PillButton>
          </div>
        </Card>

        {/* Metric 2: Email Marketing Engine */}
        <Card
          variant="envelope"
          trayHeader={
            <div className="flex items-center gap-2">
              <Icon regular={Mail24Regular} size="sm" tone="secondary" />
              <span className="text-[10px] uppercase font-bold tracking-wider text-[var(--text-secondary)]">
                {t('emailMarketing')}
              </span>
            </div>
          }
        >
          <div className="flex items-baseline justify-between">
            <p className="text-3xl font-extrabold text-[var(--text-primary)]">
              {t('unlimited')}
            </p>
            <span className="text-xs font-bold text-[var(--text-muted)]">
              {t('zeroPerMessage')}
            </span>
          </div>
        </Card>
      </div>

      {/* ─── SECTION 3: STRUCTURED AUTOMATED RETENTION TRIGGERS ─── */}
      <Card
        variant="envelope-flush"
        innerClassName="divide-y divide-[var(--border-subtle)] overflow-visible"
        trayHeader={
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
              {t('automatedTriggers')}
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {t('platformProtectionDesc')}
            </p>
          </div>
        }
      >
          {/* Trigger 1: 5-Star Google Reviews */}
          <div className="p-4 sm:p-5 space-y-3 rounded-t-3xl relative z-20 hover:bg-black/[0.01] dark:hover:bg-white/[0.01] transition-colors">
            {/* Top Row: Icon + Title & Description (Left) vs Toggle Switch (Right) */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 text-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                  <Icon regular={Star24Regular} size="md" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold text-[var(--text-primary)]">
                    {t('googleReviewTrigger')}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 max-w-xl">
                    {t('googleReviewTriggerDesc')}
                  </p>
                </div>
              </div>

              <Switch
                checked={autoReviewEnabled}
                onChange={handleToggleAutoReview}
              />
            </div>

            {/* Vertically Stacked Controls Row: Input + 3-Dots */}
            <div className="sm:pl-[54px] flex items-center gap-2">
              <FloatingInput
                label="Google Review URL"
                type="url"
                value={googleReviewUrl}
                onChange={(e) => setGoogleReviewUrl(e.target.value)}
                onBlur={() => persistAutomationSettings({ googleReviewUrl })}
                placeholder="https://g.page/r/your-id/review"
                containerClassName="flex-1 max-w-md"
                className="font-mono"
              />

              {/* 3-Dots Action Popover */}
              <div ref={reviewActionsRef} className="relative flex-shrink-0">
                <PillButton
                  iconOnly
                  size="sm"
                  onClick={() => setReviewActionsOpen(!reviewActionsOpen)}
                  active={reviewActionsOpen}
                  aria-label={t('moreActions')}
                >
                  <Icon filled={MoreHorizontal24Filled} size="sm" />
                </PillButton>

                <AnimatePresence>
                  {reviewActionsOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -4 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -4 }}
                      transition={{ duration: 0.1 }}
                      className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1.5 min-w-[150px] whitespace-nowrap bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-2xl shadow-xl p-1.5 z-30 flex flex-col gap-0.5"
                    >
                      <button
                        type="button"
                        disabled={testSmsSending}
                        onClick={() => {
                          setReviewActionsOpen(false);
                          handleSendTestReviewSms();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer text-left"
                      >
                        <Icon filled={Send24Filled} size="sm" tone="primary" className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{testSmsSending ? t('sendingTestState') : t('sendTestSms')}</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Trigger 2: Lapsed Client Re-Engagement */}
          <div className="p-4 sm:p-5 space-y-3 rounded-b-3xl relative z-10 hover:bg-black/[0.01] dark:hover:bg-white/[0.01] transition-colors">
            {/* Top Row: Icon + Title & Description (Left) vs Toggle Switch (Right) */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0 flex-1">
                <div className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 text-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                  <Icon regular={ArrowRepeatAll24Regular} size="md" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-extrabold text-[var(--text-primary)]">
                    {t('reengagementTrigger')}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 max-w-xl">
                    {t('reengagementTriggerDesc')}
                  </p>
                </div>
              </div>

              <Switch
                checked={autoReengagementEnabled}
                onChange={handleToggleAutoReengagement}
              />
            </div>

            {/* Vertically Stacked Controls Row: CustomSelect */}
            <div className="sm:pl-[54px] relative z-20">
              <div className="w-full sm:max-w-xs">
                <CustomSelect
                  value={String(reengagementDays)}
                  onChange={(val) => handleChangeReengagementDays(Number(val))}
                  options={[
                    { value: '14', label: t('days14') },
                    { value: '21', label: t('days21') },
                    { value: '30', label: t('days30') },
                    { value: '60', label: t('days60') },
                  ]}
                />
              </div>
            </div>
          </div>
      </Card>

      {/* ─── SECTION 4: SENT CAMPAIGNS HISTORY ─── */}
      {campaignsList.length === 0 ? (
        <EmptyState
          icon={Send24Regular}
          title={t('noCampaignsFound')}
          description={t('noCampaignsSub')}
          action={{
            label: t('newBroadcastCampaign'),
            onClick: () => setIsCampaignDrawerOpen(true),
            icon: Add24Filled,
          }}
        />
      ) : (
        <Card
          variant="envelope-flush"
          innerClassName="divide-y divide-[var(--border-subtle)]"
          trayHeader={
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-primary)]">
                {t('sentCampaigns')}
              </h3>
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                {t('totalDispatches').replace('{count}', String(campaignsList.length))}
              </span>
            </div>
          }
        >
            {campaignsList.map((camp) => (
              <div
                key={camp.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 text-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                    {camp.channel === 'sms' ? (
                      <Icon regular={Phone24Regular} size="md" />
                    ) : camp.channel === 'email' ? (
                      <Icon regular={Mail24Regular} size="md" />
                    ) : (
                      <Icon regular={Send24Regular} size="md" />
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-xs font-extrabold text-[var(--text-primary)]">{camp.name}</h4>
                      <Badge variant="subtle" size="xs">
                        {camp.channel.toUpperCase()}
                      </Badge>
                      <Badge variant="success" size="xs">
                        {t('deliveredStatus')}
                      </Badge>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                      &quot;{camp.messageTemplate}&quot;
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 w-full sm:w-auto border-t sm:border-t-0 border-[var(--border-subtle)] pt-2.5 sm:pt-0 text-left sm:text-right">
                  <div>
                    <p className="text-xs font-extrabold text-[var(--text-primary)]">
                      {t('recipientsCountLabel').replace('{count}', String(camp.recipientCount))}
                    </p>
                    <p className="text-[10px] text-[var(--text-muted)] font-mono mt-0.5">
                      {t('creditsUsedCount').replace('{count}', String(camp.creditsUsed))} · {new Date(camp.sentAt || camp.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </Card>
      )}

      {/* ─── MODAL: NEW BROADCAST CAMPAIGN ─── */}
      <Dialog
        open={isCampaignDrawerOpen}
        onClose={() => setIsCampaignDrawerOpen(false)}
        title={t('newBroadcastCampaign')}
      >
        <form onSubmit={handleLaunchCampaign} className="space-y-4">
          <FloatingInput
            label={t('campaignName')}
            type="text"
            required
            placeholder={t('vipCampaignPlaceholder')}
            value={campName}
            onChange={(e) => setCampName(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <CustomSelect
              label={t('targetAudience')}
              value={campAudience}
              onChange={(val) => setCampAudience(val as any)}
              options={[
                { value: 'all', label: t('audienceAll', { count: totalClientsCount }) },
                { value: 'vip', label: t('audienceVip', { count: Math.max(5, Math.round(totalClientsCount * 0.25)) }) },
                { value: 'lapsed', label: t('audienceLapsed', { count: Math.max(8, Math.round(totalClientsCount * 0.4)) }) },
                { value: 'new', label: t('audienceNew', { count: Math.max(4, Math.round(totalClientsCount * 0.15)) }) },
              ]}
            />

            <CustomSelect
              label={t('campaignChannel')}
              value={campChannel}
              onChange={(val) => setCampChannel(val as any)}
              options={[
                { value: 'sms', label: t('channelSms') },
                { value: 'email', label: `${t('channelEmail')} (${t('freeLabel')})` },
                { value: 'both', label: t('channelBoth') },
              ]}
            />
          </div>

          <div className="space-y-1.5">
            <FloatingTextarea
              label={`${t('messageComposer')} · ${t('charCount', { chars: charCount, segments: smsSegments })}`}
              rows={3}
              required
              highlightVariables
              value={campMessage}
              onChange={(e) => setCampMessage(e.target.value)}
            />

            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {['{clientName}', '{businessName}', '{bookingUrl}', '{staffName}'].map((tag) => (
                <PillButton
                  key={tag}
                  size="sm"
                  onClick={() => setCampMessage((prev) => `${prev} ${tag}`)}
                  className="font-mono !bg-sky-500/10 !text-sky-600 dark:!text-sky-400 hover:!bg-sky-500/20"
                >
                  + {tag}
                </PillButton>
              ))}
            </div>
          </div>

          {/* Smartphone Live Preview Simulator */}
          <Card
            variant="envelope"
            trayHeader={
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--text-secondary)]">
                {t('smartphonePreview')}
              </span>
            }
          >
            <div className="flex flex-col items-end">
              <div className="px-4 py-2.5 rounded-[18px] rounded-br-[4px] bg-[#2BB5FF] text-white text-xs font-medium max-w-sm shadow-sm">
                <p className="leading-relaxed">{previewText}</p>
              </div>
              <p className="text-[10px] text-[var(--text-muted)] mt-1 pr-1">{t('deliveredViaAirbookEngine')}</p>
            </div>
          </Card>

          <ActionFooter
            bordered
            className="-mx-6 -mb-6"
            leading={
              <div>
                <p className="text-xs font-extrabold text-[var(--text-primary)]">
                  {requiredCredits > 0 ? t('creditsRequired', { count: requiredCredits }) : t('freeEmailDispatch')}
                </p>
                <p className="text-[10px] text-[var(--text-secondary)] font-mono">
                  {t('currentBalanceCredits').replace('{count}', String(smsCreditsRemaining))}
                </p>
              </div>
            }
            primaryLabel={sendingCampaign ? t('dispatchingState') : t('launchCampaign')}
            primaryLoading={sendingCampaign}
            onPrimaryClick={() => {}}
          />
        </form>
      </Dialog>

      {/* ─── MODAL: TOP UP SMS CREDITS (Portaled) ─── */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isTopUpOpen && (
              <div className="fixed inset-0 z-[300] flex items-end md:items-center justify-center p-0 md:p-4">
                {/* Full-Screen Backdrop Dimming Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsTopUpOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-md"
                />

                {/* Mobile Bottom Sheet / Desktop Centered Modal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative w-full md:max-w-md bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl p-6 shadow-2xl z-10 space-y-4 max-h-[92vh] md:max-h-[85vh] overflow-y-auto"
                >
                  {/* Mobile Drag Handle */}
                  <div className="w-full pt-1 pb-1 flex md:hidden justify-center bg-transparent flex-shrink-0">
                    <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                        {t('topUpCredits')}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        {t('prepaidDebtProtectionDesc')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsTopUpOpen(false)}
                      className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 transition-colors flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
                      aria-label={t('close')}
                    >
                      <Icon filled={Dismiss24Filled} size="sm" />
                    </button>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    {[
                      { credits: 250, price: 5, label: t('pack250'), badge: t('packStarter') },
                      { credits: 1000, price: 18, label: t('pack1000'), badge: t('packMostPopular') },
                      { credits: 5000, price: 75, label: t('pack5000'), badge: t('packBestValue') },
                    ].map((pack) => (
                      <button
                        key={pack.credits}
                        type="button"
                        disabled={buyingCredits}
                        onClick={() => handleBuyCredits(pack.credits, pack.price)}
                        className="w-full p-4 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-[var(--border-subtle)] text-left flex items-center justify-between transition-all cursor-pointer group"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-[var(--text-primary)]">
                              {t('smsCreditsLabel').replace('{count}', pack.credits.toLocaleString())}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[var(--text-secondary)] text-[10px] font-extrabold uppercase">
                              {pack.badge}
                            </span>
                          </div>
                          <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 font-mono">
                            ${pack.price}.00 USD
                          </p>
                        </div>

                        <div className="px-3.5 py-1.5 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-extrabold shadow-xs">
                          {t('buyButton')}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                    <strong>{t('zeroDebtGuarantee')}:</strong> {t('zeroPlatformDebtNotice')}
                  </div>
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

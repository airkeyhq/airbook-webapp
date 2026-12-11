'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { translations } from '@/lib/i18n/translations';
import { useAirBookStore } from '@/lib/store';
import { useToast } from '@/components/Toast';
import { EmptyState } from '@/components/EmptyState';
import { DataTable } from '@/components/DataTable';
import { FloatingInput, FloatingTextarea } from '@/components/FloatingInput';
import { Icon } from '@/components/primitives/Icon';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';
import { PillButton } from '@/components/primitives/PillButton';
import { SearchInput } from '@/components/primitives/SearchInput';
import { Card } from '@/components/primitives/Card';
import { Badge } from '@/components/primitives/Badge';
import { StatCard } from '@/components/StatCard';
import {
  Add24Filled,
  Dismiss24Filled,
  Save24Filled,
  Person24Filled,
  Person24Regular,
  Mail24Regular,
  Phone24Regular,
  ChevronRight24Regular,
  Search24Regular,
  Tag24Regular,
  Note24Regular,
  People24Regular,
  Money24Regular,
  Sparkle24Regular,
  ShieldCheckmark24Regular,
} from '@fluentui/react-icons';
import { getAvatarUrl } from '@/lib/avatars';
import { ClientNotesModal, CustomSpecItem, ClientPhotoItem } from '@/components/ClientNotesModal';
import { findDuplicateClientGroups } from '@/lib/client-duplicates';
import { DuplicateClientsBanner } from '@/components/DuplicateClientsBanner';

export interface ClientItem {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  avatarUrl?: string;
  totalVisits: number;
  totalSpentCents: number;
  walletBalanceCents?: number;
  noShowCount?: number;
  notes?: string;
  preferences?: string;
  allergies?: string;
  tags?: string[];
  customSpecs?: CustomSpecItem[];
  photos?: ClientPhotoItem[];
  isKycVerified?: boolean;
}

export const ClientsModule: React.FC = () => {
  const { t, language } = useTranslation();
  const specLabels = translations[language];
  const { addToast } = useToast();
  const [clients, setClients] = useState<ClientItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<ClientItem | null>(null);

  // Search & Tag Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Form State for Add Client Modal
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [preferences, setPreferences] = useState('');
  const [allergies, setAllergies] = useState('');
  const [initialTag, setInitialTag] = useState('VIP');
  const [submitting, setSubmitting] = useState(false);

  const isDemoMode = useAirBookStore((s) => s.isDemoMode);
  const workspaceId = useAirBookStore((s) => s.workspaceId);

  const DEMO_CLIENTS: ClientItem[] = useMemo(
    () => [
      {
        id: 'cli-1',
        name: 'Mikael from Amie',
        email: 'mikael@example.com',
        phone: '+1 (555) 234-5678',
        totalVisits: 14,
        totalSpentCents: 105000,
        tags: ['VIP', 'Regular'],
        notes: 'Prefers quiet morning sessions and precision cuts.',
        customSpecs: [
          { id: 'mikael-fade', label: specLabels.specBarberFade, value: '#0.5 → #2' },
        ],
        isKycVerified: true,
      },
      {
        id: 'cli-2',
        name: 'Agnes x Dennis',
        email: 'agnes@example.com',
        phone: '+1 (555) 876-5432',
        totalVisits: 8,
        totalSpentCents: 176000,
        tags: ['VIP', 'Spa Member'],
        notes: 'Consultation for wellness glow and HydraFacial.',
        customSpecs: [
          { id: 'agnes-treatment', label: specLabels.specSpaTreatment, value: 'HydraFacial Deluxe · 45 min' },
        ],
        isKycVerified: true,
      },
      {
        id: 'cli-3',
        name: 'Ivo Silva',
        email: 'ivo@example.com',
        phone: '+1 (555) 345-6789',
        totalVisits: 6,
        totalSpentCents: 96000,
        tags: ['Regular'],
        notes: 'Focus on skin hydration and recovery therapy.',
        customSpecs: [
          { id: 'ivo-treatment', label: specLabels.specSpaTreatment, value: 'HydraFacial Signature · 30 min' },
          { id: 'ivo-skin', label: specLabels.specSpaSkinType, value: 'III' },
        ],
        isKycVerified: true,
      },
      {
        id: 'cli-4',
        name: 'Kim Nguyen',
        email: 'kim@example.com',
        phone: '+1 (555) 987-6543',
        totalVisits: 3,
        totalSpentCents: 39000,
        tags: ['New Client'],
        notes: 'Deep tissue therapy focus on neck & shoulders.',
        isKycVerified: false,
      },
      {
        id: 'cli-5',
        name: 'Sarah Jenkins',
        email: 'sarah.j@example.com',
        phone: '+1 (555) 456-7890',
        totalVisits: 5,
        totalSpentCents: 42000,
        tags: ['Regular'],
        notes: 'Balayage & precision styling.',
        customSpecs: [
          { id: 'sarah-formula', label: specLabels.specHairFormula, value: 'Redken Shades EQ 09P + 09V (1:1)' },
          { id: 'sarah-developer', label: specLabels.specHairDeveloper, value: 'Shades EQ Processing Solution (1:1)' },
          { id: 'sarah-processing', label: specLabels.specHairProcessing, value: '20 min' },
        ],
        isKycVerified: true,
      },
    ],
    [specLabels]
  );

  const fetchClients = async () => {
    if (isDemoMode) return;
    try {
      setLoading(true);
      const url = workspaceId ? `/api/clients?workspaceId=${encodeURIComponent(workspaceId)}` : '/api/clients';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success && Array.isArray(data.clients)) {
        setClients(data.clients);
      } else {
        setClients([]);
      }
    } catch (err) {
      console.warn('Failed to load clients from DB:', err);
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isDemoMode) {
      setClients(DEMO_CLIENTS);
      setLoading(false);
    } else {
      fetchClients();
    }
  }, [isDemoMode, workspaceId, DEMO_CLIENTS]);

  // Compute Unique Tags from Clients
  const allUniqueTags = useMemo(() => {
    const set = new Set<string>();
    clients.forEach((c) => (c.tags || []).forEach((tag) => set.add(tag)));
    return ['All', ...Array.from(set)];
  }, [clients]);

  // Filtered Clients
  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const matchesSearch =
        !searchQuery.trim() ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone?.includes(searchQuery) ||
        (c.notes && c.notes.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (c.preferences && c.preferences.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTag = selectedTag === 'All' || (c.tags && c.tags.includes(selectedTag));

      return matchesSearch && matchesTag;
    });
  }, [clients, searchQuery, selectedTag]);

  // Aggregate Stats
  const totalClientsCount = clients.length;
  const totalLifetimeRevenue = clients.reduce((acc, c) => acc + (c.totalSpentCents || 0), 0) / 100;
  const avgSpendPerClient = totalClientsCount > 0 ? totalLifetimeRevenue / totalClientsCount : 0;
  const vipCount = clients.filter((c) => (c.tags || []).includes('VIP') || (c.tags || []).includes('VIP Elite')).length;

  // Duplicate Clients Detection (Estancia Pattern)
  const duplicateGroups = useMemo(() => {
    return findDuplicateClientGroups(clients);
  }, [clients]);

  const handleAddClient = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (!fullName) return;

    try {
      setSubmitting(true);
      const res = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workspaceId: workspaceId || undefined,
          name: fullName,
          email: email.trim() || undefined,
          phone: phone.trim() || undefined,
          notes: notes.trim() || undefined,
          preferences: preferences.trim() || undefined,
          allergies: allergies.trim() || undefined,
          tags: initialTag ? [initialTag] : [],
        }),
      });

      const data = await res.json();
      if (data.success) {
        if (data.client) {
          setClients((prev) => [data.client, ...prev]);
        }
        setIsAddModalOpen(false);
        setFirstName('');
        setLastName('');
        setEmail('');
        setPhone('');
        setNotes('');
        setPreferences('');
        setAllergies('');
        addToast(t('savedToProfile'), 'success');
        fetchClients();
      } else {
        addToast(data.error || 'Failed to create client.', 'error');
      }
    } catch (err) {
      console.error('Failed to create client:', err);
      addToast('Network error while creating client.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ModuleHeader
        items={[{ label: 'Client CRM' }]}
        right={
          clients.length > 0 ? (
            <PillButton
              variant="primary"
              size="md"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Icon filled={Add24Filled} size="sm" />
              <span>{t('addClient')}</span>
            </PillButton>
          ) : null
        }
      />
      <div className="flex-1 overflow-y-auto p-4">
        <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-6">

      {/* Quick Metrics Header Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <StatCard
          title={t('metricTotalClients')}
          value={totalClientsCount}
          icon={<Icon regular={People24Regular} size="sm" tone="secondary" />}
        />

        <StatCard
          title={t('metricVipMembers')}
          value={vipCount}
          icon={<Icon regular={Sparkle24Regular} size="sm" tone="secondary" />}
        />

        <StatCard
          title={t('metricTotalRevenue')}
          value={totalLifetimeRevenue.toFixed(0)}
          prefix="$"
          icon={<Icon regular={Money24Regular} size="sm" tone="secondary" />}
        />

        <StatCard
          title={t('metricAvgLifetimeValue')}
          value={avgSpendPerClient.toFixed(0)}
          prefix="$"
          icon={<Icon regular={Tag24Regular} size="sm" tone="secondary" />}
        />
      </div>

      {/* Duplicate Clients Detection & Review Banner (Estancia Pattern) */}
      {!loading && duplicateGroups.length > 0 && (
        <DuplicateClientsBanner
          groups={duplicateGroups}
          currency="USD"
          isDemoMode={isDemoMode}
          onMergeSuccess={fetchClients}
          onLocalMerge={(targetId, sourceIds) => {
            setClients((prev) => {
              const target = prev.find((c) => c.id === targetId);
              if (!target) return prev;
              const sources = prev.filter((c) => sourceIds.includes(c.id));
              const mergedVisits = (target.totalVisits || 0) + sources.reduce((sum, s) => sum + (s.totalVisits || 0), 0);
              const mergedSpent = (target.totalSpentCents || 0) + sources.reduce((sum, s) => sum + (s.totalSpentCents || 0), 0);
              const mergedTags = Array.from(new Set([...(target.tags || []), ...sources.flatMap((s) => s.tags || [])]));
              const updatedTarget: ClientItem = {
                ...target,
                totalVisits: mergedVisits,
                totalSpentCents: mergedSpent,
                tags: mergedTags,
              };
              return prev.filter((c) => !sourceIds.includes(c.id)).map((c) => (c.id === targetId ? updatedTarget : c));
            });
          }}
        />
      )}

      {/* Catalog Group: Filter + Clients List / Empty State */}
      <div className="space-y-3.5">
        {loading && (
          <div className="space-y-3.5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex items-center justify-between gap-4 shadow-xs animate-pulse"
              >
                <div className="flex items-center gap-3.5 w-full">
                  <div className="w-12 h-12 rounded-2xl bg-black/10 dark:bg-white/10 flex-shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-4 w-36 rounded-lg bg-black/10 dark:bg-white/10" />
                    <div className="h-3 w-48 rounded-lg bg-black/5 dark:bg-white/5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && clients.length === 0 && (
          <EmptyState
            icon={Person24Regular}
            title={t('noClients')}
            description={t('noClientsSub')}
            action={{
              label: t('addClient'),
              onClick: () => setIsAddModalOpen(true),
              icon: Add24Filled,
            }}
          />
        )}

        {!loading && clients.length > 0 && (
          <DataTable
            data={clients}
            getRowKey={(cli) => cli.id}
            views={["table", "cards"]}
            defaultView="table"
            searchable
            searchPlaceholder={t("searchClientsPlaceholder")}
            columnVisibility
            filters={
              allUniqueTags.length > 1
                ? [
                    {
                      id: "tag",
                      label: t("filterByTag") || "Tag",
                      type: "select",
                      options: allUniqueTags.filter((tag) => tag !== "All"),
                    },
                  ]
                : undefined
            }
            filterRow={(cli, activeFilters) =>
              activeFilters.every((f) => {
                if (f.id === "tag") return (cli.tags || []).includes(f.value || "");
                return true;
              })
            }
            onRowClick={(cli) => setSelectedClient(cli)}
            columns={[
              {
                key: "name",
                header: "Client",
                sortable: true,
                sortValue: (cli) => cli.name,
                render: (cli) => {
                  const avatarSrc = cli.avatarUrl || getAvatarUrl(cli.name);
                  return (
                    <div className="flex items-center gap-3">
                      <img
                        src={avatarSrc}
                        alt={cli.name}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0 border border-[var(--border-subtle)]"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                          {cli.name}
                        </div>
                        {cli.preferences && (
                          <div className="text-[11px] text-[var(--text-secondary)] italic truncate max-w-[200px]">
                            &quot;{cli.preferences}&quot;
                          </div>
                        )}
                      </div>
                    </div>
                  );
                },
              },
              {
                key: "contact",
                header: "Contact",
                render: (cli) => (
                  <div className="space-y-0.5 text-xs text-[var(--text-secondary)]">
                    {cli.email && (
                      <div className="flex items-center gap-1 truncate max-w-[200px]">
                        <Icon regular={Mail24Regular} size="xs" className="opacity-70 flex-shrink-0" />
                        <span className="truncate">{cli.email}</span>
                      </div>
                    )}
                    {cli.phone && (
                      <div className="flex items-center gap-1 truncate">
                        <Icon regular={Phone24Regular} size="xs" className="opacity-70 flex-shrink-0" />
                        <span>{cli.phone}</span>
                      </div>
                    )}
                  </div>
                ),
              },
              {
                key: "tags",
                header: "Tags",
                render: (cli) => (
                  <div className="flex flex-wrap gap-1">
                    {(cli.tags || []).slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="subtle" size="xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ),
              },
              {
                key: "visits",
                header: t("visits") || "Visits",
                sortable: true,
                sortValue: (cli) => cli.totalVisits || 0,
                render: (cli) => (
                  <span className="text-xs font-mono font-bold text-[var(--text-primary)]">
                    {cli.totalVisits || 0}
                  </span>
                ),
              },
              {
                key: "spent",
                header: "Total Spent",
                sortable: true,
                sortValue: (cli) => cli.totalSpentCents || 0,
                render: (cli) => (
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    ${((cli.totalSpentCents || 0) / 100).toFixed(0)}
                  </span>
                ),
              },
              {
                key: "actions",
                header: "",
                align: "right",
                render: () => (
                  <Icon regular={ChevronRight24Regular} size="sm" tone="muted" />
                ),
              },
            ]}
          />
        )}
      </div>

      {/* Client Profile & Technical Specs Drawer */}
      <ClientNotesModal
        isOpen={!!selectedClient}
        onClose={() => {
          setSelectedClient(null);
          fetchClients();
        }}
        clientId={selectedClient?.id}
        clientName={selectedClient?.name}
        clientEmail={selectedClient?.email}
        clientPhone={selectedClient?.phone}
        totalVisits={selectedClient?.totalVisits}
        totalSpentCents={selectedClient?.totalSpentCents}
        walletBalanceCents={selectedClient?.walletBalanceCents}
        noShowCount={selectedClient?.noShowCount}
        initialNotes={selectedClient?.notes || ''}
        preferences={selectedClient?.preferences || ''}
        allergies={selectedClient?.allergies || ''}
        tags={selectedClient?.tags || []}
        customSpecs={selectedClient?.customSpecs || []}
        photos={selectedClient?.photos || []}
        isKycVerified={selectedClient?.isKycVerified}
        onClientUpdated={fetchClients}
      />

      {/* Add Client Modal (Portaled to document.body) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isAddModalOpen && (
              <div className="fixed inset-0 z-[250] flex items-end md:items-center justify-center p-0 md:p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsAddModalOpen(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, y: 30, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 30, scale: 0.98 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                  className="relative w-full md:max-w-lg bg-[var(--bg-primary)] border-t md:border border-[var(--border-subtle)] rounded-t-[32px] md:rounded-3xl rounded-b-none md:rounded-b-3xl shadow-2xl z-10 flex flex-col max-h-[92vh] md:max-h-[85vh] overflow-hidden"
                >
                  <form onSubmit={handleAddClient} className="flex flex-col h-full min-h-0 overflow-hidden">
                    {/* Mobile & Tablet Drag Handle */}
                    <div className="w-full pt-3 pb-1 flex md:hidden justify-center bg-[var(--bg-primary)] flex-shrink-0">
                      <div className="w-12 h-1.5 rounded-full bg-black/20 dark:bg-white/20" />
                    </div>

                    {/* Header Edge-to-Edge Bar */}
                    <div className="w-full px-6 py-4 flex items-center justify-between flex-shrink-0 bg-[var(--bg-primary)]">
                      <h3 className="text-base font-extrabold text-[var(--text-primary)]">{t('addClient')}</h3>
                      <button
                        type="button"
                        onClick={() => setIsAddModalOpen(false)}
                        className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-secondary)] transition-colors cursor-pointer"
                      >
                        <Icon filled={Dismiss24Filled} size="md" />
                      </button>
                    </div>
                    <div className="w-full h-[1px] bg-[var(--border-subtle)] flex-shrink-0" />

                    {/* Form Body */}
                    <div className="p-5 sm:p-6 overflow-y-auto space-y-3.5 flex-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <FloatingInput
                          label={t('firstName')}
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder={t('firstNamePlaceholder')}
                        />

                        <FloatingInput
                          label={t('lastName')}
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder={t('lastNamePlaceholder')}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <FloatingInput
                          label={t('email')}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t('clientEmailPlaceholder')}
                        />

                        <FloatingInput
                          label={t('phoneNumber')}
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(555) 019-2834"
                        />
                      </div>

                      <FloatingInput
                        label={t('preferencesTitle')}
                        type="text"
                        value={preferences}
                        onChange={(e) => setPreferences(e.target.value)}
                        placeholder="e.g. Early morning slots, sparkling water, quiet session"
                      />

                      <FloatingTextarea
                        label={t('notes')}
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Initial consultation notes, service goals, technical specs..."
                      />
                    </div>

                    {/* Side-to-Side Bottom Action Banner */}
                    <div className="w-full border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 md:p-5 flex-shrink-0 z-30">
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="submit"
                        disabled={submitting}
                        className="btn-primary w-full disabled:opacity-50"
                      >
                        <Icon filled={Save24Filled} size="sm" />
                        <span>{submitting ? t('saving') : t('save')}</span>
                      </motion.button>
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


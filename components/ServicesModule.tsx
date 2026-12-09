'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { useToast } from './Toast';
import { EmptyState } from './EmptyState';
import { DataTable } from './DataTable';
import { FloatingInput } from './FloatingInput';
import { useAirBookStore } from '@/lib/store';
import { Icon } from '@/components/primitives/Icon';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';
import { PillButton } from '@/components/primitives/PillButton';
import { ToggleGroup } from '@/components/primitives/ToggleGroup';
import { SearchInput } from '@/components/primitives/SearchInput';
import { ActionFooter } from '@/components/primitives/ActionFooter';
import { Switch } from '@/components/primitives/Switch';
import { StatCard } from '@/components/StatCard';
import { Card } from '@/components/primitives/Card';
import { Badge } from '@/components/primitives/Badge';
import {
  Add24Filled,
  Dismiss24Filled,
  Clock24Regular,
  Money24Regular,
  Tag24Regular,
  Edit24Filled,
  Delete24Filled,
  CheckmarkCircle24Regular,
} from '@fluentui/react-icons';

interface ServiceItem {
  id: string;
  name: string;
  category: string;
  durationMinutes: number;
  priceCents: number;
  depositCents?: number;
  colorTag?: string;
  isActive?: boolean;
}

const COLOR_TAGS = ['#00C7BE', '#007AFF', '#AF52DE', '#FF9500', '#FF2D55', '#34C759'];

export const ServicesModule: React.FC = () => {
  const { t } = useTranslation();
  const { addToast } = useToast();
  const [serviceList, setServiceList] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Hair');
  const [price, setPrice] = useState('75');
  const [duration, setDuration] = useState('45');
  const [deposit, setDeposit] = useState('15');
  const [colorTag, setColorTag] = useState('#00C7BE');
  const [isActive, setIsActive] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Smart Dynamic Pricing State
  const [peakPricingEnabled, setPeakPricingEnabled] = useState(true);
  const [weekendSurgePercent, setWeekendSurgePercent] = useState('15');
  const [offPeakDiscountPercent, setOffPeakDiscountPercent] = useState('10');

  const isDemoMode = useAirBookStore((s) => s.isDemoMode);
  const workspaceId = useAirBookStore((s) => s.workspaceId);
  const demoServices = useAirBookStore((s) => s.services);

  const openAddModal = () => {
    setEditingService(null);
    setName('');
    setCategory('Hair');
    setPrice('75');
    setDuration('45');
    setDeposit('15');
    setColorTag('#00C7BE');
    setIsActive(true);
    setShowForm(true);
  };

  const openEditModal = (srv: ServiceItem) => {
    setEditingService(srv);
    setName(srv.name);
    setCategory(srv.category || 'General');
    const p = (srv.priceCents || 0) / 100;
    setPrice(String(p));
    setDuration(String(srv.durationMinutes || 45));
    setDeposit(String(srv.depositCents !== undefined ? srv.depositCents / 100 : Math.round(p * 0.2)));
    setColorTag(srv.colorTag || '#00C7BE');
    setIsActive(srv.isActive !== false);
    setShowForm(true);
  };

  const fetchServices = async () => {
    try {
      setLoading(true);
      const url = workspaceId ? `/api/services?workspaceId=${encodeURIComponent(workspaceId)}` : '/api/services';
      const res = await fetch(url);
      const data = await res.json();
      if (data.success && Array.isArray(data.services)) {
        setServiceList(data.services);
        const mapped = data.services.map((sv: any) => ({
          id: sv.id,
          name: sv.name,
          category: sv.category,
          durationMinutes: sv.durationMinutes,
          price: sv.priceCents / 100,
          color: sv.colorTag || '#00C7BE',
        }));
        useAirBookStore.getState().setServices(mapped);
      } else {
        setServiceList([]);
        useAirBookStore.getState().setServices([]);
      }
    } catch (err) {
      console.warn('Failed to load services from DB:', err);
      setServiceList([]);
      useAirBookStore.getState().setServices([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isDemoMode) {
      setServiceList(
        demoServices.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || 'General',
          durationMinutes: s.durationMinutes,
          priceCents: Math.round((s.price || 0) * 100),
          colorTag: s.color,
        }))
      );
      setLoading(false);
    } else {
      fetchServices();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDemoMode, workspaceId]);

  const handleSaveService = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!name.trim()) return;

    const priceCents = Math.round((Number(price) || 0) * 100);
    const depositCents = Math.round((Number(deposit) || 0) * 100);
    const durationMinutes = Number(duration) || 45;

    if (isDemoMode) {
      if (editingService) {
        setServiceList((prev) =>
          prev.map((s) =>
            s.id === editingService.id
              ? { ...s, name: name.trim(), category: category.trim() || 'General', durationMinutes, priceCents, depositCents, colorTag, isActive }
              : s
          )
        );
      } else {
        setServiceList((prev) => [
          ...prev,
          {
            id: `srv-${Date.now()}`,
            name: name.trim(),
            category: category.trim() || 'General',
            durationMinutes,
            priceCents,
            depositCents,
            colorTag,
            isActive,
          },
        ]);
      }
      setShowForm(false);
      addToast(t('serviceSaved') || 'Service saved successfully!', 'success');
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch('/api/services', {
        method: editingService ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editingService?.id,
          workspaceId: workspaceId || undefined,
          name: name.trim(),
          category: category.trim() || 'General',
          durationMinutes,
          priceCents,
          depositCents,
          colorTag,
          isActive,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setShowForm(false);
        addToast(t('serviceSaved') || 'Service saved successfully!', 'success');
        fetchServices();
      } else {
        addToast(data.error || 'Failed to save service', 'error');
      }
    } catch (err) {
      console.error('Failed to save service:', err);
      addToast('Failed to save service', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteService = async (id: string) => {
    if (isDemoMode) {
      setServiceList((prev) => prev.filter((s) => s.id !== id));
      setShowForm(false);
      addToast('Service deleted', 'success');
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`/api/services?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setShowForm(false);
        addToast('Service deleted', 'success');
        fetchServices();
      } else {
        addToast(data.error || 'Failed to delete service', 'error');
      }
    } catch (err) {
      console.error('Failed to delete service:', err);
      addToast('Failed to delete service', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(serviceList.map((s) => s.category || 'General')));
    return ['All', ...unique];
  }, [serviceList]);

  const filteredServices = useMemo(() => {
    return serviceList.filter((s) => {
      const matchesCategory = selectedCategory === 'All' || (s.category || 'General') === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch = !q || s.name.toLowerCase().includes(q) || (s.category || '').toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [serviceList, selectedCategory, searchQuery]);

  const metrics = useMemo(() => {
    const total = serviceList.length;
    const active = serviceList.filter((s) => s.isActive !== false).length;
    const avgPrice = total > 0 ? Math.round(serviceList.reduce((sum, s) => sum + (s.priceCents || 0) / 100, 0) / total) : 0;
    const avgDuration = total > 0 ? Math.round(serviceList.reduce((sum, s) => sum + (s.durationMinutes || 0), 0) / total) : 0;
    return { total, active, avgPrice, avgDuration };
  }, [serviceList]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ModuleHeader
        items={[{ label: 'Services' }]}
        right={
          serviceList.length > 0 ? (
            <PillButton
              variant="primary"
              size="md"
              onClick={openAddModal}
            >
              <Icon filled={Add24Filled} size="sm" />
              <span>{t('addService')}</span>
            </PillButton>
          ) : null
        }
      />
      <div className="flex-1 overflow-y-auto p-4">
        <div className="w-full max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
          {/* Metrics Ribbon */}
          {serviceList.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
              <StatCard
                title="Total Services"
                value={metrics.total}
                icon={<Icon regular={Tag24Regular} size="sm" tone="secondary" />}
              />
              <StatCard
                title="Active"
                value={metrics.active}
                icon={<Icon regular={CheckmarkCircle24Regular} size="sm" tone="accent" />}
              />
              <StatCard
                title="Avg. Price"
                value={`$${metrics.avgPrice}`}
                icon={<Icon regular={Money24Regular} size="sm" tone="secondary" />}
              />
              <StatCard
                title="Avg. Duration"
                value={`${metrics.avgDuration}m`}
                icon={<Icon regular={Clock24Regular} size="sm" tone="secondary" />}
              />
            </div>
          )}

      {/* Smart Dynamic Pricing Control Card - Roadmap Teaser */}
      <Card className="p-4 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon regular={Money24Regular} size="md" tone="secondary" />
            <div>
              <h3 className="text-xs font-extrabold text-[var(--text-primary)] uppercase tracking-wider">
                {t('smartDynamicPricingTitle')}
              </h3>
              <p className="text-[11px] text-[var(--text-secondary)]">
                {t('smartDynamicPricingDesc')}
              </p>
            </div>
          </div>
          <Badge variant="subtle" size="xs" className="font-mono uppercase whitespace-nowrap">
            {t('comingSoonV11')}
          </Badge>
        </div>
      </Card>
      {/* Catalog Section: Services DataTable / Empty State */}
      <div className="space-y-3.5">
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] flex flex-col justify-between space-y-4 shadow-xs animate-pulse"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="h-4 w-16 rounded-full bg-black/10 dark:bg-white/10" />
                    <div className="h-4 w-12 rounded-lg bg-black/10 dark:bg-white/10" />
                  </div>
                  <div className="h-4 w-4/5 rounded-lg bg-black/10 dark:bg-white/10 mb-2" />
                  <div className="h-3 w-full rounded-md bg-black/5 dark:bg-white/5" />
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                  <div className="h-3 w-20 rounded-md bg-black/5 dark:bg-white/5" />
                  <div className="h-3 w-16 rounded-md bg-black/5 dark:bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && serviceList.length === 0 && (
          <EmptyState
            icon={Tag24Regular}
            title={t('noServices')}
            description={t('noServicesSub')}
            action={{
              label: t('addService'),
              onClick: openAddModal,
              icon: Add24Filled,
            }}
          />
        )}

        {!loading && serviceList.length > 0 && (
          <DataTable
            data={serviceList}
            getRowKey={(srv) => srv.id}
            views={['table', 'cards', 'kanban']}
            defaultView="table"
            searchable
            searchPlaceholder="Search services..."
            columnVisibility
            filters={[
              {
                id: 'category',
                label: t('category'),
                type: 'select',
                options: categories.filter((c) => c !== 'All'),
              },
              {
                id: 'isActive',
                label: 'Status',
                type: 'select',
                options: ['Active', 'Inactive'],
              },
            ]}
            filterRow={(srv, activeFilters) =>
              activeFilters.every((f) => {
                if (f.id === 'category') return (srv.category || 'General') === f.value;
                if (f.id === 'isActive') {
                  return f.value === 'Active' ? srv.isActive !== false : srv.isActive === false;
                }
                return true;
              })
            }
            onRowClick={openEditModal}
            columns={[
              {
                key: 'name',
                header: t('serviceName'),
                sortable: true,
                sortValue: (srv) => srv.name,
                render: (srv) => (
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: srv.colorTag || '#00C7BE' }}
                    />
                    <span className="text-xs font-bold text-[var(--text-primary)]">{srv.name}</span>
                  </div>
                ),
              },
              {
                key: 'category',
                header: t('category'),
                sortable: true,
                sortValue: (srv) => srv.category || 'General',
                render: (srv) => (
                  <Badge variant="subtle" size="xs" className="uppercase tracking-wider">
                    {srv.category || 'General'}
                  </Badge>
                ),
              },
              {
                key: 'duration',
                header: t('durationMins'),
                sortable: true,
                sortValue: (srv) => srv.durationMinutes,
                render: (srv) => (
                  <span className="text-xs font-mono font-bold text-[var(--text-muted)] flex items-center gap-1">
                    <Icon regular={Clock24Regular} size="xs" />
                    {srv.durationMinutes} {t('minsSuffix')}
                  </span>
                ),
              },
              {
                key: 'price',
                header: t('priceLabel'),
                sortable: true,
                sortValue: (srv) => srv.priceCents || 0,
                render: (srv) => (
                  <span className="text-xs font-bold text-[var(--text-primary)]">
                    ${(srv.priceCents || 0) / 100}
                  </span>
                ),
              },
              {
                key: 'deposit',
                header: t('depositLabel'),
                sortable: true,
                sortValue: (srv) => srv.depositCents ?? Math.round(((srv.priceCents || 0) / 100) * 0.2) * 100,
                render: (srv) => {
                  const priceDollars = (srv.priceCents || 0) / 100;
                  const depositDollars = srv.depositCents !== undefined ? srv.depositCents / 100 : Math.round(priceDollars * 0.2);
                  return (
                    <Badge variant="success" size="xs">
                      ${depositDollars}
                    </Badge>
                  );
                },
              },
              {
                key: 'status',
                header: 'Status',
                sortable: true,
                sortValue: (srv) => (srv.isActive === false ? 0 : 1),
                render: (srv) => (
                  <Badge variant={srv.isActive === false ? 'subtle' : 'success'} size="xs">
                    {srv.isActive === false ? 'Inactive' : 'Active'}
                  </Badge>
                ),
              },
              {
                key: 'actions',
                header: '',
                align: 'right',
                render: (srv) => (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(srv);
                    }}
                    className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                    aria-label={`Edit ${srv.name}`}
                  >
                    <Icon filled={Edit24Filled} size="xs" />
                  </button>
                ),
              },
            ]}
          />
        )}
      </div>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showForm && (
              <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowForm(false)}
                  className="fixed inset-0 bg-black/60 backdrop-blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 16 }}
                  transition={{ type: 'spring', damping: 28, stiffness: 380 }}
                  className="relative z-10 w-full max-w-lg bg-[var(--bg-primary)] border border-[var(--border-subtle)] rounded-3xl overflow-hidden shadow-2xl"
                >
                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-base font-extrabold text-[var(--text-primary)] tracking-tight">
                          {editingService ? 'Edit Service' : t('addService')}
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          {editingService ? 'Update pricing, duration, or availability.' : 'Add a new service to your booking menu.'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5 text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                      >
                        <Icon filled={Dismiss24Filled} size="md" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div className="sm:col-span-2">
                        <FloatingInput
                          label={t('serviceName')}
                          required
                          placeholder={t('serviceName')}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      <FloatingInput
                        label={t('category')}
                        placeholder={t('category')}
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                      />
                      <FloatingInput
                        label={t('durationMins')}
                        type="number"
                        placeholder={t('durationMins')}
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                      />
                      <FloatingInput
                        label={t('priceDollars')}
                        type="number"
                        placeholder={t('priceDollars')}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                      />
                      <FloatingInput
                        label="Deposit ($)"
                        type="number"
                        placeholder="15"
                        value={deposit}
                        onChange={(e) => setDeposit(e.target.value)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 pt-1">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                          Color Tag
                        </span>
                        <div className="flex items-center gap-2">
                          {COLOR_TAGS.map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setColorTag(c)}
                              className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                                colorTag === c ? 'scale-110 ring-2 ring-offset-2 ring-[var(--color-accent-primary)]' : 'opacity-70 hover:opacity-100'
                              }`}
                              style={{ backgroundColor: c }}
                              aria-label={`Select color ${c}`}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-bold text-[var(--text-primary)]">Active</span>
                        <Switch checked={isActive} onChange={setIsActive} />
                      </div>
                    </div>
                  </div>

                  <ActionFooter
                    bordered
                    leading={
                      editingService ? (
                        <button
                          type="button"
                          onClick={() => handleDeleteService(editingService.id)}
                          disabled={submitting}
                          className="flex items-center gap-1.5 text-xs font-bold text-red-600 dark:text-red-400 hover:opacity-80 transition-opacity cursor-pointer"
                        >
                          <Icon filled={Delete24Filled} size="sm" />
                          <span>Delete</span>
                        </button>
                      ) : undefined
                    }
                    secondaryLabel={t('cancel')}
                    onSecondaryClick={() => setShowForm(false)}
                    primaryLabel={submitting ? t('saving') : t('save')}
                    primaryLoading={submitting}
                    primaryDisabled={!name.trim()}
                    onPrimaryClick={() => handleSaveService()}
                  />
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

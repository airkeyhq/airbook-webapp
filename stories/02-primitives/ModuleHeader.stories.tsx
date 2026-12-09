import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { motion } from 'framer-motion';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';
import {
  Person24Filled,
  Building24Filled,
  Payment24Filled,
  ShieldCheckmark24Filled,
} from '@fluentui/react-icons';

const meta: Meta<typeof ModuleHeader> = {
  title: 'Primitives/ModuleHeader',
  component: ModuleHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ModuleHeader>;

export const Default: Story = {
  render: () => (
    <div className="w-[560px] h-56 flex flex-col overflow-hidden rounded-3xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] shadow-xs">
      <ModuleHeader items={[{ label: 'Online Booking Studio' }, { label: 'Links & Domain' }]} />
      <div className="flex-1 overflow-y-auto p-6 space-y-3 text-xs text-[var(--text-secondary)]">
        <p>Scrollable module content respects the card padding while the header stays pinned edge-to-edge.</p>
        <div className="h-32 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]" />
      </div>
    </div>
  ),
};

const NAV_TABS = [
  { id: 'profile', label: 'Profile', icon: Person24Filled },
  { id: 'workspace', label: 'Workspace', icon: Building24Filled },
  { id: 'billing', label: 'Billing', icon: Payment24Filled },
  { id: 'privacy', label: 'Privacy', icon: ShieldCheckmark24Filled },
] as const;

export const WithDynamicSideNav: Story = {
  render: () => {
    const [active, setActive] = useState<(typeof NAV_TABS)[number]['id']>('privacy');
    const current = NAV_TABS.find((t) => t.id === active)!;

    return (
      <div className="w-[680px] h-72 flex flex-col overflow-hidden rounded-3xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] shadow-xs">
        <ModuleHeader items={[{ label: 'Settings' }, { label: current.label }]} />
        <div className="flex-1 overflow-y-auto p-5 flex gap-5 items-start">
          <nav className="w-44 flex-shrink-0 flex flex-col gap-1 p-1.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`relative flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-bold transition-colors text-left cursor-pointer ${
                    isActive
                      ? 'text-[var(--text-primary)] font-extrabold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="storySettingsNavPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[var(--bg-primary)] shadow-xs"
                    />
                  )}
                  <Icon className="relative z-10 w-4 h-4 flex-shrink-0 text-[var(--text-secondary)]" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex-1 p-4 rounded-2xl bg-[var(--bg-secondary)]/50 border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
            Active section: <strong className="text-[var(--text-primary)]">{current.label}</strong>
          </div>
        </div>
      </div>
    );
  },
};

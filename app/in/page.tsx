'use client';

import React from 'react';
import { BrandDAMModule } from '@/components/BrandDAMModule';
import { ModuleHeader } from '@/components/primitives/ModuleHeader';

export default function InternalBrandPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)]">
      <ModuleHeader items={[{ label: 'AirBook Internal' }, { label: 'Brand & DAM' }]} />
      <main className="flex-1 overflow-y-auto p-4 sm:p-6">
        <BrandDAMModule />
      </main>
    </div>
  );
}

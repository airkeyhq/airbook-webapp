'use client';

import React from 'react';
import { Breadcrumbs, type BreadcrumbItem } from './Breadcrumbs';

export interface ModuleHeaderProps {
  items: BreadcrumbItem[];
  right?: React.ReactNode;
  className?: string;
}

/**
 * Ozone sticky edge-to-edge module header with Breadcrumbs.
 */
export const ModuleHeader: React.FC<ModuleHeaderProps> = ({
  items,
  right,
  className = '',
}) => (
  <div
    className={`flex-shrink-0 px-4 sm:px-6 py-3 bg-[var(--bg-secondary)]/85 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between flex-wrap gap-3 ${className}`}
  >
    <Breadcrumbs items={items} />
    {right}
  </div>
);

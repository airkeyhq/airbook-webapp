'use client';

import React from 'react';
import { Add24Filled } from '@fluentui/react-icons';
import { PillButton } from './PillButton';
import { Avatar } from './Avatar';
import { Icon } from './Icon';

export interface AvatarUploadPillProps {
  /** Image URL if already uploaded. */
  src?: string;
  /** Fallback initial(s) when no image is set. */
  fallback: string;
  /** Action label (e.g. "Upload Logo", "Upload Photo"). */
  label: string;
  onClick?: () => void;
  className?: string;
}

/**
 * Ozone combined Avatar + Upload action pill.
 */
export const AvatarUploadPill: React.FC<AvatarUploadPillProps> = ({
  src,
  fallback,
  label,
  onClick,
  className = '',
}) => (
  <PillButton
    size="lg"
    onClick={onClick}
    className={`!pl-1.5 gap-2.5 ${className}`}
  >
    <Avatar
      size="sm"
      src={src}
      fallback={fallback}
      className="!bg-black !text-white dark:!bg-white dark:!text-black font-extrabold"
    />
    <Icon filled={Add24Filled} size="sm" className="w-3.5 h-3.5" />
    <span>{label}</span>
  </PillButton>
);

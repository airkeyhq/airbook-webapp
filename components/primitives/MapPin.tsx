'use client';

import React from 'react';
import { Location24Filled } from '@fluentui/react-icons';

export interface MapPinProps {
  /** Whether the pin is currently being grabbed/dragged. */
  grabbing?: boolean;
  /** Whether to show a subtle radar pulse ring at the pin base. */
  pulse?: boolean;
  /** Accent color for the pin head and stem. */
  color?: string;
  /** Optional click handler. */
  onClick?: () => void;
  className?: string;
}

/**
 * Ozone tactile MapPin primitive with grab-and-drop spring micro-interaction.
 */
export const MapPin: React.FC<MapPinProps> = ({
  grabbing = false,
  pulse = false,
  color = '#2BB5FF',
  onClick,
  className = '',
}) => (
  <div
    onClick={onClick}
    className={`relative inline-flex flex-col items-center select-none ${grabbing ? 'cursor-grabbing' : 'cursor-grab'} ${className}`}
  >
    <div
      style={{
        backgroundColor: color,
        transform: grabbing ? 'translateY(-6px) scale(1.12)' : 'translateY(0) scale(1)',
        boxShadow: grabbing
          ? `0 16px 28px -4px ${color}8C, 0 6px 10px -4px rgba(0, 0, 0, 0.25)`
          : `0 10px 20px -3px ${color}66, 0 4px 6px -4px rgba(0, 0, 0, 0.2)`,
        transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 220ms ease',
      }}
      className="text-white p-[7px] rounded-full border-2 border-white flex items-center justify-center"
    >
      <Location24Filled className="w-5 h-5" />
    </div>
    <div style={{ backgroundColor: color }} className="w-[2px] h-[6px]" />
    <div className="relative flex items-center justify-center">
      {pulse && !grabbing && (
        <span
          style={{ borderColor: color }}
          className="absolute w-6 h-6 rounded-full border-2 opacity-60 animate-ping"
        />
      )}
      <div
        style={{
          transform: grabbing ? 'scale(0.65)' : 'scale(1)',
          opacity: grabbing ? 0.5 : 1,
          transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1), opacity 220ms ease',
        }}
        className="w-[10px] h-[4px] bg-black/25 rounded-full"
      />
    </div>
  </div>
);

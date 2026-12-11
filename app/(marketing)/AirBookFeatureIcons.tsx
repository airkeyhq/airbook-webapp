'use client';

import React from 'react';
import {
  Calendar24Color,
  CalendarCheckmark24Color,
  CalendarSync24Color,
  People24Color,
  PeopleCommunity24Color,
  ContactCard24Color,
  Notebook24Color,
  History24Color,
  Chat24Color,
  Guest24Color,
  PhoneLaptop24Color,
  Receipt24Color,
  CoinMultiple24Color,
  Gift24Color,
  Wifi24Color,
  Settings24Color,
} from '@fluentui/react-icons';

export type FeatureIconId =
  | 'booking'
  | 'clients'
  | 'pos'
  | 'kiosk'
  | 'operations'
  | 'client-profiles'
  | 'formula-notes'
  | 'visit-history'
  | 'rebooking'
  | 'online-booking'
  | 'team-calendar'
  | 'sms-reminders'
  | 'walk-in-kiosk'
  | 'tap-to-pay'
  | 'tips-splits'
  | 'packages';

const ICON_COMPONENTS: Record<FeatureIconId, React.ComponentType<{ className?: string }>> = {
  booking: Calendar24Color,
  clients: People24Color,
  pos: Receipt24Color,
  kiosk: Guest24Color,
  operations: Settings24Color,
  'client-profiles': ContactCard24Color,
  'formula-notes': Notebook24Color,
  'visit-history': History24Color,
  rebooking: CalendarSync24Color,
  'online-booking': CalendarCheckmark24Color,
  'team-calendar': PeopleCommunity24Color,
  'sms-reminders': Chat24Color,
  'walk-in-kiosk': PhoneLaptop24Color,
  'tap-to-pay': Wifi24Color,
  'tips-splits': CoinMultiple24Color,
  packages: Gift24Color,
};

export function AirBookFeatureIcon({
  id,
  className = 'w-5 h-5 flex-shrink-0',
}: {
  id: FeatureIconId;
  className?: string;
}) {
  const Icon = ICON_COMPONENTS[id];
  return <Icon className={className} />;
}

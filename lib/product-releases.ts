interface ProductRelease {
  version: string;
  date: string;
  // Use an ISO publication date for new entries. Older entries only recorded a month.
  publishedAt?: string;
  badge: string;
  title: string;
  description: string;
  highlights: readonly {
    icon: 'calendar' | 'payment' | 'sparkle' | 'tag' | 'shield' | 'check';
    title: string;
    desc: string;
  }[];
}

export const RELEASES: readonly ProductRelease[] = [
  {
    version: 'v2.0',
    date: 'September 2026',
    badge: 'Major Release',
    title: 'AirBook 2.0: Instant Mobile Bookings & Re-imagined Flow',
    description:
      'A ground-up redesign of the booking experience with frictionless 3-tap scheduling, automated SMS confirmations, and direct Stripe payouts.',
    highlights: [
      {
        icon: 'calendar',
        title: '3-Tap Frictionless Client Scheduling',
        desc: 'Clients pick an available time in seconds with zero apps to download or passwords to remember.',
      },
      {
        icon: 'payment',
        title: 'Direct Card Deposits & Tap-to-Pay',
        desc: 'Automatic deposit pre-authorizations protect against no-shows, with instant daily Stripe payouts.',
      },
      {
        icon: 'sparkle',
        title: 'Smart SMS Rebooking Prompts',
        desc: 'Gentle, automated text reminders invite clients back at the exact right moment to keep calendars full.',
      },
      {
        icon: 'tag',
        title: 'Custom Client Specs & Notes',
        desc: 'Save technical specs, preferences, and session notes directly on each guest profile.',
      },
    ],
  },
  {
    version: 'v1.5',
    date: 'August 2026',
    badge: 'Feature Update',
    title: 'Team Workspaces & Shift Coordination',
    description:
      'Multi-staff calendars, live room buffer times, and automated chair rental / commission payout tracking.',
    highlights: [
      {
        icon: 'shield',
        title: 'Real-Time Schedule Sync',
        desc: 'Synchronized live floor schedules and room turnover buffers prevent double bookings.',
      },
      {
        icon: 'check',
        title: 'Automated Commission Splits',
        desc: 'Transparent payout calculations for booth renters and multi-practitioner studios.',
      },
    ],
  },
];

const RECENT_RELEASE_WINDOW_MS = 14 * 24 * 60 * 60 * 1000;

export function hasRecentProductRelease(now = Date.now(), releases = RELEASES) {
  return releases.some(({ publishedAt }) => {
    if (!publishedAt) return false;
    const age = now - Date.parse(publishedAt);
    return age >= 0 && age < RECENT_RELEASE_WINDOW_MS;
  });
}

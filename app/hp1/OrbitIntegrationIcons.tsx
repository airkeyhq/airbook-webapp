'use client';

import React from 'react';

export type OrbitBrandId =
  | 'google-calendar'
  | 'apple-calendar'
  | 'google-maps'
  | 'instagram'
  | 'tiktok'
  | 'whatsapp'
  | 'quickbooks'
  | 'xero'
  | 'apple-pay'
  | 'klarna'
  | 'shopify'
  | 'zapier'
  | 'outlook'
  | 'gusto'
  | 'meta'
  | 'twilio'
  | 'google-pay'
  | 'make'
  | 'affirm'
  | 'klaviyo';

export interface OrbitBrand {
  id: OrbitBrandId;
  name: string;
}

export const OUTER_RING_BRANDS: OrbitBrand[] = [
  { id: 'google-calendar', name: 'Google Calendar' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'google-maps', name: 'Google Maps' },
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'quickbooks', name: 'QuickBooks' },
  { id: 'shopify', name: 'Shopify' },
  { id: 'zapier', name: 'Zapier' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'apple-pay', name: 'Apple Pay' },
  { id: 'outlook', name: 'Microsoft Outlook' },
];

export const INNER_RING_BRANDS: OrbitBrand[] = [
  { id: 'apple-calendar', name: 'Apple Calendar' },
  { id: 'klarna', name: 'Klarna' },
  { id: 'xero', name: 'Xero' },
  { id: 'gusto', name: 'Gusto' },
  { id: 'meta', name: 'Meta' },
  { id: 'twilio', name: 'Twilio' },
  { id: 'google-pay', name: 'Google Pay' },
  { id: 'make', name: 'Make' },
  { id: 'affirm', name: 'Affirm' },
  { id: 'klaviyo', name: 'Klaviyo' },
];

export function OrbitBrandLogo({
  id,
  instanceKey,
}: {
  id: OrbitBrandId;
  instanceKey: string;
}) {
  switch (id) {
    case 'google-calendar':
      return (
        <img
          src="/hp1-mirror/assets/integrations/google-calendar.png"
          alt="Google Calendar"
          className="w-full h-full object-contain"
        />
      );

    case 'apple-calendar':
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6.5" fill="#FFFFFF" stroke="#E5E5EA" strokeWidth="1.2" />
          <path d="M3 9.5C3 5.91 5.91 3 9.5 3h13C26.09 3 29 5.91 29 9.5V11H3V9.5z" fill="#FF3B30" />
          <text
            x="16"
            y="24.5"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="system-ui, -apple-system, sans-serif"
            fill="#1C1C1E"
          >
            17
          </text>
        </svg>
      );

    case 'google-maps':
      return (
        <img
          src="/hp1-mirror/assets/integrations/google-maps.png"
          alt="Google Maps"
          className="w-full h-full object-contain"
        />
      );

    case 'instagram':
      return (
        <img
          src="/hp1-mirror/assets/integrations/instagram.png"
          alt="Instagram"
          className="w-full h-full object-contain"
        />
      );

    case 'whatsapp':
      return (
        <svg viewBox="0 0 720 720" className="w-full h-full" aria-hidden="true">
          <path
            fill="#25D366"
            d="M360,0C161.18,0,0,161.18,0,360c0,65.41,17.45,126.75,47.94,179.61L0,720l187.02-44.21c51.34,28.18,110.28,44.21,172.98,44.21,198.82,0,360-161.18,360-360S558.82,0,360,0ZM360,655.52c-60.17,0-116.13-17.98-162.82-48.87l-110.49,28.14,30.99-105.61c-33.53-47.93-53.2-106.26-53.2-169.19,0-163.21,132.31-295.52,295.52-295.52s295.52,132.31,295.52,295.52-132.31,295.52-295.52,295.52Z"
          />
          <path
            fill="#25D366"
            d="M444.35,407.52l87.1,41.06c4,1.88,6.56,5.94,6.2,10.34-.94,11.46-5.54,34.43-26.13,55.02-58.12,58.12-162.49-7.64-166.74-10.18-25.67-13.79-50.06-32.24-73.19-55.36-23.12-23.12-41.58-47.52-55.37-73.19-2.55-4.24-68.31-108.61-10.18-166.74,20.59-20.59,43.56-25.19,55.02-26.13,4.41-.36,8.46,2.2,10.34,6.2l41.07,87.1c1.94,4.12,1.09,9.02-2.13,12.24l-30.61,30.61c-6.62,6.62-8.56,16.93-4,25.11,11.17,20.03,26.19,39.32,43.59,57.07,17.75,17.4,37.04,32.43,57.07,43.59,8.18,4.56,18.48,2.62,25.11-4l30.61-30.61c3.22-3.22,8.12-4.08,12.24-2.13Z"
          />
        </svg>
      );

    case 'quickbooks':
      return (
        <img
          src="/hp1-mirror/assets/integrations/quickbooks.png"
          alt="QuickBooks"
          className="w-full h-full object-contain rounded-full"
        />
      );

    case 'xero':
      return (
        <img
          src="/hp1-mirror/assets/integrations/xero.png"
          alt="Xero"
          className="w-full h-full object-contain rounded-full"
        />
      );

    case 'shopify':
      return (
        <img
          src="/hp1-mirror/assets/integrations/shopify.png"
          alt="Shopify"
          className="w-full h-full object-contain"
        />
      );

    case 'zapier':
      return (
        <img
          src="/hp1-mirror/assets/integrations/zapier.png"
          alt="Zapier"
          className="w-full h-full object-contain"
        />
      );

    case 'tiktok':
      return (
        <img
          src="/hp1-mirror/assets/integrations/tiktok.png"
          alt="TikTok"
          className="w-full h-full object-contain"
        />
      );

    case 'apple-pay':
      return (
        <img
          src="/hp1-mirror/assets/integrations/apple-pay.png"
          alt="Apple Pay"
          className="w-full h-full object-contain"
        />
      );

    case 'klarna':
      return (
        <img
          src="/hp1-mirror/assets/integrations/klarna.png"
          alt="Klarna"
          className="w-full h-full object-contain rounded-[8px]"
        />
      );

    case 'outlook':
      return (
        <img
          src="/hp1-mirror/assets/integrations/outlook.png"
          alt="Microsoft Outlook"
          className="w-full h-full object-contain"
        />
      );

    case 'gusto':
      return (
        <img
          src="/hp1-mirror/assets/integrations/gusto.png"
          alt="Gusto"
          className="w-full h-full object-contain"
        />
      );

    case 'meta':
      return (
        <img
          src="/hp1-mirror/assets/integrations/meta.png"
          alt="Meta"
          className="w-full h-full object-contain"
        />
      );

    case 'twilio':
      return (
        <img
          src="/hp1-mirror/assets/integrations/twilio.png"
          alt="Twilio"
          className="w-full h-full object-contain"
        />
      );

    case 'google-pay':
      return (
        <img
          src="/hp1-mirror/assets/integrations/google-pay.png"
          alt="Google Pay"
          className="w-full h-full object-contain"
        />
      );

    case 'make':
      return (
        <img
          src="/hp1-mirror/assets/integrations/make.png"
          alt="Make"
          className="w-full h-full object-contain"
        />
      );

    case 'affirm':
      return (
        <img
          src="/hp1-mirror/assets/integrations/affirm.png"
          alt="Affirm"
          className="w-full h-full object-contain"
        />
      );

    case 'klaviyo':
      return (
        <img
          src="/hp1-mirror/assets/integrations/klaviyo.png"
          alt="Klaviyo"
          className="w-full h-full object-contain"
        />
      );
  }
}

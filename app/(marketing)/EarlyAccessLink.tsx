'use client';

import Link from 'next/link';
import { ArrowRight24Filled } from '@fluentui/react-icons';
import { useTranslation } from '@/lib/i18n/useTranslation';

export default function EarlyAccessLink({ className }: { className: string }) {
  const { t } = useTranslation();

  return (
    <Link href="/founding" className={className}>
      <span>{t('requestEarlyAccess')}</span>
      <ArrowRight24Filled className="size-4" aria-hidden="true" />
    </Link>
  );
}

'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { hasRecentProductRelease } from '@/lib/product-releases';
import { useTranslation } from '@/lib/i18n/useTranslation';

export default function FooterChangelogLink() {
  const { t } = useTranslation();
  const [recent, setRecent] = useState(false);

  useEffect(() => {
    const refresh = () => setRecent(hasRecentProductRelease());
    refresh();
    const interval = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <Link href="/changelog" className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1 transition-opacity hover:opacity-70">
      Product Changelog
      {recent && (
        <span className="rounded-full bg-[#E2FBAB] px-2 py-0.5 text-[10px] font-semibold leading-none text-[#252B19]">
          {t('new')}
        </span>
      )}
    </Link>
  );
}

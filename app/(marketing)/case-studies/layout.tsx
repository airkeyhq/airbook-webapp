import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { SHOW_SOCIAL_PROOF } from '../social-proof';

export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  if (!SHOW_SOCIAL_PROOF) notFound();
  return children;
}

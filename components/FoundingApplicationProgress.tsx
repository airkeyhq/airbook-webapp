import type { useTranslation } from '@/lib/i18n/useTranslation';

const STEP_TITLES = [
  'foundingApplicationProfile',
  'foundingApplicationContact',
  'foundingApplicationBusiness',
  'foundingApplicationOnline',
  'foundingFormStep2',
  'foundingFormStep3',
] as const;

export type FoundingFormStep = 1 | 2 | 3 | 4 | 5 | 6;
export const FOUNDING_LAST_STEP = STEP_TITLES.length;

export function FoundingApplicationProgress({
  step,
  translate,
}: {
  step: FoundingFormStep;
  translate: ReturnType<typeof useTranslation>['t'];
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2 text-sm font-semibold" aria-live="polite">
        <span>{translate(STEP_TITLES[step - 1])}</span>
        <span className="shrink-0 text-xs font-medium text-[var(--text-secondary)]">
          {translate('foundingApplicationStepCount', { step, total: FOUNDING_LAST_STEP })}
        </span>
      </div>
      <div className="flex gap-1.5" aria-hidden="true">
        {STEP_TITLES.map((title, index) => (
          <span key={title} className={`h-1.5 flex-1 rounded-full motion-safe:transition-colors ${index < step ? 'bg-[var(--accent-primary)]' : 'bg-[var(--border-subtle)]'}`} />
        ))}
      </div>
    </div>
  );
}

import { useId, useState, type ReactNode } from 'react';
import { Card } from '@/components/primitives/Card';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/primitives/Icon';
import { ChartMultiple24Regular, DataTrending24Regular, People24Regular } from '@fluentui/react-icons';

interface AnalyticsChartsProps {
  daily: readonly { date: string; revenue: number; count: number }[];
  specialists: readonly { staffId: string; staffName: string; grossRevenue: number }[];
  language: string;
  labels: { revenue: string; checkouts: string; specialistRevenue: string; specialistShare: string; revenueMix: string; overview: string; empty: string };
}

function ReportHeading({ icon, title, value }: { icon: ReactNode; title: string; value?: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-2.5">
      <div>
        <h3 className="text-xs font-bold text-[var(--text-secondary)]">{title}</h3>
        {value && <p className="mt-1 text-2xl font-black tracking-tight tabular-nums text-[var(--text-primary)]">{value}</p>}
      </div>
      <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[var(--color-status-info-subtle)] text-[var(--accent-primary)]" aria-hidden="true">
        {icon}
      </span>
    </div>
  );
}
const specialistColors = [
  'var(--accent-primary)', 'var(--accent-primary-hover)',
  'color-mix(in srgb, var(--accent-primary) 56%, var(--bg-primary))',
  'var(--text-secondary)', 'var(--text-muted)',
];

const dayMs = 86_400_000;

function useChartSelection<T extends string | number>() {
  const [hovered, setHovered] = useState<T | null>(null);
  const [focused, setFocused] = useState<T | null>(null);
  const [selected, setSelected] = useState<T | null>(null);

  return {
    active: hovered ?? focused ?? selected,
    selected,
    clearHover: () => setHovered(null),
    select: (value: T) => setSelected((current) => current === value ? null : value),
    hover: (value: T, pointerType: string) => {
      if (pointerType === 'mouse' || pointerType === 'pen') setHovered(value);
    },
    focus: (value: T | null) => setFocused(value),
    clear: () => {
      setHovered(null);
      setFocused(null);
      setSelected(null);
    },
  };
}

function ChartReadout({ label, value }: { label?: string; value?: string }) {
  return (
    <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-3 text-xs">
      {label && (
        <>
          <span className="font-semibold text-[var(--text-secondary)]">{label}</span>
          <span className="rounded-full bg-[var(--color-status-info-subtle)] px-2.5 py-1 font-bold tabular-nums text-[var(--text-primary)]">{value}</span>
        </>
      )}
    </div>
  );
}

export function AnalyticsCharts({ daily, specialists, language, labels }: AnalyticsChartsProps) {
  const id = useId();
  const timeline = useChartSelection<number>();
  const specialist = useChartSelection<string>();
  const money = new Intl.NumberFormat(language, { style: 'currency', currency: 'USD' });
  const number = new Intl.NumberFormat(language);
  const date = new Intl.DateTimeFormat(language, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const first = Date.parse(daily[0]?.date ?? '');
  const last = Date.parse(daily.at(-1)?.date ?? '');
  const days = daily.length ? Math.round((last - first) / dayMs) + 1 : 0;
  const bucketSize = Math.max(1, Math.ceil(days / 28));
  const buckets = Array.from({ length: Math.ceil(days / bucketSize) }, (_, index) => ({
    start: first + index * bucketSize * dayMs,
    end: Math.min(last, first + ((index + 1) * bucketSize - 1) * dayMs),
    revenue: 0,
    count: 0,
  }));
  for (const point of daily) {
    const bucket = buckets[Math.floor((Date.parse(point.date) - first) / dayMs / bucketSize)];
    bucket.revenue += point.revenue;
    bucket.count += point.count;
  }

  const peakRevenue = Math.max(1, ...buckets.map((point) => point.revenue));
  const lowestRevenue = Math.min(0, ...buckets.map((point) => point.revenue));
  const targetStep = (peakRevenue - lowestRevenue) / 2;
  const magnitude = 10 ** Math.floor(Math.log10(targetStep));
  const step = ([1, 2, 2.5, 5, 10].find((factor) => factor >= targetStep / magnitude) ?? 10) * magnitude;
  const maxRevenue = Math.ceil(peakRevenue / step) * step;
  const minRevenue = Math.floor(lowestRevenue / step) * step;
  const y = (value: number) => 150 - ((value - minRevenue) / (maxRevenue - minRevenue)) * 140;
  const axisMoney = new Intl.NumberFormat(language, {
    style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1,
  });
  const revenueTicks = Array.from(
    { length: Math.round((maxRevenue - minRevenue) / step) + 1 },
    (_, index) => maxRevenue - index * step,
  );
  const coordinates = buckets.map((point, index) => ({
    x: (index + 0.5) * 600 / buckets.length,
    y: y(point.revenue),
  }));
  const firstPoint = coordinates[0];
  const lastPoint = coordinates.at(-1);
  const curve = coordinates.slice(1).map((point, index) => {
    const previous = coordinates[index];
    const handle = (point.x - previous.x) * 0.4;
    return `C${previous.x + handle},${previous.y} ${point.x - handle},${point.y} ${point.x},${point.y}`;
  }).join(' ');
  const maxCount = Math.max(1, ...buckets.map((point) => point.count));
  const slices = specialists.filter((row) => row.grossRevenue > 0)
    .sort((first, second) => second.grossRevenue - first.grossRevenue);
  const total = slices.reduce((sum, row) => sum + row.grossRevenue, 0);

  if (!buckets.length && !slices.length) {
    return <Card><EmptyState icon={DataTrending24Regular} title={labels.empty} /></Card>;
  }

  const bucketLabel = (bucket: (typeof buckets)[number]) =>
    bucket.start === bucket.end ? date.format(bucket.start) : date.formatRange(bucket.start, bucket.end);

  const activeBucket = buckets.find((point) => point.start === timeline.active);
  const activeCoordinate = coordinates[buckets.findIndex((point) => point.start === timeline.active)];
  const activeSpecialist = slices.find((slice) => slice.staffId === specialist.active);
  const displayedSpecialist = activeSpecialist ?? slices[0];
  let runningShare = 0;
  const segments = slices.map((slice, index) => {
    const start = runningShare;
    const length = 100 * slice.grossRevenue / total;
    runningShare += length;
    return { ...slice, start, length, color: specialistColors[index % specialistColors.length] };
  });
  const share = displayedSpecialist ? displayedSpecialist.grossRevenue / total : 0;

  const timelineControls = (format: (point: (typeof buckets)[number]) => string, label: string) => (
    <div role="group" aria-label={label} className="absolute inset-0 flex" onPointerLeave={timeline.clearHover}>
      {buckets.map((point, index) => (
        <button
          key={point.start}
          type="button"
          tabIndex={point.start === (activeBucket?.start ?? buckets[0].start) ? 0 : -1}
          aria-label={`${bucketLabel(point)} · ${format(point)}`}
          aria-pressed={timeline.selected === point.start}
          className="min-w-0 flex-1 cursor-crosshair rounded-sm focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]"
          onPointerEnter={(event) => timeline.hover(point.start, event.pointerType)}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) timeline.focus(point.start);
          }}
          onBlur={() => timeline.focus(null)}
          onClick={() => timeline.select(point.start)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              timeline.clear();
              return;
            }
            const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: buckets.length - 1 }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            const buttons = event.currentTarget.parentElement?.querySelectorAll('button');
            buttons?.[Math.max(0, Math.min(buckets.length - 1, next))]?.focus();
          }}
        />
      ))}
    </div>
  );

  const percent = new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 1 });
  const mixColors = ['var(--accent-primary-hover)', '#a78bfa', '#c4b5fd', '#7c3aed', '#ddd6fe'];
  const callouts: { staffId: string; x: number; y: number; length: number }[] = [];
  for (const slice of segments.slice(0, 3)) {
    const angle = (slice.start + slice.length / 2) * Math.PI / 50 - Math.PI / 2;
    const x = 50 + Math.cos(angle) * 36;
    const y = 50 + Math.sin(angle) * 36;
    if (callouts.every((label) => Math.hypot(label.x - x, label.y - y) >= 32)) {
      callouts.push({ staffId: slice.staffId, x, y, length: slice.length });
    }
  }

  const specialistLegend = (showMix: boolean, palette?: string[]) => (
    <ul className="divide-y divide-[var(--border-subtle)] text-sm" onPointerLeave={specialist.clearHover}>
            {segments.map((slice, index) => (
              <li key={slice.staffId}>
                <button type="button" aria-pressed={specialist.selected === slice.staffId}
                  className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] px-2 py-2 text-left motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] ${(showMix ? activeSpecialist : displayedSpecialist)?.staffId === slice.staffId ? 'bg-[var(--color-status-info-subtle)]' : ''}`}
                  onPointerEnter={(event) => specialist.hover(slice.staffId, event.pointerType)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(':focus-visible')) specialist.focus(slice.staffId);
                  }}
                  onBlur={() => specialist.focus(null)}
                  onClick={() => specialist.select(slice.staffId)}
                  onKeyDown={(event) => { if (event.key === 'Escape') specialist.clear(); }}>
                  <span className="flex min-w-0 items-center gap-2">
                    <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ background: showMix ? (palette?.[index % palette.length] ?? slice.color) : displayedSpecialist?.staffId === slice.staffId ? 'var(--accent-primary)' : 'var(--border-subtle)' }} />
                    <span className="min-w-0 break-words">{slice.staffName}</span>
                  </span>
                  <span className="shrink-0 font-semibold tabular-nums">{money.format(slice.grossRevenue)}</span>
                </button>
              </li>
            ))}
          </ul>
  );

  return (
    <div className="grid gap-3.5 md:grid-cols-2">
      {buckets.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <ReportHeading icon={<Icon regular={DataTrending24Regular} size="sm" />} title={labels.revenue}
            value={money.format(buckets.reduce((sum, point) => sum + point.revenue, 0))} />
          <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
            <div className="flex flex-col justify-between py-[1.5%] text-right text-[10px] font-medium tabular-nums text-[var(--text-secondary)]" aria-hidden="true">
              {revenueTicks.map((tick) => <span key={tick}>{axisMoney.format(tick)}</span>)}
            </div>
            <div className="relative min-w-0">
            <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="block h-36 w-full overflow-visible text-[var(--accent-primary)] sm:h-44" aria-hidden="true">
              <defs>
                <linearGradient id={id} x2="0" y2="1">
                  <stop stopColor="currentColor" stopOpacity="0.16" />
                  <stop offset="1" stopColor="currentColor" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {revenueTicks.map((tick) => (
                <path key={tick} d={`M0,${y(tick)} H600`} stroke="var(--border-subtle)"
                  strokeDasharray={tick === minRevenue ? undefined : '3 4'} vectorEffect="non-scaling-stroke" />
              ))}
              {firstPoint && lastPoint && (
                <>
                  <path d={`M${firstPoint.x},${y(0)} L${firstPoint.x},${firstPoint.y} ${curve} L${lastPoint.x},${y(0)} Z`}
                    fill={`url(#${id})`} />
                  <path d={`M${firstPoint.x},${firstPoint.y} ${curve}`} fill="none" stroke="currentColor"
                    strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </>
              )}
            </svg>
            <span aria-hidden="true"
              className={`pointer-events-none absolute inset-y-[6.25%] w-px bg-[var(--accent-primary)]/30 motion-safe:transition-[left,opacity] motion-safe:duration-150 motion-safe:ease-out ${activeCoordinate ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: `${(activeCoordinate ?? firstPoint).x / 6}%` }} />
            <span aria-hidden="true"
              className={`pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-primary)] motion-safe:transition-[left,top,opacity] motion-safe:duration-150 motion-safe:ease-out ${activeCoordinate || coordinates.length === 1 ? 'opacity-100' : 'opacity-0'}`}
              style={{ left: `${(activeCoordinate ?? firstPoint).x / 6}%`, top: `${(activeCoordinate ?? firstPoint).y / 1.6}%` }} />
            {timelineControls((point) => money.format(point.revenue), labels.revenue)}
            </div>
            <div className="col-start-2 flex justify-between gap-2 text-[11px] font-semibold text-[var(--text-secondary)]">
              <span>{date.format(first)}</span><span>{date.format(last)}</span>
            </div>
          </div>
          <ChartReadout label={activeBucket && bucketLabel(activeBucket)} value={activeBucket && money.format(activeBucket.revenue)} />
          <details className="border-t border-[var(--border-subtle)] text-sm text-[var(--text-secondary)]">
            <summary className="min-h-11 cursor-pointer rounded-[var(--radius-sm)] py-3 font-semibold hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)]">{labels.revenue} · {labels.checkouts}</summary>
            <dl className="max-h-56 overflow-auto">
              {buckets.map((point) => (
                <div key={point.start} className="flex flex-wrap justify-between gap-2 border-t border-[var(--border-subtle)] py-2">
                  <dt>{bucketLabel(point)}</dt>
                  <dd className="tabular-nums">{money.format(point.revenue)} · {number.format(point.count)}</dd>
                </div>
              ))}
            </dl>
          </details>
        </Card>
      )}
      {buckets.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <ReportHeading icon={<Icon regular={ChartMultiple24Regular} size="sm" />} title={labels.checkouts}
            value={number.format(buckets.reduce((sum, point) => sum + point.count, 0))} />
          <div className="relative isolate flex h-28 items-end gap-1.5 border-b border-[var(--border-subtle)] before:absolute before:inset-x-0 before:top-1/2 before:-z-10 before:border-t before:border-dashed before:border-[var(--border-subtle)]">
            {buckets.map((point) => (
              <div key={point.start} aria-hidden="true"
                className={`min-w-0 flex-1 rounded-t-md bg-[var(--accent-primary)] motion-safe:transition-opacity ${activeBucket?.start === point.start ? 'opacity-100' : activeBucket ? 'opacity-35' : 'opacity-65'}`}
                style={{ height: `${100 * point.count / maxCount}%` }} />
            ))}
            {timelineControls((point) => number.format(point.count), labels.checkouts)}
          </div>
          <div className="flex justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <span>{date.format(first)}</span><span>{date.format(last)}</span>
          </div>
          <ChartReadout label={activeBucket && bucketLabel(activeBucket)} value={activeBucket && number.format(activeBucket.count)} />
        </Card>
      )}
      {segments.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <ReportHeading icon={<Icon regular={People24Regular} size="sm" />} title={labels.specialistRevenue} />
          <div className="relative mx-auto grid size-32 place-items-center" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" fill="none" onPointerLeave={specialist.clearHover}>
              <circle cx="60" cy="60" r="49" stroke="var(--border-subtle)" strokeWidth="9" />
              {segments.map((slice) => {
                const gap = segments.length === 1 ? 0 : Math.min(4, slice.length / 2);
                const highlighted = activeSpecialist?.staffId === slice.staffId;
                return (
                  <circle key={slice.staffId} cx="60" cy="60" r="49" pathLength="100"
                    stroke={slice.color} strokeWidth={highlighted ? 12 : 9} strokeLinecap="round"
                    strokeDasharray={`${slice.length - gap} ${100 - slice.length + gap}`}
                    strokeDashoffset={-(slice.start + gap / 2)}
                    opacity={activeSpecialist && !highlighted ? 0.45 : 1}
                    className="cursor-pointer motion-safe:transition-[opacity,stroke-width]"
                    onPointerEnter={(event) => specialist.hover(slice.staffId, event.pointerType)}
                    onClick={() => specialist.select(slice.staffId)} />
                );
              })}
            </svg>
            <span className="text-lg font-black tracking-tight tabular-nums">
              {activeSpecialist
                ? new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 1 }).format(share)
                : axisMoney.format(total)}
            </span>
          </div>
          {specialistLegend(true)}
        </Card>
      )}
      {slices.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <header className="space-y-1 text-center">
            <h3 className="text-xs font-bold text-[var(--text-secondary)]">{labels.specialistShare}</h3>
            <p className="text-2xl font-black tracking-tight tabular-nums text-[var(--text-primary)]">{money.format(total)}</p>
          </header>
          <div className="mx-auto flex flex-col items-center gap-2">
            <div className="relative grid size-44 place-items-center sm:size-48" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" fill="none">
                <circle cx="60" cy="60" r="48" stroke="var(--border-subtle)" strokeWidth="9" />
                <circle cx="60" cy="60" r="48" pathLength="100" stroke="var(--accent-primary)"
                  strokeWidth="17" strokeLinecap="round" strokeDasharray="100"
                  strokeDashoffset={100 * (1 - share)}
                  className="motion-safe:transition-[stroke-dashoffset] motion-safe:duration-300 motion-safe:ease-out" />
              </svg>
              <span className="grid size-12 place-items-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-primary)]">
                <Icon regular={People24Regular} size="md" />
              </span>
            </div>
            <p className="flex flex-wrap justify-center gap-x-2 text-center text-xs text-[var(--text-secondary)]">
              <span>{displayedSpecialist?.staffName}</span>
              <span className="font-bold tabular-nums text-[var(--text-primary)]">
                {new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 1 }).format(share)}
              </span>
            </p>
          </div>
          {specialistLegend(false)}
        </Card>
      )}
      {segments.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <ReportHeading icon={<Icon regular={People24Regular} size="sm" />} title={labels.revenueMix} />
          <div className="relative mx-auto aspect-square w-full max-w-56" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" fill="none">
              {segments.map((slice, index) => (
                <circle key={slice.staffId} cx="60" cy="60" r="42" pathLength="100"
                  stroke={mixColors[index % mixColors.length]} strokeWidth="19"
                  strokeDasharray={`${slice.length} ${100 - slice.length}`} strokeDashoffset={-slice.start}
                  className="motion-safe:transition-opacity"
                  opacity={activeSpecialist && activeSpecialist.staffId !== slice.staffId ? 0.5 : 1} />
              ))}
            </svg>
            {callouts.map((label) => (
              <span key={label.staffId} style={{ left: `${label.x}%`, top: `${label.y}%` }}
                className="absolute grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-black tabular-nums shadow-sm">
                {percent.format(label.length / 100)}
              </span>
            ))}
          </div>
          {specialistLegend(true, mixColors)}
        </Card>
      )}
      {buckets.length > 0 && (
        <Card className="min-w-0 space-y-4">
          <ReportHeading icon={<Icon regular={ChartMultiple24Regular} size="sm" />} title={labels.overview} />
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-secondary)]">
            <span className="flex items-center gap-2"><span className="size-2 rounded-sm bg-[var(--accent-primary)]/40" />{labels.checkouts}</span>
            <span className="flex items-center gap-2"><span className="h-0.5 w-3 bg-[var(--text-primary)]" />{labels.revenue}</span>
          </div>
          <div className="relative">
            <svg viewBox="0 0 600 160" preserveAspectRatio="none" className="block h-36 w-full" aria-hidden="true">
              {[10, 80, 150].map((tick) => (
                <path key={tick} d={`M0,${tick} H600`} stroke="var(--border-subtle)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
              ))}
              {buckets.map((point, index) => {
                const height = 140 * point.count / maxCount;
                const width = 360 / buckets.length;
                return <rect key={point.start} x={coordinates[index].x - width / 2} y={150 - height} width={width} height={height}
                  rx="3" fill="var(--accent-primary)" opacity={activeBucket?.start === point.start ? 1 : 0.35} className="motion-safe:transition-opacity" />;
              })}
              <path d={`M${firstPoint.x},${firstPoint.y} ${curve}`} fill="none" stroke="var(--text-primary)"
                strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {activeCoordinate && (
              <span aria-hidden="true" className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--text-primary)] bg-[var(--bg-primary)]"
                style={{ left: `${activeCoordinate.x / 6}%`, top: `${activeCoordinate.y / 1.6}%` }} />
            )}
            {timelineControls((point) => `${number.format(point.count)} · ${money.format(point.revenue)}`, labels.overview)}
          </div>
          <div className="flex justify-between gap-2 text-xs text-[var(--text-secondary)]">
            <span>{date.format(first)}</span><span>{date.format(last)}</span>
          </div>
          <ChartReadout label={activeBucket && bucketLabel(activeBucket)}
            value={activeBucket && `${number.format(activeBucket.count)} · ${money.format(activeBucket.revenue)}`} />
        </Card>
      )}
    </div>
  );
}

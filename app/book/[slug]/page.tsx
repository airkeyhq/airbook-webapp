'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfToday,
  addMinutes,
  parse,
} from 'date-fns';
import { useAirBookStore } from '@/lib/store';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { getDemoSpecialists, getDemoBusiness } from '@/lib/i18n/demographics';
import { isLoopbackHost, LOCAL_DEMO_COOKIE } from '@/lib/local-demo';
import { signIn, useSession } from '@/lib/auth-client';
import { getAvatarUrl } from '@/lib/avatars';
import GoogleColor from '@lobehub/icons/es/Google/components/Color';
import { Icon } from '@/components/primitives/Icon';
import { Avatar } from '@/components/primitives/Avatar';
import { Alert } from '@/components/primitives/Alert';
import { Card } from '@/components/primitives/Card';
import { CircleFlag } from '@/components/primitives/CircleFlag';
import { Input } from '@/components/primitives/Input';
import { PillButton } from '@/components/primitives/PillButton';
import { Stepper } from '@/components/primitives/Stepper';
import { TimeSlotPicker } from '@/components/primitives/TimeSlotPicker';
import { ToggleGroup } from '@/components/primitives/ToggleGroup';
import { Separator } from '@/components/primitives/Separator';
import { CustomSelect } from '@/components/CustomSelect';
import {
  Cut24Regular,
  Clock24Regular,
  Money24Regular,
  Calendar24Filled,
  Calendar24Regular,
  Person24Regular,
  PeopleTeam24Regular,
  CheckmarkCircle24Regular,
  Sparkle24Regular,
  Sparkle24Filled,
  ArrowLeft24Filled,
  ArrowRight24Filled,
  ShieldCheckmark24Regular,
  ShieldCheckmark24Filled,
  Phone24Regular,
  Location24Regular,
  Add24Filled,
  Dismiss24Filled,
  ChevronLeft24Filled,
  ChevronRight24Filled,
  ArrowDownload24Filled,
  Tag24Regular,
  Info24Regular,
} from '@fluentui/react-icons';

interface PublicService {
  id: string;
  name: string;
  description?: string;
  durationMinutes: number;
  price: number;
  color: string;
  category: string;
}

interface PublicStaff {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string | null;
}

interface WorkspaceInfo {
  id: string;
  name: string;
  slug: string;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  brandColor?: string;
  logoUrl?: string | null;
  cancellationNoticeHours: number;
  depositRequiredPercent: number;
}

interface Guest {
  id: string;
  name: string;
  serviceId: string;
  staffId: string; // 'anyone' or specific staffId
}

let guestSeq = 0;
function newGuestId() {
  guestSeq += 1;
  return `guest-${Date.now()}-${guestSeq}`;
}

function BookingCategoryFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const segmentsRef = React.useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const segments = segmentsRef.current;
    if (!container || !segments) return;

    const measure = () => setFits(segments.offsetWidth <= container.clientWidth);
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(segments);
    measure();
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative min-w-0 ${fits ? '' : 'overflow-hidden'}`}>
      <div
        ref={segmentsRef}
        inert={!fits}
        className={`w-max ${fits ? '' : 'invisible absolute left-0 top-0'}`}
      >
        <ToggleGroup
          variant="segmented"
          size="lg"
          className="whitespace-nowrap [&>button]:min-h-11"
          options={options}
          value={value}
          onChange={(category) => {
            if (typeof category === 'string') onChange(category);
          }}
        />
      </div>
      {!fits && (
        <CustomSelect
          label={label}
          options={options}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}

export default function PublicBookingPage({ params }: { params: Promise<{ slug?: string }> }) {
  const unwrappedParams = React.use(params);
  const slug = unwrappedParams?.slug || 'default';
  const { workspaceName, addAppointment } = useAirBookStore();
  const { t, language, setLanguage, availableLanguages } = useTranslation();
  const { data: session, isPending: isSessionPending } = useSession();
  const [localDemo, setLocalDemo] = useState<boolean | null>(null);

  useEffect(() => {
    const local = process.env.NODE_ENV === 'development' && isLoopbackHost(window.location.hostname);
    const active = local && document.cookie.split('; ').includes(`${LOCAL_DEMO_COOKIE}=1`);
    setLocalDemo(active);
    if (!local) return;
    function toggleLocalDemo(event: KeyboardEvent) {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== 'd' || event.repeat) return;
      event.preventDefault();
      window.location.assign(`${window.location.pathname}?${active ? 'exitDemo' : 'localDemo'}=1`);
    }
    window.addEventListener('keydown', toggleLocalDemo);
    return () => window.removeEventListener('keydown', toggleLocalDemo);
  }, []);

  const [workspace, setWorkspace] = useState<WorkspaceInfo | null>(null);
  const [dbServices, setDbServices] = useState<PublicService[]>([]);
  const [dbStaff, setDbStaff] = useState<PublicStaff[]>([]);
  const [loadingDb, setLoadingDb] = useState(true);
  const [workspaceNotFound, setWorkspaceNotFound] = useState(false);
  const [hpTrap, setHpTrap] = useState('');

  // Step 1 = Build party, Step 2 = Date & Time, Step 3 = Contact & Confirm
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [guests, setGuests] = useState<Guest[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Calendar State
  const [currentMonth, setCurrentMonth] = useState<Date>(startOfToday());
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedSlotTime, setSelectedSlotTime] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Contact Form State
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [pendingDepositBookingId, setPendingDepositBookingId] = useState<string | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastBookingId, setLastBookingId] = useState<string>('');
  const [familyMembers, setFamilyMembers] = useState<Array<{ id: string; name: string; relationship: string }>>([]);
  const [joiningPartyRef, setJoiningPartyRef] = useState<string | null>(null);

  useEffect(() => {
    if (localDemo !== false) return;
    if (typeof window !== 'undefined') {
      const partyParam = new URLSearchParams(window.location.search).get('party');
      if (partyParam) setJoiningPartyRef(partyParam);
    }
    fetch('/api/client-portal/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success) {
          if (Array.isArray(data.familyMembers)) setFamilyMembers(data.familyMembers);
          if (data.profile?.name && !clientName) setClientName(data.profile.name);
          if (data.profile?.email && !clientEmail) setClientEmail(data.profile.email);
        }
      })
      .catch(() => {});
  }, [localDemo]);

  // Load workspace, services, and staff
  useEffect(() => {
    if (localDemo === null) return;
    async function loadPublicData() {
      try {
        setLoadingDb(true);
        const wsRes = localDemo ? {} : await fetch(`/api/workspaces?slug=${encodeURIComponent(slug)}`)
          .then((r) => r.json())
          .catch(() => ({}));

        const wsData = wsRes.success && wsRes.workspace ? wsRes.workspace : null;

        const recognizedDemoSlugs = [
          'aurelia-studio',
          'salon-aurelia',
          'aurelia-haardesign',
          'maison-aurelia',
          'lelegance',
          'lumina-spa',
          'elysian-lounge',
          'eduardos-lounge',
          'demo',
          'solaris-spa',
          'preview',
          'default',
        ];
        const isRecognizedDemo = recognizedDemoSlugs.includes(slug.toLowerCase());

        if (!wsData && !isRecognizedDemo) {
          if (process.env.NODE_ENV === 'production') {
            setWorkspaceNotFound(true);
            setLoadingDb(false);
            return;
          }
        }

        const demoProfile = getDemoBusiness(language);

        const ws: WorkspaceInfo = {
          id: wsData?.id || 'ws-default',
          name: wsData?.name || (localDemo || isRecognizedDemo ? demoProfile.name : workspaceName || 'Luxe Hair & Spa Studio'),
          slug: wsData?.slug || slug,
          address: wsData?.address || 'Downtown District · City Suite',
          phone: wsData?.phone || '(555) 234-8900',
          email: wsData?.email || 'hello@getairbook.com',
          brandColor: wsData?.brandColor || '#007AFF',
          logoUrl: wsData?.logoUrl || null,
          cancellationNoticeHours: wsData?.cancellationNoticeHours || 24,
          depositRequiredPercent: localDemo ? 0 : (wsData?.depositRequiredPercent ?? 20),
        };
        setWorkspace(ws);
        setWorkspaceNotFound(false);

        let mappedSrvs: PublicService[] = [];
        let mappedStaff: PublicStaff[] = [];

        if (wsData?.id) {
          const [srvRes, stfRes] = await Promise.all([
            fetch(`/api/services?workspaceId=${wsData.id}`).then((r) => r.json()).catch(() => ({})),
            fetch(`/api/staff?workspaceId=${wsData.id}`).then((r) => r.json()).catch(() => ({})),
          ]);

          if (srvRes.success && Array.isArray(srvRes.services) && srvRes.services.length > 0) {
            mappedSrvs = srvRes.services.map((s: any) => ({
              id: s.id,
              name: s.name,
              description: s.description,
              durationMinutes: s.durationMinutes,
              price: (s.priceCents || 0) / 100,
              color: s.colorTag || '#007AFF',
              category: s.category || 'Hair & Styling',
            }));
          }

          if (stfRes.success && Array.isArray(stfRes.staff) && stfRes.staff.length > 0) {
            mappedStaff = stfRes.staff.map((s: any) => ({
              id: s.id,
              name: s.name,
              role: s.role || 'Specialist',
              avatarUrl: s.avatarUrl || null,
            }));
          }
        }

        // Fallback default services if database services are empty
        if (mappedSrvs.length === 0) {
          mappedSrvs = [
            { id: 'srv-1', name: 'Haircut & Precision Styling', durationMinutes: 45, price: 75, color: '#FF4D8D', category: 'Hair & Styling' },
            { id: 'srv-2', name: 'Beard Sculpting & Hot Towel', durationMinutes: 30, price: 45, color: '#00C7BE', category: 'Beard & Grooming' },
            { id: 'srv-3', name: 'HydraFacial Glow Treatment', durationMinutes: 60, price: 160, color: '#9D50BB', category: 'Spa & Facial' },
            { id: 'srv-4', name: 'Deep Tissue Body Therapy', durationMinutes: 60, price: 130, color: '#34C759', category: 'Body Wellness' },
            { id: 'srv-5', name: 'Botox & Aesthetic Consultation', durationMinutes: 30, price: 220, color: '#FF9500', category: 'Aesthetics' },
          ];
        }
        setDbServices(mappedSrvs);

        // Fallback default staff if database staff is empty
        if (mappedStaff.length === 0) {
          const specialists = getDemoSpecialists(language);
          mappedStaff = specialists.map((sp) => ({
            id: sp.id,
            name: sp.name,
            role: sp.role,
            avatarUrl: sp.avatar,
          }));
        }
        setDbStaff(mappedStaff);

        if (mappedSrvs.length > 0) {
          setGuests([{ id: newGuestId(), name: '', serviceId: mappedSrvs[0].id, staffId: 'anyone' }]);
        }
      } catch (e) {
        console.warn('Error loading public booking data:', e);
      } finally {
        setLoadingDb(false);
      }
    }
    loadPublicData();
  }, [slug, localDemo]);

  const serviceById = (id: string) => dbServices.find((s) => s.id === id);
  const staffById = (id: string) => dbStaff.find((s) => s.id === id);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(dbServices.map((s) => s.category).filter(Boolean)));
    return ['all', ...cats];
  }, [dbServices]);

  const isParty = guests.length > 1;
  const partyTotal = guests.reduce((sum, g) => sum + (serviceById(g.serviceId)?.price || 0), 0);
  const depositAmount = Math.round(partyTotal * (workspace?.depositRequiredPercent ?? 20)) / 100;

  function addGuest() {
    if (dbServices.length === 0) return;
    setGuests((gs) => [...gs, { id: newGuestId(), name: '', serviceId: dbServices[0].id, staffId: 'anyone' }]);
  }

  function removeGuest(id: string) {
    setGuests((gs) => (gs.length > 1 ? gs.filter((g) => g.id !== id) : gs));
  }

  function updateGuest(id: string, patch: Partial<Guest>) {
    setGuests((gs) => gs.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  }

  // Load real availability
  useEffect(() => {
    async function loadAvailability() {
      if (guests.length === 0 || !workspace) return;
      if (localDemo) {
        const slots = ['10:00', '11:30', '13:00', '14:30', '16:00'];
        setAvailableSlots(slots);
        setSelectedSlotTime((previous) => slots.includes(previous) ? previous : slots[0]);
        return;
      }
      setLoadingSlots(true);
      setAvailableSlots([]);

      try {
        const dateStr = format(selectedDate, 'yyyy-MM-dd');
        const perGuestSlots = await Promise.all(
          guests.map(async (g) => {
            const duration = serviceById(g.serviceId)?.durationMinutes || 30;
            const params = new URLSearchParams({
              workspaceId: workspace.id,
              dateStr,
              durationMinutes: String(duration),
              ...(g.staffId !== 'anyone' ? { staffId: g.staffId } : { staffId: 'anyone' }),
            });
            const res = await fetch(`/api/availability?${params.toString()}`);
            const data = await res.json();
            return Array.isArray(data.slots) ? (data.slots as string[]) : [];
          })
        );

        // If multiple guests, find slots where all can be accommodated
        const intersected = perGuestSlots.reduce(
          (acc, slots) => acc.filter((t) => slots.includes(t)),
          perGuestSlots[0] || []
        );

        setAvailableSlots(intersected);
        setSelectedSlotTime((prev) => (intersected.includes(prev) ? prev : intersected[0] || ''));
      } catch (e) {
        console.warn('Error loading availability:', e);
        setAvailableSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    }

    if (step === 2) {
      loadAvailability();
    }
  }, [step, guests, selectedDate, workspace, localDemo]);

  // Calendar Day Generation
  const calendarDays = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const handleConfirmBooking = async () => {
    if (!clientName.trim() || !clientEmail.trim() || !selectedSlotTime || submitting || !workspace) return;
    if (localDemo) {
      setLastBookingId('DEMO');
      setIsSuccess(true);
      return;
    }
    setSubmitting(true);
    setBookingError(null);

    try {
      async function openDepositCheckout(appointmentId: string) {
        const response = await fetch('/api/stripe/connect/deposit-checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ workspaceId: workspace?.id, appointmentId }),
        });
        const result = await response.json();
        if (!response.ok || typeof result.url !== 'string') throw new Error('Deposit checkout unavailable');
        window.location.assign(result.url);
      }

      if (pendingDepositBookingId) {
        await openDepositCheckout(pendingDepositBookingId);
        return;
      }

      const res = await fetch('/api/bookings/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workspaceId: workspace.id,
          source: 'storefront',
          _airbook_hp_check: hpTrap,
          dateStr: format(selectedDate, 'yyyy-MM-dd'),
          startTime: selectedSlotTime,
          clientName: clientName.trim(),
          clientEmail: clientEmail.trim(),
          clientPhone: clientPhone.trim(),
          notes: `Online booking via /book/${slug}`,
          guests: guests.map((g) => {
            const srv = serviceById(g.serviceId);
            const resolvedStaffId = g.staffId === 'anyone' && dbStaff.length > 0 ? dbStaff[0].id : g.staffId;
            return {
              guestName: g.name.trim() || undefined,
              staffId: resolvedStaffId,
              serviceId: g.serviceId,
              durationMinutes: srv?.durationMinutes || 30,
              priceCents: Math.round((srv?.price || 0) * 100),
            };
          }),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        const bookingRef = data.groupId || data.booking?.id || `BK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        setLastBookingId(bookingRef);

        if (data.depositCents > 0) {
          if (typeof data.booking?.id !== 'string') throw new Error('Missing booking reference');
          setPendingDepositBookingId(data.booking.id);
          await openDepositCheckout(data.booking.id);
          return;
        }
        // $0 deposit: prepare Stripe SetupIntent card-on-file for no-show protection
        fetch('/api/stripe/connect/setup-intent', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            workspaceId: workspace.id,
            clientName: clientName.trim(),
            clientEmail: clientEmail.trim(),
          }),
        }).catch(() => {});

        for (const g of guests) {
          const srv = serviceById(g.serviceId);
          const resolvedStaff = g.staffId === 'anyone' ? dbStaff[0] : staffById(g.staffId);
          addAppointment({
            clientName: g.name.trim() || clientName.trim(),
            serviceId: g.serviceId,
            serviceName: srv?.name || '',
            staffId: resolvedStaff?.id || 'staff-1',
            staffName: resolvedStaff?.name || 'Assigned Specialist',
            dateStr: format(selectedDate, 'yyyy-MM-dd'),
            startTime: selectedSlotTime,
            durationMinutes: srv?.durationMinutes || 30,
            price: srv?.price || 0,
            color: srv?.color || '#007AFF',
            status: 'confirmed',
            notes: `Public Web Booking. Phone: ${clientPhone}`,
            groupId: data.groupId || null,
            partySize: guests.length,
          });
        }
        setIsSuccess(true);
      } else {
        setBookingError(data.error || t('noSlotsAvailable'));
      }
    } catch (e) {
      console.error('Error creating public booking:', e);
      setBookingError(t('somethingWentWrong'));
    } finally {
      setSubmitting(false);
    }
  };

  // Google Calendar Link Generator
  const getGoogleCalendarUrl = () => {
    if (!selectedSlotTime) return '#';
    try {
      const startDt = parse(`${format(selectedDate, 'yyyy-MM-dd')} ${selectedSlotTime}`, 'yyyy-MM-dd HH:mm', new Date());
      const maxDuration = Math.max(...guests.map((g) => serviceById(g.serviceId)?.durationMinutes || 45));
      const endDt = addMinutes(startDt, maxDuration);

      const fmtGCal = (d: Date) => format(d, "yyyyMMdd'T'HHmmss");
      const title = encodeURIComponent(`${workspace?.name || 'AirBook'} Appointment`);
      const details = encodeURIComponent(
        `Appointment with ${workspace?.name || 'AirBook'}\nServices: ${guests
          .map((g) => serviceById(g.serviceId)?.name)
          .join(', ')}\nBooked by: ${clientName}`
      );
      const location = encodeURIComponent(workspace?.address || '');

      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmtGCal(startDt)}/${fmtGCal(
        endDt
      )}&details=${details}&location=${location}`;
    } catch {
      return '#';
    }
  };

  // Download .ics file
  const handleDownloadIcs = () => {
    try {
      const startDt = parse(`${format(selectedDate, 'yyyy-MM-dd')} ${selectedSlotTime}`, 'yyyy-MM-dd HH:mm', new Date());
      const maxDuration = Math.max(...guests.map((g) => serviceById(g.serviceId)?.durationMinutes || 45));
      const endDt = addMinutes(startDt, maxDuration);

      const fmtIcs = (d: Date) => format(d, "yyyyMMdd'T'HHmmss");
      const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//AirBook//Booking System//EN',
        'CALSCALE:GREGORIAN',
        'BEGIN:VEVENT',
        `UID:${lastBookingId || Date.now()}@getairbook.com`,
        `DTSTAMP:${fmtIcs(new Date())}Z`,
        `DTSTART:${fmtIcs(startDt)}`,
        `DTEND:${fmtIcs(endDt)}`,
        `SUMMARY:${workspace?.name || 'AirBook'} Appointment`,
        `DESCRIPTION:Appointment at ${workspace?.name || 'AirBook'} for ${guests.map((g) => serviceById(g.serviceId)?.name).join(', ')}`,
        `LOCATION:${workspace?.address || 'Salon'}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `AirBook-${slug}-Appointment.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (e) {
      console.error('Failed to generate .ics', e);
    }
  };

  if (loadingDb) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 text-center gap-3">
        <div className="w-10 h-10 border-3 border-blue-600 border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-semibold text-[var(--text-secondary)]">{t('checkingSlots')}</p>
      </div>
    );
  }

  if (workspaceNotFound) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 text-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center">
          <Icon regular={Info24Regular} className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h1 className="text-lg font-bold text-[var(--text-primary)]">{t('bookingPageNotFound')}</h1>
          <p className="text-xs text-[var(--text-secondary)] max-w-sm">{t('bookingPageNotFoundDesc')}</p>
        </div>
        <Link
          href="/"
          className="btn-secondary h-10 px-5 rounded-2xl text-xs font-bold inline-flex items-center gap-2 mt-2"
        >
          <Icon filled={ArrowLeft24Filled} size="sm" className="w-3.5 h-3.5" />
          <span>{t('backToHome')}</span>
        </Link>
      </div>
    );
  }

  const isDemoSlug = [
    'aurelia-studio',
    'salon-aurelia',
    'aurelia-haardesign',
    'maison-aurelia',
    'lelegance',
    'lumina-spa',
    'elysian-lounge',
    'eduardos-lounge',
    'demo',
    'solaris-spa',
    'preview',
    'default',
  ].includes(slug.toLowerCase());

  // Shield demo exploration from bots & unregistered crawlers: requires freemium or active account
  if (!localDemo && isDemoSlug && !session?.user && !isSessionPending && !loadingDb) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-4 sm:p-6 relative transition-colors duration-150">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#2BB5FF]/10 dark:bg-[#2BB5FF]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="w-full max-w-md rounded-3xl p-6 sm:p-8 shadow-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-center flex flex-col items-center gap-5 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-[#2BB5FF]/15 text-[#0284C7] dark:text-[#2BB5FF] flex items-center justify-center shadow-md">
            <Icon regular={ShieldCheckmark24Regular} className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              <Icon regular={Sparkle24Regular} size="xs" className="text-[#2BB5FF]" />
              <span>FREEMIUM PASS REQUIRED</span>
            </div>
            <h1 className="text-lg sm:text-xl font-black text-[var(--text-primary)] tracking-tight">
              {t('demoStorefrontProtectedTitle')}
            </h1>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-sm mx-auto">
              {t('demoStorefrontProtectedDesc')}
            </p>
          </div>

          <div className="w-full space-y-2.5 pt-2">
            <Link
              href={`/onboarding?redirect=${encodeURIComponent(`/book/${slug}`)}&reason=demo_storefront`}
              className="btn-primary w-full h-12 rounded-2xl flex items-center justify-center gap-2 text-xs font-extrabold shadow-md"
            >
              <span>{t('unlockDemoBtn')}</span>
              <Icon filled={ArrowRight24Filled} size="sm" />
            </Link>

            <Link
              href={`/login?redirect=${encodeURIComponent(`/book/${slug}`)}`}
              className="btn-secondary w-full h-11 rounded-2xl flex items-center justify-center gap-2 text-xs font-bold"
            >
              <span>{t('signIn')}</span>
            </Link>

            <Link
              href="/"
              className="btn-tertiary w-full h-9 rounded-2xl flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <Icon filled={ArrowLeft24Filled} size="sm" className="w-3.5 h-3.5" />
              <span>{t('backToHome')}</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-[var(--border-subtle)] w-full">
            <p className="text-[10px] text-[var(--text-muted)] font-medium">
              {t('antiBotProtectedNotice')}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-start p-3 sm:p-6 relative transition-colors duration-150">
      <Card variant="envelope" className="mt-3 w-full max-w-2xl sm:mt-6" innerClassName="!p-4 sm:!p-7">
        {/* Top Header: Brand & Language Selector */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <Avatar size="lg" src={workspace?.logoUrl || undefined} fallback={workspace?.name?.charAt(0) || "A"} className="shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base font-extrabold text-[var(--text-primary)] tracking-tight truncate">
                {workspace?.name || workspaceName}
              </h1>
              <p className="text-[11px] text-[var(--text-secondary)] flex items-center gap-1 mt-0.5 truncate">
                <Icon regular={Location24Regular} size="sm" className="w-3.5 h-3.5 flex-shrink-0 text-blue-500" />
                <span className="truncate">{workspace?.address}</span>
              </p>
            </div>
          </div>

          {/* Language Flag Switcher */}
          <div className="flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-2xl border border-[var(--border-subtle)] flex-shrink-0">
            {availableLanguages.map((lang) => (
              <PillButton
                key={lang.id}
                iconOnly
                variant="ghost"
                aria-pressed={language === lang.id}
                aria-label={lang.label}
                active={language === lang.id}
                onClick={() => setLanguage(lang.id)}
              >
                <CircleFlag countryCode={lang.flagCode} alt="" size={18} />
              </PillButton>
            ))}
          </div>
        </div>

        {!isSuccess && (
          <div className="border-b border-[var(--border-subtle)] py-4">
            <Stepper
              steps={[
                { id: "party", label: t("stepParty") },
                { id: "time", label: t("stepDateTime") },
                { id: "confirm", label: t("stepConfirm") },
              ]}
              currentStep={step - 1}
              onStepClick={pendingDepositBookingId ? undefined : (index) => setStep(index === 0 ? 1 : index === 1 ? 2 : 3)}
            />
          </div>
        )}

        {/* SUCCESS VIEW */}
        {isSuccess ? (
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-8 text-center flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-md">
              <Icon regular={CheckmarkCircle24Regular} className="w-10 h-10" />
            </div>

            <div>
              <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                {isParty ? t('partyConfirmedTitle') : t('bookingConfirmedTitle')}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-sm">
                {isParty
                  ? t('partyConfirmedDesc', { count: guests.length, date: format(selectedDate, 'EEEE, MMM d'), time: selectedSlotTime })
                  : t('bookingConfirmedDesc', { date: format(selectedDate, 'EEEE, MMM d'), time: selectedSlotTime })}
              </p>
            </div>

            {/* Booking Recap Card */}
            <Card className="w-full space-y-2.5 !p-4 text-left text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] font-medium">{t('bookedBy')}</span>
                <span className="font-bold text-[var(--text-primary)]">{clientName} ({clientPhone || clientEmail})</span>
              </div>

              <div className="space-y-1.5 pt-1">
                {guests.map((g, i) => {
                  const srv = serviceById(g.serviceId);
                  const stf = g.staffId === 'anyone' ? dbStaff[0] : staffById(g.staffId);
                  return (
                    <div key={g.id} className="flex justify-between items-center">
                      <span className="text-[var(--text-secondary)]">{g.name.trim() || `${t('guestLabel')} ${i + 1}`}</span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        {srv?.name} · {stf?.name || t('anyoneAvailable')}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] font-medium">{t('totalDue')}</span>
                <span className="font-extrabold text-[var(--text-primary)] text-sm">${partyTotal}</span>
              </div>
              <div className="flex justify-between text-[11px] text-[var(--text-secondary)]">
                <span>{t('dueAtShop')}</span>
                <span>{workspace?.address}</span>
              </div>
            </Card>

            {/* Calendar Sync Actions */}
            <div className="w-full flex flex-col sm:flex-row gap-2 pt-2">
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-4 rounded-2xl bg-black/5 dark:bg-white/10 hover:bg-black/10 text-xs font-bold text-[var(--text-primary)] flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <Icon filled={Calendar24Filled} size="sm" className="text-blue-500" />
                <span>{t('addToGoogleCalendar')}</span>
              </a>

              <button
                type="button"
                onClick={handleDownloadIcs}
                className="flex-1 py-2.5 px-4 rounded-2xl bg-black/5 dark:bg-white/10 hover:bg-black/10 text-xs font-bold text-[var(--text-primary)] flex items-center justify-center gap-2 transition-all shadow-xs cursor-pointer"
              >
                <Icon filled={ArrowDownload24Filled} size="sm" className="text-emerald-500" />
                <span>{t('downloadIcsCalendar')}</span>
              </button>
            </div>

            <p className="text-[11px] text-[var(--text-secondary)] italic">
              {t('rescheduleOrCancelNotice')} ({workspace?.phone})
            </p>

            <button
              type="button"
              onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setClientName('');
                setClientEmail('');
                setClientPhone('');
                if (dbServices.length > 0) {
                  setGuests([{ id: newGuestId(), name: '', serviceId: dbServices[0].id, staffId: 'anyone' }]);
                }
              }}
              className="mt-2 px-6 py-2.5 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-extrabold text-xs shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              {t('bookAnotherBtn')}
            </button>
          </motion.div>
        ) : (
          <div className="py-4">
            {/* STEP 1: PARTY & SERVICE SELECTION */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Icon regular={PeopleTeam24Regular} size="sm" className="text-blue-500" />
                    <span>{isParty ? `${t('yourParty')} (${guests.length})` : t('whoIsBookingFor')}</span>
                  </h3>
                </div>

                {categories.length > 2 && (
                  <BookingCategoryFilter
                    label={t('category')}
                    options={categories.map((category) => ({
                      value: category,
                      label: category === 'all' ? t('allCategories') : category,
                    }))}
                    value={selectedCategory}
                    onChange={setSelectedCategory}
                  />
                )}

                {/* Group Invite Banner & 1-Tap Family Pills */}
                {joiningPartyRef && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#2BB5FF]/10 border border-[#2BB5FF]/25 text-xs font-semibold text-[#2BB5FF]">
                    Joining a group booking — pick your service &amp; time to reserve your spot.
                  </div>
                )}

                {familyMembers.length > 0 && guests.length < 6 && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
                      Family:
                    </span>
                    {familyMembers.map((fm) => (
                      <button
                        key={fm.id}
                        type="button"
                        onClick={() => {
                          if (guests.length >= 6) return;
                          setGuests((prev) => [
                            ...prev,
                            {
                              id: `g-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
                              name: fm.name,
                              serviceId: dbServices[0]?.id || '',
                              staffId: 'anyone',
                            },
                          ]);
                        }}
                        className="px-2.5 py-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[#2BB5FF]/50 text-[11px] font-bold text-[var(--text-primary)] transition-all cursor-pointer"
                      >
                        + {fm.name} ({fm.relationship})
                      </button>
                    ))}
                  </div>
                )}

                {/* Guest List Cards */}
                <div className="space-y-3 max-h-[26rem] overflow-y-auto pr-1">
                  {guests.map((guest, idx) => {
                    const srv = serviceById(guest.serviceId);
                    const serviceOptions =
                      selectedCategory === 'all'
                        ? dbServices
                        : dbServices.filter((service) => service.id === srv?.id || service.category.toLowerCase() === selectedCategory.toLowerCase());

                    return (
                      <Card key={guest.id} className="space-y-3 !p-4">
                        {/* Guest Name Input */}
                        <div className="flex items-center justify-between gap-2">
                          <Input
                            type="text"
                            placeholder={t('guestNameOptional', { number: idx + 1 })}
                            value={guest.name}
                            onChange={(e) => updateGuest(guest.id, { name: e.target.value })}
                            aria-label={t("guestNameOptional", { number: idx + 1 })}
                          />
                          {guests.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeGuest(guest.id)}
                              className="p-2 rounded-xl hover:bg-red-500/10 text-red-500 transition-colors flex-shrink-0 cursor-pointer"
                              title={t('removeGuest')}
                            >
                              <Icon filled={Dismiss24Filled} size="sm" className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <CustomSelect
                          label={t('selectService')}
                          value={guest.serviceId}
                          onChange={(serviceId) => updateGuest(guest.id, { serviceId })}
                          options={serviceOptions.map((service) => ({
                            value: service.id,
                            label: service.name,
                            sublabel: service.durationMinutes + ' ' + t('minsShort') + ' · $' + service.price,
                            icon: <span className="size-3 shrink-0 rounded-full" style={{ backgroundColor: service.color }} aria-hidden="true" />,
                          }))}
                        />
                        <CustomSelect
                          label={t('selectSpecialist')}
                          value={guest.staffId}
                          onChange={(staffId) => updateGuest(guest.id, { staffId })}
                          options={[
                            {
                              value: 'anyone',
                              label: t('anyoneAvailable'),
                              sublabel: t('anyoneAvailableDesc'),
                              icon: <Icon regular={Sparkle24Regular} size="sm" />,
                            },
                            ...dbStaff.map((specialist) => ({
                              value: specialist.id,
                              label: specialist.name,
                              sublabel: specialist.role,
                              icon: <Avatar size="xs" src={getAvatarUrl(specialist.name, specialist.avatarUrl)} fallback={specialist.name.charAt(0)} />,
                            })),
                          ]}
                        />
                      </Card>
                    );
                  })}
                </div>

                {/* Add Another Guest Button */}
                <PillButton variant="outline" onClick={addGuest} className="min-h-11 w-full">
                  <Icon filled={Add24Filled} size="sm" className="w-3.5 h-3.5" />
                  <span>{t('addAnotherGuest')}</span>
                </PillButton>

                {/* Step 1 Next Button */}
                <PillButton variant="primary" size="lg"
                  disabled={guests.length === 0}
                  onClick={() => {
                    setStep(2);
                  }}
                  className="min-h-12 w-full"
                >
                  <span>{t('continueToDateTime')}</span>
                  <Icon filled={ArrowRight24Filled} size="sm" />
                </PillButton>
              </motion.div>
            )}

            {/* STEP 2: EXPANDABLE CALENDAR & TIME SLOTS */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1.5">
                    <Icon regular={Calendar24Regular} size="sm" className="text-blue-500" />
                    <span>{t('pickDateAndSlot')}</span>
                  </h3>

                  {/* Month Switcher Navigation */}
                  <div className="flex items-center gap-1 bg-black/5 dark:bg-white/5 p-1 rounded-2xl border border-[var(--border-subtle)]">
                    <button
                      type="button"
                      disabled={isSameMonth(currentMonth, startOfToday())}
                      onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
                      className="p-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 disabled:opacity-30 cursor-pointer"
                      title={t('prevMonth')}
                    >
                      <Icon filled={ChevronLeft24Filled} size="sm" tone="primary" className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-extrabold px-2 text-[var(--text-primary)] min-w-[85px] text-center">
                      {format(currentMonth, 'MMM yyyy')}
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
                      className="p-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                      title={t('nextMonth')}
                    >
                      <Icon filled={ChevronRight24Filled} size="sm" tone="primary" className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {isParty && (
                  <p className="text-[11px] text-[var(--text-secondary)] -mt-2">
                    {t('showingPartySlotsDesc')}
                  </p>
                )}

                {/* Calendar Days Grid */}
                <Card className="!p-3 sm:!p-4">
                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase text-[var(--text-secondary)] mb-2">
                    <span>{t('monShort')}</span>
                    <span>{t('tueShort')}</span>
                    <span>{t('wedShort')}</span>
                    <span>{t('thuShort')}</span>
                    <span>{t('friShort')}</span>
                    <span>{t('satShort')}</span>
                    <span>{t('sunShort')}</span>
                  </div>

                  <div className="grid grid-cols-7 gap-1.5">
                    {calendarDays.map((day, index) => {
                      const isPast = isBefore(day, startOfToday());
                      const isSelected = isSameDay(day, selectedDate);

                      return (
                        <PillButton
                          key={day.toISOString()}
                          variant={isSelected ? 'primary' : 'soft'}
                          aria-pressed={isSelected}
                          aria-label={format(day, 'PPPP')}
                          disabled={isPast}
                          onClick={() => setSelectedDate(day)}
                          className="min-h-11 min-w-0 !px-0"
                          style={index === 0 ? { gridColumnStart: ((day.getDay() + 6) % 7) + 1 } : undefined}
                        >
                          <span className="text-xs">{format(day, 'd')}</span>
                        </PillButton>
                      );
                    })}
                  </div>
                </Card>

                {/* Available Slots */}
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2.5 block">
                    {t('availableTimesOn', { date: format(selectedDate, 'MMM d') })}
                  </label>

                  {loadingSlots ? (
                    <div className="py-8 text-center text-xs font-semibold text-[var(--text-secondary)] flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      <span>{t('checkingSlots')}</span>
                    </div>
                  ) : availableSlots.length === 0 ? (
                    <div className="py-8 text-center text-xs font-medium text-[var(--text-secondary)] p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)]">
                      {t('noSlotsAvailable')}
                    </div>
                  ) : (
                    <TimeSlotPicker
                      slots={availableSlots.map((time) => ({ value: time, label: time }))}
                      value={selectedSlotTime}
                      onChange={setSelectedSlotTime}
                      spark={false}
                    />
                  )}
                </div>

                {/* Step 2 Next Button */}
                <PillButton variant="primary" size="lg"
                  disabled={!selectedSlotTime || loadingSlots}
                  onClick={() => setStep(3)}
                  className="min-h-12 w-full"
                >
                  <span>{t('continueToConfirm')}</span>
                  <Icon filled={ArrowRight24Filled} size="sm" />
                </PillButton>
              </motion.div>
            )}

            {/* STEP 3: CONTACT INFORMATION & CONFIRMATION */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {t('yourContactInfo')}
                  </h3>

                  {/* Passwordless Autofill Button */}
                  <button
                    type="button"
                    onClick={() =>
                      signIn.social({
                        provider: 'google',
                        callbackURL: typeof window !== 'undefined' ? window.location.href : '/dashboard',
                      })
                    }
                    className="py-1.5 px-3 rounded-xl bg-black/5 dark:bg-white/5 border border-[var(--border-subtle)] hover:bg-black/10 text-[11px] font-bold text-[var(--text-primary)] flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <GoogleColor size={13} />
                    <span>{t('autofillWithGoogle')}</span>
                  </button>
                </div>

                {/* Form Fields */}
                <div className="space-y-3">
                  <div>
                    <label htmlFor="booking-name" className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1 block">
                      {t('fullNameLabel')} {isParty && t('partyContactNote')}
                    </label>
                    <Input id="booking-name"
                      type="text"
                      required
                      placeholder={t('clientNamePlaceholder')}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="booking-email" className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1 block">
                        {t('emailAddressLabel')}
                      </label>
                      <Input id="booking-email"
                        type="email"
                        required
                        placeholder={t('clientEmailPlaceholder')}
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1 block">
                        {t('phoneLabel')}
                      </label>
                      <Input id="booking-phone"
                        type="tel"
                        placeholder="(555) 019-2834"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Summary & Policies Card */}
                <Card className="space-y-3 !p-4">
                  <ul className="space-y-3" role="list">
                    {guests.map((guest, index) => {
                      const service = serviceById(guest.serviceId);
                      const specialist = staffById(guest.staffId);
                      const guestName = guest.name.trim() || (isParty ? `${t('guestLabel')} ${index + 1}` : '');
                      return (
                        <li key={guest.id} className="flex items-start gap-3">
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-secondary)]" aria-hidden="true">
                            <Icon regular={Cut24Regular} size="sm" tone="secondary" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-[var(--text-primary)]">{service?.name}</p>
                            <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                              {[guestName, specialist?.name || t('anyoneAvailable')].filter(Boolean).join(' · ')}
                            </p>
                          </div>
                          <span className="shrink-0 text-right text-sm font-semibold tabular-nums text-[var(--text-primary)]">${service?.price}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="flex items-center gap-2 pl-1 text-xs font-medium text-[var(--text-secondary)]">
                    <Icon regular={Calendar24Regular} size="sm" tone="secondary" />
                    <span>
                      {new Intl.DateTimeFormat(language, { dateStyle: 'medium' }).format(selectedDate)} · {selectedSlotTime}
                    </span>
                  </div>

                  <Separator className="!my-0" />
                  <div className="flex items-baseline justify-between gap-3 pt-3">
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">{t('totalDue')}</span>
                    <span className="shrink-0 text-right text-base font-semibold tabular-nums text-[var(--text-primary)]">${partyTotal}</span>
                  </div>

                  <div className="space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    <Alert variant="info" className="!items-center [&>span]:!mt-0 [&>div>div]:!mt-0">
                      {t('cancellationPolicyNotice', { hours: workspace?.cancellationNoticeHours || 24 })}
                    </Alert>
                    {workspace?.depositRequiredPercent ? (
                      <p className="flex items-start gap-1.5">
                        <Icon regular={Tag24Regular} size="sm" tone="secondary" className="shrink-0" />
                        <span className="min-w-0 flex-1">
                          {t('depositRequiredPolicy', { percent: workspace.depositRequiredPercent })}
                        </span>
                        <span className="shrink-0 text-right font-semibold tabular-nums text-[var(--text-primary)]">${depositAmount}</span>
                      </p>
                    ) : null}
                  </div>
                </Card>

                {bookingError && <Alert variant="danger">{bookingError}</Alert>}

                {/* Invisible Anti-Bot Honeypot Trap */}
                <div className="hidden opacity-0 pointer-events-none absolute -z-50" aria-hidden="true">
                  <input
                    type="text"
                    name="_airbook_hp_check"
                    tabIndex={-1}
                    autoComplete="off"
                    value={hpTrap}
                    onChange={(e) => setHpTrap(e.target.value)}
                  />
                </div>

                {/* Final Submit Button */}
                <PillButton variant="primary" size="lg"
                  disabled={submitting || !clientName.trim() || !clientEmail.trim()}
                  onClick={handleConfirmBooking}
                  className="min-h-12 w-full"
                >
                  <Icon filled={ShieldCheckmark24Filled} size="sm" />
                  <span>
                    {submitting
                      ? (depositAmount > 0 ? t('depositPaymentRedirect') : t('confirmingBooking'))
                      : depositAmount > 0
                      ? t('payDepositAndConfirm', { amount: `$${depositAmount}` })
                      : isParty
                      ? t('confirmPartyBtn', { count: guests.length })
                      : t('confirmBookingBtn')}
                  </span>
                </PillButton>
              </motion.div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}

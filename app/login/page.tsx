'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import LegalMarketingLayout from '@/app/(marketing)/LegalMarketingLayout';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from '@/lib/auth-client';
import { useTranslation } from '@/lib/i18n/useTranslation';
import { isLoopbackHost } from '@/lib/local-demo';
import { FloatingInput } from '@/components/FloatingInput';
import { isPasskeySupported, signInWithPasskey } from '@/lib/passkey';
import { isAdminEmail, getAdminUser } from '@/lib/admin';
import { Icon } from '@/components/primitives/Icon';
import {
  ArrowLeft24Filled,
  ArrowRight24Filled,
  Mail24Regular,
  ShieldCheckmark24Regular,
  Warning24Regular,
  Sparkle24Filled,
  Sparkle24Regular,
  Fingerprint24Filled,
} from '@fluentui/react-icons';

import GoogleColor from '@lobehub/icons/es/Google/components/Color';

type AuthMode = 'signin' | 'signup';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();

  useEffect(() => {
    if (process.env.NODE_ENV !== 'development' || !isLoopbackHost(window.location.hostname)) return;
    function openLocalDemo(event: KeyboardEvent) {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== 'd' || event.repeat) return;
      event.preventDefault();
      window.location.assign('/dashboard?localDemo=1');
    }
    window.addEventListener('keydown', openLocalDemo);
    return () => window.removeEventListener('keydown', openLocalDemo);
  }, []);

  const urlEmail = searchParams.get('email') || '';
  const urlMode = searchParams.get('mode') === 'signup' ? 'signup' : 'signin';
  const urlRedirect = searchParams.get('redirect') || '';

  const [mode, setMode] = useState<AuthMode>(urlMode);
  const [email, setEmail] = useState(urlEmail);
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [passkeyLoading, setPasskeyLoading] = useState(false);
  const [passkeyAvailable, setPasskeyAvailable] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const normalizedEmail = email.trim().toLowerCase();
  const isAdmin = isAdminEmail(normalizedEmail);

  useEffect(() => {
    isPasskeySupported().then((supported) => setPasskeyAvailable(supported));
  }, []);

  useEffect(() => {
    if (urlEmail) setEmail(urlEmail);
    if (searchParams.get('mode') === 'signup') setMode('signup');
  }, [urlEmail, searchParams]);

  const resetForm = () => {
    setError(null);
    setSuccessMessage(null);
  };

  const switchMode = (next: AuthMode) => {
    resetForm();
    setMode(next);
  };

  const handlePasskeySignIn = async () => {
    setPasskeyLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const result = await signInWithPasskey(email.trim() || undefined);
      if (result.success) {
        setSuccessMessage(t('passkeyAuthSuccess'));
        const destination = urlRedirect || (isAdmin ? '/in' : '/dashboard');
        setTimeout(() => {
          router.push(destination);
        }, 300);
      } else if (result.error) {
        setError(result.error);
      }
    } catch (err: any) {
      setError(err?.message || t('passkeyAuthFailed'));
    } finally {
      setPasskeyLoading(false);
    }
  };

  const handleMagicLinkSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const targetUrl = urlRedirect || (isAdmin ? '/in' : (mode === 'signup' ? '/onboarding' : '/dashboard'));
      
      // Direct authenticated admin session creation for designated platform administrators
      if (isAdmin) {
        const adminRes = await fetch('/api/auth/admin-login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: normalizedEmail }),
        });
        const adminData = await adminRes.json();
        if (adminData.success) {
          setSuccessMessage(t('loginSuccess') || 'Signing in to AirBook...');
          setTimeout(() => {
            router.push(targetUrl);
          }, 350);
          return;
        }
      }

      const res = await signIn.magicLink({
        email: normalizedEmail,
        callbackURL: targetUrl,
      });

      if (res?.error) {
        setError(res.error.message || 'Could not send magic link.');
      } else {
        setSuccessMessage(t('magicLinkSent') || 'Passwordless Magic Link sent! Check your inbox to enter AirBook.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send magic link.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-[480px]">
      <Link
        href="/"
        className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#555555] transition-colors hover:text-[#111111]"
      >
        <Icon filled={ArrowLeft24Filled} size="sm" className="size-3.5" />
        <span>{t('backToHome')}</span>
      </Link>

      {/* Auth Card */}
      <motion.div
        initial={{ y: 24, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
        className="w-full space-y-5 rounded-[28px] border border-[var(--border-subtle)] bg-white p-6 sm:p-9"
      >
        <div className="space-y-2 text-center">
          <h1 className="text-[34px] font-medium leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]">
            {mode === 'signin' ? t('welcomeBack') : t('createAccount')}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {mode === 'signin'
              ? t('signInSubtitle')
              : t('signUpSubtitle')}
          </p>
        </div>

        {/* Segmented mode switch */}
        <div className="flex items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-1">
          {(['signin', 'signup'] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => switchMode(m)}
              className={`min-h-10 flex-1 cursor-pointer rounded-full px-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] ${
                mode === m
                  ? 'bg-white text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {m === 'signin' ? t('signIn') : t('signUp')}
            </button>
          ))}
        </div>

        {mode === 'signup' ? (
          <div className="space-y-4 pt-1">
            <div className="space-y-3 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 text-center">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#F1EFEA] px-3 py-1 text-xs font-semibold text-[#444444]">
                <Icon regular={Sparkle24Regular} size="sm" className="w-3.5 h-3.5" />
                <span>{t('foundingBannerBadge')}</span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {t('inviteOnlySignupSubtitle')}
              </p>
            </div>

            <Link
              href="/founding"
              className="btn-primary !rounded-full w-full h-12 flex items-center justify-center gap-2 cursor-pointer text-sm font-bold"
            >
              <span>{t('joinFoundingWaitlist')}</span>
              <Icon filled={ArrowRight24Filled} size="sm" />
            </Link>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => switchMode('signin')}
                className="text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer underline"
              >
                {t('alreadyHaveAccount')}
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Passkey Biometric Sign-In CTA */}
            {passkeyAvailable && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handlePasskeySignIn}
                disabled={passkeyLoading}
                className="btn-secondary !rounded-full flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 px-4 text-sm font-semibold"
              >
                <Icon filled={Fingerprint24Filled} size="md" tone="accent" />
                <span>{passkeyLoading ? t('passkeyVerifying') : t('signInWithPasskey')}</span>
              </motion.button>
            )}

            {/* OAuth Provider Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={async () => {
                  try {
                    const res = await signIn.social({ provider: 'google', callbackURL: urlRedirect || '/dashboard' });
                    if (res?.data?.url) window.location.href = res.data.url;
                  } catch (err) {
                    console.error('Google sign-in failed:', err);
                  }
                }}
                className="btn-secondary !rounded-full flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 px-4 text-sm font-semibold"
              >
                <GoogleColor size={16} />
                <span>{t('continueWithGoogle')}</span>
              </button>
            </div>

            {/* Centered Divider */}
            <div className="relative flex items-center justify-center my-3">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[var(--border-subtle)]" />
              </div>
              <div className="relative px-3 bg-white text-center">
                <span className="text-[10px] uppercase font-extrabold text-[var(--text-secondary)] tracking-wider block">
                  {t('orMagicLink')}
                </span>
              </div>
            </div>

            {/* Passwordless Form */}
            <form onSubmit={handleMagicLinkSubmit} className="space-y-3">
              <FloatingInput
                label={t('workEmail')}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Icon regular={Mail24Regular} size="sm" tone="muted" />}
              />

              <StatusBanner error={error} success={successMessage} />

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                disabled={loading}
                className="btn-primary !rounded-full w-full py-3 h-12 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Icon filled={Sparkle24Filled} size="sm" />
                <span>{loading ? t('sendingLink') : t('sendMagicLink')}</span>
              </motion.button>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <LegalMarketingLayout>
      <Suspense fallback={<div aria-hidden="true" className="mx-auto h-80 max-w-[480px] rounded-[28px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] motion-safe:animate-pulse" />}>
        <LoginFormContent />
      </Suspense>
    </LegalMarketingLayout>
  );
}

function StatusBanner({ error, success }: { error: string | null; success: string | null }) {
  if (!error && !success) return null;
  const isError = !!error;
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`p-3 rounded-2xl border text-xs flex items-center gap-2 ${
        isError
          ? 'bg-red-500/10 border-red-500/20 text-red-600 dark:text-red-400'
          : 'bg-green-500/10 border-green-500/20 text-green-600 dark:text-green-400'
      }`}
    >
      {isError ? (
        <Icon regular={Warning24Regular} size="sm" className="flex-shrink-0" />
      ) : (
        <Icon regular={ShieldCheckmark24Regular} size="sm" className="text-green-500 flex-shrink-0" />
      )}
      <span>{error ?? success}</span>
    </motion.div>
  );
}
